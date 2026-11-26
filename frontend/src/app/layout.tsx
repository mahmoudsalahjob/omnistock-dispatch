import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Package, Truck, LifeBuoy, Building2, LayoutDashboard } from "lucide-react";

export const metadata: Metadata = {
  title: "OmniStock | Enterprise Inventory & Warehouse Dispatch",
  description: "Global inventory control, automated warehouse dispatch, and supply chain logistics platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex bg-slate-50 text-slate-900">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col shadow-xl">
          <div className="p-6 border-b border-slate-800 flex items-center space-x-3">
            <div className="bg-blue-600 text-white p-2 rounded-lg font-bold text-xl tracking-wider">OS</div>
            <div>
              <h1 className="font-bold text-lg leading-tight">OmniStock</h1>
              <p className="text-xs text-slate-400">Enterprise Logistics v4.2</p>
            </div>
          </div>
          <nav className="flex-1 p-4 space-y-1">
            <Link
              href="/"
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition"
            >
              <LayoutDashboard className="w-5 h-5 text-blue-400" />
              <span>Dashboard</span>
            </Link>
            <Link
              href="/inventory"
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition"
            >
              <Package className="w-5 h-5 text-emerald-400" />
              <span>Inventory Catalog</span>
            </Link>
            <Link
              href="/shipments"
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition"
            >
              <Truck className="w-5 h-5 text-amber-400" />
              <span>Shipments & Dispatch</span>
            </Link>
            <Link
              href="/support"
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition"
            >
              <LifeBuoy className="w-5 h-5 text-indigo-400" />
              <span>Support & Tickets</span>
            </Link>
            <Link
              href="/suppliers"
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition"
            >
              <Building2 className="w-5 h-5 text-purple-400" />
              <span>Global Suppliers</span>
            </Link>
          </nav>
          <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
            &copy; 2026 OmniStock Global Inc. All rights reserved.
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between shadow-sm">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-semibold text-slate-600 uppercase tracking-wider">Global Operations Hub</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xs font-medium text-slate-700">System Online</span>
              </div>
              <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center font-bold text-sm justify-between px-2.5 shadow-inner">
                AD
              </div>
            </div>
          </header>
          <main className="flex-1 p-8 overflow-y-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
