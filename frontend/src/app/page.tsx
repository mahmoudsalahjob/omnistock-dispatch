' уравнения';
'use client';

import { useEffect, useState } from 'react';
import { Package, Truck, LifeBuoy, Building2, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalInventory: 0,
    totalShipments: 0,
    openTickets: 0,
    totalSuppliers: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/dashboard/stats')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setStats(data.stats);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch stats:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Executive Dashboard</h1>
        <p className="text-slate-500 mt-1">Real-time telemetry and supply chain operational overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Inventory Items</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">{loading ? '...' : stats.totalInventory}</h3>
            <span className="text-xs text-emerald-600 font-medium flex items-center mt-1">
              <TrendingUp className="w-3.5 h-3.5 mr-1" /> Active stock levels optimal
            </span>
          </div>
          <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl">
            <Package className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Active Shipments</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">{loading ? '...' : stats.totalShipments}</h3>
            <span className="text-xs text-blue-600 font-medium flex items-center mt-1">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> On schedule transit
            </span>
          </div>
          <div className="p-4 bg-amber-50 text-amber-600 rounded-xl">
            <Truck className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Support & Tickets</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">{loading ? '...' : stats.openTickets}</h3>
            <span className="text-xs text-amber-600 font-medium flex items-center mt-1">
              <AlertTriangle className="w-3.5 h-3.5 mr-1" /> Requires attention
            </span>
          </div>
          <div className="p-4 bg-indigo-50 text-indigo-600 rounded-xl">
            <LifeBuoy className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Global Suppliers</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">{loading ? '...' : stats.totalSuppliers}</h3>
            <span className="text-xs text-emerald-600 font-medium flex items-center mt-1">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> All vetted & verified
            </span>
          </div>
          <div className="p-4 bg-purple-50 text-purple-600 rounded-xl">
            <Building2 className="w-7 h-7" />
          </div>
        </div>
      </div>

      {/* Quick Actions & System Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Quick Navigation & Workflows</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/inventory"
              className="p-5 rounded-xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/30 transition group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold mb-3 group-hover:bg-emerald-600 group-hover:text-white transition">
                  <Package className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900">Inventory Catalog & Filter</h4>
                <p className="text-sm text-slate-500 mt-1">Browse warehouse parts, stock status, and filter by category.</p>
              </div>
              <span className="text-xs font-semibold text-emerald-600 mt-4 inline-flex items-center">
                Launch Catalog &rarr;
              </span>
            </Link>

            <Link
              href="/shipments"
              className="p-5 rounded-xl border border-slate-200 hover:border-amber-500 hover:bg-amber-50/30 transition group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center font-bold mb-3 group-hover:bg-amber-600 group-hover:text-white transition">
                  <Truck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900">Shipments & Dispatch</h4>
                <p className="text-sm text-slate-500 mt-1">Monitor active cargo carriers, ETAs, and logistics destinations.</p>
              </div>
              <span className="text-xs font-semibold text-amber-600 mt-4 inline-flex items-center">
                View Shipments &rarr;
              </span>
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">System Status</h3>
            <p className="text-sm text-slate-500 mb-4">Node cluster operational across 3 regional availability zones.</p>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm py-2 border-b border-slate-100">
                <span className="text-slate-600">Database Engine</span>
                <span className="font-medium text-emerald-600">SQLite / Prisma OK</span>
              </div>
              <div className="flex items-center justify-between text-sm py-2 border-b border-slate-100">
                <span className="text-slate-600">Dispatch API Latency</span>
                <span className="font-medium text-slate-900">14ms</span>
              </div>
              <div className="flex items-center justify-between text-sm py-2">
                <span className="text-slate-600">Security Audit</span>
                <span className="font-medium text-emerald-600">Compliant</span>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-400">
            OmniStock Enterprise Gateway v4.2.1
          </div>
        </div>
      </div>
    </div>
  );
}
