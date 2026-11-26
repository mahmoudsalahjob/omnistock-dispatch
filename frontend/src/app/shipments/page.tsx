'use client';

import { useState, useEffect } from 'react';
import { Truck, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

interface Shipment {
  id: number;
  trackingNumber: string;
  destination: string;
  carrier: string;
  status: string;
  dispatchedAt: string;
}

export default function ShipmentsPage() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/shipments')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setShipments(data.shipments);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch shipments:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Shipments & Dispatch</h1>
        <p className="text-slate-500 mt-1">Real-time tracking of outbound cargo, transit routes, and carrier status.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {loading ? (
          <div className="col-span-2 text-center py-12 text-slate-400">Loading active shipments...</div>
        ) : shipments.length === 0 ? (
          <div className="col-span-2 text-center py-12 text-slate-400">No active shipments found.</div>
        ) : (
          shipments.map((s) => (
            <div key={s.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg text-sm">
                    {s.trackingNumber}
                  </span>
                  <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-semibold">
                    {s.status}
                  </span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-slate-600">
                    <MapPin className="w-4 h-4 mr-2 text-slate-400 flex-shrink-0" />
                    <span>Destination: <strong className="text-slate-800">{s.destination}</strong></span>
                  </div>
                  <div className="flex items-center text-slate-600">
                    <Truck className="w-4 h-4 mr-2 text-slate-400 flex-shrink-0" />
                    <span>Carrier: <strong className="text-slate-800">{s.carrier}</strong></span>
                  </div>
                  <div className="flex items-center text-slate-600">
                    <Calendar className="w-4 h-4 mr-2 text-slate-400 flex-shrink-0" />
                    <span>Dispatched: <strong className="text-slate-800">{new Date(s.dispatchedAt).toLocaleString()}</strong></span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-emerald-600 font-medium flex items-center">
                  <CheckCircle2 className="w-4 h-4 mr-1" /> GPS Telemetry Active
                </span>
                <button className="text-xs font-semibold text-blue-600 hover:text-blue-800">
                  View Manifest &rarr;
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
