"use client";

import React from "react";
import { 
  Boxes, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  RefreshCw, 
  Truck, 
  Clock 
} from "lucide-react";

export default function InventoryPage() {
  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Boxes className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Inventory Intelligence & Stock Optimization
          </h1>
        </div>
        <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
          Predictive out-of-stock risk alerts, automatic reorder recommendations, and supplier lead times.
        </p>
      </div>

      {/* Out of Stock Urgent Alert Banner */}
      <div className="p-5 rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/60 dark:bg-rose-950/20 text-rose-900 dark:text-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <AlertTriangle className="h-6 w-6 text-rose-600 shrink-0" />
          <div>
            <h3 className="text-sm font-bold">Imminent Stockout Alert: Dedicated Hardware Node (SKU-402)</h3>
            <p className="text-xs text-rose-700 dark:text-rose-300 mt-0.5">
              Only 4 units remaining. Current burn rate will trigger stockout in 3.3 days.
            </p>
          </div>
        </div>

        <button className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors shrink-0 shadow-sm">
          Trigger Supplier Reorder (25 Units)
        </button>
      </div>

      {/* Restocking Suggestions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="p-5 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-emerald-600">
            <span>Fast Moving Item</span>
            <span className="bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">High Demand</span>
          </div>
          <h4 className="text-sm font-bold text-gray-900 dark:text-white">AI Analytics Pro Suite</h4>
          <p className="text-xs text-gray-500 dark:text-slate-400">Monthly velocity: 420 units/mo. Digital fulfillment ensures 100% SLA.</p>
        </div>

        <div className="p-5 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-rose-600">
            <span>Critical Stockout Risk</span>
            <span className="bg-rose-50 dark:bg-rose-950 px-2 py-0.5 rounded">Action Required</span>
          </div>
          <h4 className="text-sm font-bold text-gray-900 dark:text-white">Dedicated Hardware Node (SKU-402)</h4>
          <p className="text-xs text-gray-500 dark:text-slate-400">Reorder point: 10 units. Lead time from TechSupply Inc: 4 business days.</p>
        </div>

        <div className="p-5 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-gray-500">
            <span>Slow Moving / Dead Stock</span>
            <span className="bg-gray-100 dark:bg-slate-800 px-2 py-0.5 rounded">Liquidate</span>
          </div>
          <h4 className="text-sm font-bold text-gray-900 dark:text-white">Legacy Reporting Tool (SKU-109)</h4>
          <p className="text-xs text-gray-500 dark:text-slate-400">0 sales past 60 days. Suggest sunsetting or bundling with Pro Suite.</p>
        </div>

      </div>

    </div>
  );
}
