"use client";

import React, { useState } from "react";
import { mockRevenueTrend } from "@/lib/mockData";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";
import { 
  TrendingUp, 
  Calendar, 
  Sparkles, 
  Zap, 
  Info, 
  Sliders, 
  Download,
  ShieldCheck
} from "lucide-react";

export default function ForecastingPage() {
  const [horizon, setHorizon] = useState<'daily' | 'weekly' | 'monthly' | 'quarterly'>('monthly');

  return (
    <div className="space-y-8">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Predictive Sales & Revenue Forecast
            </h1>
          </div>
          <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
            Machine learning forecast models with upper and lower bound confidence intervals.
          </p>
        </div>

        {/* Time Horizon Selector */}
        <div className="flex items-center p-1 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs shadow-subtle">
          {(['daily', 'weekly', 'monthly', 'quarterly'] as const).map((h) => (
            <button
              key={h}
              onClick={() => setHorizon(h)}
              className={`px-3 py-1.5 rounded-lg capitalize font-medium transition-all ${
                horizon === h ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-600 dark:text-slate-400'
              }`}
            >
              {h}
            </button>
          ))}
        </div>
      </div>

      {/* Main Forecast Chart Container */}
      <div className="p-6 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span>{horizon.toUpperCase()} Revenue Forecast ($)</span>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 font-bold px-2 py-0.5 rounded border border-emerald-200">
                95% Confidence Bounds
              </span>
            </h2>
            <p className="text-xs text-gray-400 dark:text-slate-500 mt-0.5">
              Trained on 36 months of historical transactions + seasonal variables.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 text-blue-600 font-semibold">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-600" /> Projected Revenue
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-400/40" /> Confidence Interval
            </span>
          </div>
        </div>

        <div className="h-80 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockRevenueTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorFc" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(156, 163, 175, 0.2)" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v/1000}k`} />
              <Tooltip
                contentStyle={{ backgroundColor: "#0f172a", color: "#fff", borderRadius: "12px", fontSize: "12px" }}
                formatter={(val: any) => [`$${Number(val).toLocaleString()}`, ""]}
              />
              <Area type="monotone" dataKey="forecast" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorFc)" />
              <Area type="monotone" dataKey="confidenceUpper" stroke="#94a3b8" strokeDasharray="3 3" fillOpacity={0} />
              <Area type="monotone" dataKey="confidenceLower" stroke="#94a3b8" strokeDasharray="3 3" fillOpacity={0} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Model Rationale & Forecast Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="p-5 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase">
            <Sparkles className="h-4 w-4" /> Model Explanation
          </div>
          <h4 className="text-sm font-bold text-gray-900 dark:text-white">Why Q4 Growth Accelerated</h4>
          <p className="text-xs text-gray-600 dark:text-slate-300 leading-relaxed">
            The model identified strong Q4 seasonality (+22%) driven by B2B budget flushes and annual enterprise plan renewals.
          </p>
        </div>

        <div className="p-5 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase">
            <ShieldCheck className="h-4 w-4" /> Risk Sensitivity
          </div>
          <h4 className="text-sm font-bold text-gray-900 dark:text-white">Downside Risk Scenario</h4>
          <p className="text-xs text-gray-600 dark:text-slate-300 leading-relaxed">
            Even in a conservative scenario with 5% churn increase, net monthly revenue remains above **$132,000**.
          </p>
        </div>

        <div className="p-5 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase">
            <Zap className="h-4 w-4" /> Executive Action
          </div>
          <h4 className="text-sm font-bold text-gray-900 dark:text-white">CapEx Recommendation</h4>
          <p className="text-xs text-gray-600 dark:text-slate-300 leading-relaxed">
            Approve Q4 marketing expansion budget ($15,000) to capture predicted $185,000 expansion window.
          </p>
        </div>

      </div>

    </div>
  );
}
