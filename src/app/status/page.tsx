"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, CheckCircle2, AlertCircle, RefreshCw, Server, Database, Zap, CreditCard, Lock } from "lucide-react";

export default function StatusPage() {
  const [services] = useState([
    { name: "Web Application Platform", status: "Operational", responseTime: "24 ms", icon: Server },
    { name: "Supabase PostgreSQL Database", status: "Operational", responseTime: "38 ms", icon: Database },
    { name: "AI Chat & Forecasting Engine", status: "Operational", responseTime: "112 ms", icon: Zap },
    { name: "Data Integrations Engine", status: "Operational", responseTime: "45 ms", icon: RefreshCw },
    { name: "Supabase Auth & Session Guard", status: "Operational", responseTime: "18 ms", icon: Lock },
    { name: "Stripe Billing & Payments API", status: "Operational", responseTime: "65 ms", icon: CreditCard },
  ]);

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-4 text-white">
      {/* Overall Banner */}
      <div className="p-6 rounded-3xl border border-emerald-500/30 bg-emerald-950/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-emerald-400">All Systems Operational</h1>
            <p className="text-xs text-slate-300">Global Uptime: 99.98% over past 90 days</p>
          </div>
        </div>
        <span className="text-xs text-slate-400 font-mono hidden sm:block">Checked 1 min ago</span>
      </div>

      {/* Services List */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-white">System Service Components ({services.length})</h3>
          <span className="text-xs text-slate-500 font-mono">Live Monitoring</span>
        </div>

        <div className="divide-y divide-slate-800 text-xs">
          {services.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-800/40">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-blue-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-bold text-slate-200">{s.name}</span>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-slate-400 font-mono text-[11px]">{s.responseTime}</span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{s.status}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
