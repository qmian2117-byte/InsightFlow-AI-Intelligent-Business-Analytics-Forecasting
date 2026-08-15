"use client";

import React, { useState } from "react";
import { Plug, Check, ArrowRight, Database, FileSpreadsheet, CreditCard, Globe, RefreshCw } from "lucide-react";

export default function IntegrationsPage() {
  const [connected, setConnected] = useState<string[]>(["PostgreSQL / Supabase", "Stripe Billing"]);

  const integrations = [
    { name: "Google Sheets", category: "Spreadsheet", desc: "Sync live Google Sheets ranges to BI dashboard", icon: FileSpreadsheet },
    { name: "Shopify Store", category: "E-Commerce", desc: "Automated orders and customer LTV sync", icon: Globe },
    { name: "WooCommerce", category: "E-Commerce", desc: "WordPress store analytics integration", icon: Globe },
    { name: "Stripe Billing", category: "Payments", desc: "Realtime subscription MRR, churn, and invoices", icon: CreditCard },
    { name: "PayPal Express", category: "Payments", desc: "Payment gateway transaction ingestion", icon: CreditCard },
    { name: "PostgreSQL / Supabase", category: "Database", desc: "Direct SQL connection with Row Level Security", icon: Database },
    { name: "MySQL Database", category: "Database", desc: "Relational database connection pool", icon: Database },
    { name: "Custom Webhooks & REST API", category: "Developer", desc: "Push JSON events via secure API endpoints", icon: Plug },
  ];

  const toggleConnect = (name: string) => {
    if (connected.includes(name)) {
      setConnected(connected.filter(c => c !== name));
    } else {
      setConnected([...connected, name]);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Plug className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Integration Hub & Data Connectors
          </h1>
        </div>
        <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
          Connect your existing payment processors, databases, e-commerce stores, and webhooks in 1 click.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {integrations.map((item) => {
          const Icon = item.icon;
          const isConn = connected.includes(item.name);
          return (
            <div key={item.name} className="p-5 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-gray-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white">{item.name}</h3>
                    <span className="text-[10px] px-2 py-0.5 rounded font-bold uppercase bg-gray-100 dark:bg-slate-800 text-gray-500">{item.category}</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">{item.desc}</p>
                </div>
              </div>

              <button
                onClick={() => toggleConnect(item.name)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                  isConn
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200'
                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                }`}
              >
                {isConn ? "Connected ✓" : "Connect"}
              </button>
            </div>
          );
        })}
      </div>

    </div>
  );
}
