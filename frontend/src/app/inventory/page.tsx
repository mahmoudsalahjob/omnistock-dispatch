'use client';

import { useState, useEffect } from 'react';
import { Search, Package, Filter, AlertCircle } from 'lucide-react';

interface InventoryItem {
  id: number;
  item_code?: string;
  itemCode?: string;
  name: string;
  category: string;
  stock_quantity?: number;
  stockQuantity?: number;
  warehouse_location?: string;
  warehouseLocation?: string;
  status: string;
}

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchInventory = (cat = '') => {
    setLoading(true);
    setError('');
    const url = cat ? `http://localhost:5000/api/inventory?category=${encodeURIComponent(cat)}` : 'http://localhost:5000/api/inventory';

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch inventory catalog');
        return res.json();
      })
      .then((data) => {
        if (data.success) {
          setItems(data.items || []);
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchInventory(category);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Inventory Catalog</h1>
          <p className="text-slate-500 mt-1">Manage warehouse stock levels, part numbers, and storage bay allocations.</p>
        </div>
        <form onSubmit={handleSearch} className="flex items-center space-x-2">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Filter className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Filter by category (e.g. Hardware)..."
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="pl-9 pr-4 py-2 w-72 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition"
          >
            Filter
          </button>
          {category && (
            <button
              type="button"
              onClick={() => {
                setCategory('');
                fetchInventory('');
              }}
              className="px-3 py-2 bg-slate-200 text-slate-700 text-sm font-semibold rounded-lg hover:bg-slate-300 transition"
            >
              Reset
            </button>
          )}
        </form>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center space-x-2">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Inventory Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-4 px-6">Item Code</th>
                <th className="py-4 px-6">Part Name</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Stock Quantity</th>
                <th className="py-4 px-6">Warehouse Location</th>
                <th className="py-4 px-6">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">Loading catalog items...</td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">No inventory items found.</td>
                </tr>
              ) : (
                items.map((item, idx) => (
                  <tr key={item.id || idx} className="hover:bg-slate-50/80 transition">
                    <td className="py-4 px-6 font-mono font-medium text-blue-600">{item.item_code || item.itemCode}</td>
                    <td className="py-4 px-6 font-semibold text-slate-900">{item.name}</td>
                    <td className="py-4 px-6">
                      <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-bold text-slate-800">{item.stock_quantity ?? item.stockQuantity}</td>
                    <td className="py-4 px-6 text-slate-600">{item.warehouse_location || item.warehouseLocation}</td>
                    <td className="py-4 px-6">
                      <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-semibold uppercase">
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
