'use client';

import { useState, useEffect } from 'react';
import { Building2, Mail, Clock, Star } from 'lucide-react';

interface Supplier {
  id: number;
  name: string;
  contactEmail: string;
  category: string;
  leadTimeDays: number;
  rating: number;
}

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/suppliers')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setSuppliers(data.suppliers);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch suppliers:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Global Suppliers Directory</h1>
        <p className="text-slate-500 mt-1">Verified partner manufacturers, lead times, and vendor ratings.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {loading ? (
          <div className="col-span-2 text-center py-12 text-slate-400">Loading suppliers directory...</div>
        ) : suppliers.length === 0 ? (
          <div className="col-span-2 text-center py-12 text-slate-400">No suppliers found.</div>
        ) : (
          suppliers.map((s) => (
            <div key={s.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">{s.name}</h3>
                      <span className="text-xs text-slate-400 uppercase tracking-wider">{s.category}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 bg-amber-50 px-2.5 py-1 rounded-full text-amber-700 text-xs font-semibold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{s.rating.toFixed(1)}</span>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-slate-600">
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 mr-2 text-slate-400 flex-shrink-0" />
                    <span>Contact: <a href={`mailto:${s.contactEmail}`} className="text-blue-600 hover:underline">{s.contactEmail}</a></span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-slate-400 flex-shrink-0" />
                    <span>Average Lead Time: <strong className="text-slate-800">{s.leadTimeDays} Business Days</strong></span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-emerald-600 font-semibold">Verified Vendor Partner</span>
                <button className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-200 transition">
                  View Contracts
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
