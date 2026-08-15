"use client";

import React, { useState } from "react";
import { Bell, AlertTriangle, TrendingDown, CreditCard, Users, CheckCircle2, Sliders, Mail } from "lucide-react";

export default function AlertsPage() {
  const [alerts, setAlerts] = useState([
    { id: 1, type: "Revenue Drop", severity: "high", msg: "Weekly B2B revenue dropped 12% below threshold", channel: "Email & In-App", time: "10 mins ago", active: true },
    { id: 2, type: "Inventory Shortage", severity: "high", msg: "Dedicated Hardware Node (SKU-402) reached critical 4 unit threshold", channel: "Slack & Email", time: "1 hour ago", active: true },
    { id: 3, type: "Customer Churn", severity: "medium", msg: "Starter Tier 30-day churn elevated to 3.2%", channel: "In-App", time: "3 hours ago", active: true },
    { id: 4, type: "Payment Failure", severity: "medium", msg: "2 Enterprise invoice payment attempts failed (Stripe)", channel: "Email", time: "Yesterday", active: false },
    { id: 5, type: "Sales Milestone", severity: "low", msg: "Monthly recurring revenue surpassed $140,000 landmark!", channel: "In-App", time: "2 days ago", active: false },
  ]);

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Bell className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Smart Alerts & Trigger Notifications
          </h1>
        </div>
        <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
          Automated threshold monitors for revenue drops, inventory shortages, churn spikes, and payment failures.
        </p>
      </div>

      {/* Alert Feed Table */}
      <div className="rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-subtle">
        <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-sm font-bold text-gray-900 dark:text-white">Active Alert Feed</h2>
          <span className="text-xs text-gray-400">{alerts.filter(a => a.active).length} Unresolved Alerts</span>
        </div>

        <div className="divide-y divide-gray-100 dark:divide-slate-800 text-xs">
          {alerts.map((alt) => (
            <div key={alt.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    alt.severity === 'high' ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400' :
                    alt.severity === 'medium' ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400' :
                    'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400'
                  }`}>
                    {alt.type}
                  </span>
                  <span className="text-gray-400 text-[11px] font-mono">{alt.time}</span>
                </div>
                <p className="font-semibold text-gray-800 dark:text-slate-200">{alt.msg}</p>
                <p className="text-[10px] text-gray-400">Notification Channels: {alt.channel}</p>
              </div>

              <button
                onClick={() => setAlerts(alerts.map(a => a.id === alt.id ? { ...a, active: !a.active } : a))}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-colors ${
                  alt.active
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                    : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200'
                }`}
              >
                {alt.active ? "Mark Resolved" : "Resolved ✓"}
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
