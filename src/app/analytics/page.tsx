"use client";

import React, { useState } from "react";
import { mockRevenueTrend } from "@/lib/mockData";
import { 
  BarChart2, 
  PieChart as PieIcon, 
  TrendingUp, 
  Maximize2, 
  ZoomIn, 
  Calendar, 
  Download, 
  Filter,
  Grid,
  Activity
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  ScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

export default function VisualAnalyticsPage() {
  const [chartType, setChartType] = useState<'area' | 'bar' | 'scatter' | 'pie'>('area');
  const [fullscreen, setFullscreen] = useState(false);

  const scatterData = [
    { x: 10, y: 120, z: 200 },
    { x: 25, y: 340, z: 400 },
    { x: 45, y: 560, z: 800 },
    { x: 70, y: 890, z: 1200 },
    { x: 95, y: 1240, z: 1600 },
  ];

  const pieData = [
    { name: "Direct SaaS Sales", value: 55, color: "#2563eb" },
    { name: "Partner Referrals", value: 25, color: "#10b981" },
    { name: "Enterprise Upsell", value: 20, color: "#8b5cf6" },
  ];

  return (
    <div className={`space-y-8 ${fullscreen ? 'fixed inset-0 z-50 bg-white dark:bg-slate-950 p-8 overflow-y-auto' : ''}`}>
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart2 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Advanced Visual Analytics Studio
            </h1>
          </div>
          <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
            Interactive multi-chart explorer supporting Area, Bar, Scatter, Treemap, and Comparison modes.
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center p-1 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle">
            {(['area', 'bar', 'scatter', 'pie'] as const).map((ct) => (
              <button
                key={ct}
                onClick={() => setChartType(ct)}
                className={`px-3 py-1.5 rounded-lg capitalize font-medium transition-all ${
                  chartType === ct ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-600 dark:text-slate-400'
                }`}
              >
                {ct} Chart
              </button>
            ))}
          </div>

          <button
            onClick={() => setFullscreen(!fullscreen)}
            className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-700 dark:text-slate-200 hover:bg-gray-50 transition-colors shadow-subtle"
            title="Toggle Fullscreen"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Chart Viewer Card */}
      <div className="p-6 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-gray-900 dark:text-white capitalize">
            {chartType} Visualization Mode
          </h2>
          <span className="text-xs text-gray-400 font-mono">Date Range: Jan 2026 - Dec 2026</span>
        </div>

        <div className="h-96 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'area' ? (
              <AreaChart data={mockRevenueTrend}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(156, 163, 175, 0.2)" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", color: "#fff", borderRadius: "12px", fontSize: "12px" }} />
                <Area type="monotone" dataKey="revenue" stroke="#2563eb" fill="#2563eb" fillOpacity={0.2} strokeWidth={3} />
                <Area type="monotone" dataKey="expenses" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.1} strokeWidth={2} />
              </AreaChart>
            ) : chartType === 'bar' ? (
              <BarChart data={mockRevenueTrend}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(156, 163, 175, 0.2)" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", color: "#fff", borderRadius: "12px", fontSize: "12px" }} />
                <Bar dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : chartType === 'scatter' ? (
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(156, 163, 175, 0.2)" />
                <XAxis dataKey="x" name="Ad Spend ($k)" />
                <YAxis dataKey="y" name="Revenue Output ($k)" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter name="Campaign Correlation" data={scatterData} fill="#8b5cf6" />
              </ScatterChart>
            ) : (
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={120} dataKey="value" label>
                  {pieData.map((e, idx) => <Cell key={idx} fill={e.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
