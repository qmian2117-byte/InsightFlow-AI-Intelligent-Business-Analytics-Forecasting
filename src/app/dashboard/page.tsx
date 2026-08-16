"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useData } from "@/context/DataContext";
import { initialKpis, mockRevenueTrend, mockAiInsights } from "@/lib/mockData";
import { KpiCard } from "@/components/ui/KpiCard";
import { AiInsightCard } from "@/components/ui/AiInsightCard";
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from "recharts";
import { 
  Calendar, 
  Download, 
  Sparkles, 
  Bell, 
  AlertCircle, 
  CheckSquare, 
  Clock, 
  Filter, 
  Layers,
  ArrowUpRight,
  TrendingUp,
  FileSpreadsheet,
  Zap,
  CheckCircle2,
  UploadCloud,
  ArrowRight,
  Plus
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { user } = useAuth();
  const { dataset, kpis, revenueTrend, pieData, dynamicInsights, resetDataset } = useData();

  const [timeframe, setTimeframe] = useState<'7d' | '30d' | 'quarter' | 'year'>('30d');
  const [activeChartMode, setActiveChartMode] = useState<'area' | 'bar' | 'line'>('area');
  const [activeKpiFilter, setActiveKpiFilter] = useState<string | null>(null);
  const [executedInsights, setExecutedInsights] = useState<string[]>([]);

  const handleExecuteInsight = (id: string) => {
    if (!executedInsights.includes(id)) {
      setExecutedInsights([...executedInsights, id]);
    }
  };

  // Determine active KPI data, chart data, pie data, and insights
  const activeKpis = dataset ? kpis : initialKpis;
  const activeRevenueTrend = dataset ? revenueTrend : mockRevenueTrend;
  const activePieData = dataset && pieData.length > 0 ? pieData : [
    { name: "Enterprise SaaS", value: 45, color: "#2563eb" },
    { name: "Mid-Market B2B", value: 30, color: "#6366f1" },
    { name: "Small Business", value: 18, color: "#10b981" },
    { name: "Starter Tier", value: 7, color: "#f59e0b" },
  ];
  const activeInsights = dataset && dynamicInsights.length > 0 ? dynamicInsights : mockAiInsights;

  return (
    <div className="space-y-8">
      
      {/* Top Banner: CSV Upload Prompt or Active Dataset Bar */}
      {!dataset ? (
        <div className="p-6 rounded-3xl border-2 border-dashed border-blue-300 dark:border-blue-800/80 bg-gradient-to-r from-blue-50/80 via-indigo-50/50 to-white dark:from-slate-900 dark:via-blue-950/30 dark:to-slate-900 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-6 backdrop-blur-md">
          <div className="flex items-start sm:items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/30">
              <UploadCloud className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-extrabold text-gray-900 dark:text-white">
                  No CSV Dataset Uploaded Yet
                </h3>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-blue-600 text-white font-bold uppercase tracking-wider">
                  Ready for Ingestion
                </span>
              </div>
              <p className="text-xs text-gray-600 dark:text-slate-300 mt-1 max-w-xl">
                Upload your business sales or transaction CSV spreadsheet to automatically calculate your live executive KPIs, revenue charts, and AI insights.
              </p>
            </div>
          </div>

          <Link
            href="/import"
            className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xl shadow-blue-600/30 shrink-0 hover:scale-105"
          >
            <FileSpreadsheet className="h-4 w-4" />
            <span>Upload Business CSV File</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="p-4 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-600 text-white shadow-md">
              <FileCheckIcon className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-extrabold text-gray-900 dark:text-white">
                  Live CSV File Active: {dataset.fileName}
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-600 text-white font-bold uppercase">
                  {dataset.rowCount} CSV Rows Parsed
                </span>
              </div>
              <p className="text-[11px] text-gray-600 dark:text-slate-300">
                All dashboard KPIs, revenue charts, and AI insights are dynamically calculated from [{dataset.fileName}].
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/import?tab=clean"
              className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-colors"
            >
              Run AI Sanitization
            </Link>
            <button
              onClick={resetDataset}
              className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-slate-800 text-gray-600 dark:text-slate-400 hover:bg-gray-100 text-xs font-semibold"
            >
              Clear File
            </button>
          </div>
        </div>
      )}

      {/* Top Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white font-sans">
              Welcome back, {user?.name || "Jane Doe"}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/60">
              {user?.organization || "Acme Corp"} • {dataset ? "CSV Live" : "Demo Mode"}
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
            Real-time financial BI, predictive AI growth metrics, and executive decision intelligence.
          </p>
        </div>

        {/* Controls & Date Timeframe Selector */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center p-1 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs shadow-subtle">
            {(['7d', '30d', 'quarter', 'year'] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1.5 rounded-lg font-medium capitalize transition-all ${
                  timeframe === tf
                    ? 'bg-blue-600 text-white shadow-sm font-semibold'
                    : 'text-gray-600 dark:text-slate-400 hover:text-gray-900'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          <Link
            href="/reports"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors shadow-subtle"
          >
            <Download className="h-4 w-4 text-gray-400" />
            <span>Export Report</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {activeKpis.map((kpi) => (
          <KpiCard
            key={kpi.id}
            kpi={kpi}
            onClick={() => setActiveKpiFilter(activeKpiFilter === kpi.id ? null : kpi.id)}
          />
        ))}
      </div>

      {/* Main Visual Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Revenue & Net Profit Trend Chart */}
        <div className="lg:col-span-2 p-6 rounded-3xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <span>Revenue & Profit Performance ($)</span>
                <span className="text-[10px] font-normal text-gray-400 dark:text-slate-500">
                  ({dataset ? `Calculated from ${dataset.fileName}` : "12-Month Trend + AI Forecast"})
                </span>
              </h2>
            </div>

            {/* Chart Mode Switcher */}
            <div className="flex items-center gap-2 text-xs font-medium">
              <div className="flex items-center p-0.5 rounded-lg border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-800 text-[11px]">
                {(['area', 'bar', 'line'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setActiveChartMode(mode)}
                    className={`px-2.5 py-1 rounded-md capitalize transition-all ${
                      activeChartMode === mode ? 'bg-blue-600 text-white font-bold' : 'text-gray-600 dark:text-slate-400'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              {activeChartMode === 'area' ? (
                <AreaChart data={activeRevenueTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.35}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorProf" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.35}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(156, 163, 175, 0.2)" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v/1000}k`} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.95)",
                      borderColor: "#334155",
                      borderRadius: "0.75rem",
                      color: "#fff",
                      fontSize: "12px"
                    }}
                    formatter={(val: any) => [`$${Number(val).toLocaleString()}`, ""]}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRev)" />
                  <Area type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorProf)" />
                </AreaChart>
              ) : activeChartMode === 'bar' ? (
                <BarChart data={activeRevenueTrend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(156, 163, 175, 0.2)" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${v/1000}k`} />
                  <Tooltip contentStyle={{ backgroundColor: "#0f172a", color: "#fff", borderRadius: "12px", fontSize: "12px" }} />
                  <Bar dataKey="revenue" fill="#2563eb" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              ) : (
                <LineChart data={activeRevenueTrend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(156, 163, 175, 0.2)" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${v/1000}k`} />
                  <Tooltip contentStyle={{ backgroundColor: "#0f172a", color: "#fff", borderRadius: "12px", fontSize: "12px" }} />
                  <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={3} />
                  <Line type="monotone" dataKey="expenses" stroke="#f43f5e" strokeWidth={2} strokeDasharray="3 3" />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 1 Col: Customer Revenue Share Donut Chart */}
        <div className="p-6 rounded-3xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle space-y-4 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-gray-900 dark:text-white">
              Revenue Share Breakdown
            </h2>
            <p className="text-xs text-gray-400 dark:text-slate-500 mt-0.5">
              {dataset ? `Categorized from ${dataset.fileName}` : "Enterprise accounts generate 45% of total MRR"}
            </p>

            <div className="h-48 w-full relative mt-4 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={activePieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {activePieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.95)",
                      borderColor: "#334155",
                      borderRadius: "0.75rem",
                      color: "#fff",
                      fontSize: "12px"
                    }}
                    formatter={(val: any) => [`${val}%`, "Share"]}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-lg font-bold text-gray-900 dark:text-white">
                  {dataset ? `${activePieData[0]?.value || 50}%` : "$142k"}
                </span>
                <span className="text-[10px] text-gray-400 dark:text-slate-500">
                  {dataset ? activePieData[0]?.name || "Top Share" : "Total MRR"}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-100 dark:border-slate-800">
            {activePieData.map((item) => (
              <div key={item.name} className="flex items-center gap-2 text-xs">
                <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-gray-600 dark:text-slate-300 truncate">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* AI Insights & Executive Actions Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              AI Generated Executive Insights
            </h2>
          </div>
          <Link href="/insights" className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">
            <span>View All Insights</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activeInsights.map((insight) => (
            <AiInsightCard
              key={insight.id}
              insight={{
                ...insight,
                actionItem: executedInsights.includes(insight.id)
                  ? "Optimization Action Executed ✓"
                  : insight.actionItem,
              }}
              onExecuteAction={handleExecuteInsight}
            />
          ))}
        </div>
      </div>

    </div>
  );
}

function FileCheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/>
      <path d="M14 2v4a1 1 0 0 0 1 1h4"/>
      <path d="m9 15 2 2 4-4"/>
    </svg>
  );
}
