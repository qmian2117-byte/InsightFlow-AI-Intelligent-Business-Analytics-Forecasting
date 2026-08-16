"use client";

import React, { useState } from "react";
import { mockProducts } from "@/lib/mockData";
import { 
  Package, 
  TrendingUp, 
  TrendingDown, 
  AlertOctagon, 
  DollarSign, 
  Sparkles,
  ArrowRight
} from "lucide-react";

export default function ProductsPage() {
  const [filterStatus, setFilterStatus] = useState<string>("All");

  const filtered = filterStatus === "All"
    ? mockProducts
    : mockProducts.filter(p => p.status === filterStatus);

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Package className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Product Performance & Margin Intelligence
            </h1>
          </div>
          <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
            Analyze product profitability, inventory turnover rates, and dead stock indicators.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {["All", "Top Seller", "Stable", "Low Stock", "Dead Stock"].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                filterStatus === status
                  ? "bg-blue-600 text-white shadow-sm font-semibold"
                  : "bg-white dark:bg-slate-900 text-gray-600 dark:text-slate-400 border border-gray-200 dark:border-slate-800"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Products Table */}
      <div className="rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-subtle">
        <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-sm font-bold text-gray-900 dark:text-white">Catalog Profitability Breakdown</h2>
          <span className="text-xs text-gray-400">{filtered.length} SKUs Listed</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 dark:bg-slate-800/80 text-gray-700 dark:text-slate-300 font-semibold border-b border-gray-100 dark:border-slate-800">
              <tr>
                <th className="p-3.5">Product Name</th>
                <th className="p-3.5">SKU Code</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5 text-right">Sales Units</th>
                <th className="p-3.5 text-right">Revenue ($)</th>
                <th className="p-3.5 text-right">Gross Margin</th>
                <th className="p-3.5 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
              {filtered.map((prod) => (
                <tr key={prod.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="p-3.5 font-bold text-gray-900 dark:text-white">{prod.name}</td>
                  <td className="p-3.5 font-mono text-gray-500">{prod.sku}</td>
                  <td className="p-3.5 text-gray-600 dark:text-slate-300">{prod.category}</td>
                  <td className="p-3.5 text-right font-mono text-gray-900 dark:text-white">{prod.sales}</td>
                  <td className="p-3.5 text-right font-mono font-bold text-blue-600 dark:text-blue-400">${prod.revenue.toLocaleString()}</td>
                  <td className="p-3.5 text-right font-mono font-bold text-emerald-600">{prod.margin}%</td>
                  <td className="p-3.5 text-center">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      prod.status === 'Top Seller' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400' :
                      prod.status === 'Low Stock' ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400' :
                      prod.status === 'Dead Stock' ? 'bg-gray-100 text-gray-700 dark:bg-slate-800 dark:text-slate-400' :
                      'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400'
                    }`}>
                      {prod.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
