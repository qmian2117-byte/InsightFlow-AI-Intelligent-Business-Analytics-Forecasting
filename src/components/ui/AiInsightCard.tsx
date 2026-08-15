"use client";

import React from "react";
import { AiInsight } from "@/types";
import { Sparkles, AlertTriangle, ArrowRight, CheckCircle2, Zap } from "lucide-react";

interface AiInsightCardProps {
  insight: AiInsight;
  onExecuteAction?: (insightId: string) => void;
}

export const AiInsightCard: React.FC<AiInsightCardProps> = ({ insight, onExecuteAction }) => {
  const getBadgeStyle = (type: AiInsight['type']) => {
    switch (type) {
      case 'growth':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800';
      case 'risk':
        return 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-800';
      case 'opportunity':
        return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-800';
      case 'anomaly':
        return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-slate-800 dark:text-slate-300';
    }
  };

  return (
    <div className="p-5 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle hover:border-gray-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between">
      <div>
        {/* Top bar: Category + Impact Score */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${getBadgeStyle(insight.type)}`}>
              {insight.category} • {insight.type}
            </span>
            <span className="text-[11px] text-gray-400 dark:text-slate-500">
              {insight.createdAt}
            </span>
          </div>

          <div className="flex items-center gap-1 text-[11px] font-bold text-slate-700 dark:text-slate-300 bg-gray-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
            <Zap className="h-3 w-3 text-amber-500" />
            <span>Impact: {insight.impactScore}/100</span>
          </div>
        </div>

        <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-1.5 flex items-center gap-2">
          {insight.title}
        </h4>

        <p className="text-xs text-gray-600 dark:text-slate-300 mb-3 leading-relaxed">
          {insight.description}
        </p>

        {/* Affected Metric Pill */}
        <div className="p-2.5 rounded-xl bg-gray-50 dark:bg-slate-800/60 border border-gray-100 dark:border-slate-800/80 mb-4 text-xs font-mono text-gray-700 dark:text-slate-300 flex items-center justify-between">
          <span className="text-gray-400 dark:text-slate-500 font-sans text-[11px]">Metric Impact:</span>
          <span className="font-semibold text-blue-600 dark:text-blue-400">{insight.metricAffected}</span>
        </div>
      </div>

      {/* Action Item & CTA */}
      <div className="pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-gray-700 dark:text-slate-300 truncate">
          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
          <span className="truncate">{insight.actionItem}</span>
        </div>

        <button
          onClick={() => onExecuteAction && onExecuteAction(insight.id)}
          className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-colors shadow-sm"
        >
          <span>Execute</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
