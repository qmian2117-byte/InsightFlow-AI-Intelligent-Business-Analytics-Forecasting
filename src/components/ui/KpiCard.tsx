"use client";

import React from "react";
import { KpiMetric } from "@/types";
import { TrendingUp, TrendingDown, Minus, ArrowUpRight } from "lucide-react";

interface KpiCardProps {
  kpi: KpiMetric;
  onClick?: () => void;
}

export const KpiCard: React.FC<KpiCardProps> = ({ kpi, onClick }) => {
  const isPositive = kpi.changeType === "increase";
  const isNegative = kpi.changeType === "decrease";

  return (
    <div
      onClick={onClick}
      className="p-5 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle hover:shadow-card-elevated hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group relative overflow-hidden"
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-semibold text-gray-500 dark:text-slate-400">
          {kpi.title}
        </span>
        <div className="p-1.5 rounded-lg bg-gray-50 dark:bg-slate-800/80 text-gray-400 group-hover:text-blue-500 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/40 transition-colors">
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>

      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          {kpi.value}
        </h3>
        
        {/* Trend Pill */}
        <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
          isPositive
            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/40"
            : isNegative
            ? "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400 border border-rose-200/50 dark:border-rose-800/40"
            : "bg-gray-100 text-gray-700 dark:bg-slate-800 dark:text-slate-300"
        }`}>
          {isPositive && <TrendingUp className="h-3 w-3" />}
          {isNegative && <TrendingDown className="h-3 w-3" />}
          {!isPositive && !isNegative && <Minus className="h-3 w-3" />}
          <span>{kpi.change > 0 ? `+${kpi.change}%` : `${kpi.change}%`}</span>
        </div>
      </div>

      <p className="text-[11px] text-gray-400 dark:text-slate-500 mt-2 truncate">
        {kpi.description}
      </p>

      {/* Subtle bottom accent line on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
};
