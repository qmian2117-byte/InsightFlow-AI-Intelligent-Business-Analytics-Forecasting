"use client";

import React, { useState } from "react";
import { ShieldAlert, Users, Building2, HardDrive, Cpu, Flag, Activity, FileText } from "lucide-react";

export default function AdminPanelPage() {
  const [featureFlags, setFeatureFlags] = useState({
    geminiV2Engine: true,
    supabaseRealtimeSync: true,
    automatedPdfExporter: true,
    experimentalProphetForecasting: false,
  });

  const toggleFlag = (key: keyof typeof featureFlags) => {
    setFeatureFlags({ ...featureFlags, [key]: !featureFlags[key] });
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-6 w-6 text-purple-600 dark:text-purple-400" />
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            System Admin Panel
          </h1>
        </div>
        <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
          Platform administration: System health logs, global AI token usage, storage quotas, and feature flags.
        </p>
      </div>

      {/* Admin KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <span className="text-xs text-gray-400">Total System Users</span>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">12,480</p>
        </div>
        <div className="p-4 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <span className="text-xs text-gray-400">Active Organizations</span>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">1,420</p>
        </div>
        <div className="p-4 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <span className="text-xs text-gray-400">AI Tokens Consumed</span>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">42.8M</p>
        </div>
        <div className="p-4 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <span className="text-xs text-gray-400">Database Storage</span>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">184.2 GB</p>
        </div>
      </div>

      {/* Feature Flags Manager */}
      <div className="p-6 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle space-y-4">
        <h2 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <Flag className="h-4 w-4 text-purple-500" />
          <span>Global Feature Flags & Experiments</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {Object.entries(featureFlags).map(([flagKey, enabled]) => (
            <div key={flagKey} className="p-3.5 rounded-xl border border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/50 flex items-center justify-between">
              <div>
                <p className="font-bold text-gray-900 dark:text-white font-mono">{flagKey}</p>
                <p className="text-[10px] text-gray-400">Toggle live feature availability across tenant sessions</p>
              </div>

              <button
                onClick={() => toggleFlag(flagKey as any)}
                className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase transition-all ${
                  enabled ? 'bg-emerald-500 text-white' : 'bg-gray-300 dark:bg-slate-700 text-gray-700 dark:text-slate-300'
                }`}
              >
                {enabled ? 'Enabled' : 'Disabled'}
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
