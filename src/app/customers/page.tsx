"use client";

import React from "react";
import { mockCustomerSegments } from "@/lib/mockData";
import { 
  Users, 
  UserCheck, 
  TrendingUp, 
  AlertCircle, 
  Globe2, 
  Repeat, 
  DollarSign,
  ArrowUpRight
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

export default function CustomersPage() {
  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Customer Lifetime Value & Churn Analytics
          </h1>
        </div>
        <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
          Segmentation matrix, retention cohorts, churn probability scoring, and geographic distribution.
        </p>
      </div>

      {/* Customer KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <span className="text-xs text-gray-500 dark:text-slate-400">Total Active Customers</span>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">1,420</p>
          <span className="text-[11px] text-emerald-600 font-semibold">+8.5% MoM Net Growth</span>
        </div>
        <div className="p-5 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <span className="text-xs text-gray-500 dark:text-slate-400">Average Lifetime Value (LTV)</span>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">$4,850</p>
          <span className="text-[11px] text-emerald-600 font-semibold">+11.4% vs last year</span>
        </div>
        <div className="p-5 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <span className="text-xs text-gray-500 dark:text-slate-400">Repeat Purchase Rate</span>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">78.2%</p>
          <span className="text-[11px] text-blue-600 font-semibold">High Retention Cohort</span>
        </div>
        <div className="p-5 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <span className="text-xs text-gray-500 dark:text-slate-400">Monthly Net Churn Rate</span>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">1.8%</p>
          <span className="text-[11px] text-emerald-600 font-semibold">Industry Benchmark: 3.5%</span>
        </div>
      </div>

      {/* Customer Segmentation Matrix Table */}
      <div className="rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-subtle">
        <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-sm font-bold text-gray-900 dark:text-white">Customer Segment Matrix</h2>
          <span className="text-xs text-gray-400">4 Core Tiers</span>
        </div>

        <div className="divide-y divide-gray-100 dark:divide-slate-800 text-xs">
          {mockCustomerSegments.map((seg) => (
            <div key={seg.segment} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="space-y-0.5">
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">{seg.segment}</h4>
                <p className="text-gray-400 dark:text-slate-500">{seg.count} Active Accounts</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-6 font-mono text-xs">
                <div>
                  <span className="text-[10px] block text-gray-400">Avg LTV</span>
                  <span className="font-bold text-gray-900 dark:text-white">${seg.avgLtv.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[10px] block text-gray-400">Annual Growth</span>
                  <span className={`font-bold ${seg.growth > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {seg.growth > 0 ? `+${seg.growth}%` : `${seg.growth}%`}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] block text-gray-400">Churn Risk</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    seg.churnRisk === 'Low' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400' :
                    seg.churnRisk === 'Medium' ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400' :
                    'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400'
                  }`}>
                    {seg.churnRisk} Risk
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Geographic Insights Grid */}
      <div className="p-6 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle space-y-4">
        <h2 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <Globe2 className="h-4 w-4 text-blue-500" />
          <span>Top Revenue Regions</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="p-3 rounded-xl bg-gray-50 dark:bg-slate-800/60">
            <span className="text-gray-400">North America</span>
            <p className="text-base font-bold text-gray-900 dark:text-white mt-1">$84,200 (59%)</p>
          </div>
          <div className="p-3 rounded-xl bg-gray-50 dark:bg-slate-800/60">
            <span className="text-gray-400">Europe (EU)</span>
            <p className="text-base font-bold text-gray-900 dark:text-white mt-1">$38,500 (27%)</p>
          </div>
          <div className="p-3 rounded-xl bg-gray-50 dark:bg-slate-800/60">
            <span className="text-gray-400">Asia-Pacific</span>
            <p className="text-base font-bold text-gray-900 dark:text-white mt-1">$14,100 (10%)</p>
          </div>
          <div className="p-3 rounded-xl bg-gray-50 dark:bg-slate-800/60">
            <span className="text-gray-400">Latin America</span>
            <p className="text-base font-bold text-gray-900 dark:text-white mt-1">$6,050 (4%)</p>
          </div>
        </div>
      </div>

    </div>
  );
}
