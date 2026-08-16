"use client";

import React, { useState } from "react";
import { Sparkles, CheckCircle, ShieldCheck, AlertTriangle, RefreshCw, FileSpreadsheet, Check, X, Download } from "lucide-react";

export default function DataQualityPage() {
  const [issues, setIssues] = useState([
    {
      id: "dq_1",
      row: 42,
      column: "gross_revenue",
      issueType: "Outlier",
      severity: "high",
      originalValue: "$9,999,999.00",
      suggestedFix: "$9,999.00",
      status: "pending",
    },
    {
      id: "dq_2",
      row: 108,
      column: "transaction_date",
      issueType: "Wrong Date Format",
      severity: "medium",
      originalValue: "08/10/26",
      suggestedFix: "2026-08-10",
      status: "pending",
    },
    {
      id: "dq_3",
      row: 215,
      column: "customer_id",
      issueType: "Missing Value",
      severity: "low",
      originalValue: "NULL",
      suggestedFix: "CUST_UNKNOWN",
      status: "pending",
    },
    {
      id: "dq_4",
      row: 340,
      column: "unit_margin_pct",
      issueType: "Negative Value",
      severity: "high",
      originalValue: "-45.0%",
      suggestedFix: "0.0%",
      status: "pending",
    },
  ]);

  const [appliedCount, setAppliedCount] = useState(0);

  const handleApprove = (id: string) => {
    setIssues(issues.map((i) => (i.id === id ? { ...i, status: "approved" } : i)));
    setAppliedCount(appliedCount + 1);
  };

  const handleReject = (id: string) => {
    setIssues(issues.map((i) => (i.id === id ? { ...i, status: "rejected" } : i)));
  };

  const handleApproveAll = () => {
    setIssues(issues.map((i) => ({ ...i, status: "approved" })));
    setAppliedCount(issues.length);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-blue-400" />
            <h1 className="text-2xl font-bold tracking-tight text-white">Data Quality & Anomaly Center</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Automated AI scanning detects missing values, duplicate rows, currency mismatches, and mathematical outliers before analysis.
          </p>
        </div>

        <button
          onClick={handleApproveAll}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30"
        >
          <Sparkles className="h-4 w-4" />
          <span>Approve All Corrections</span>
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block font-semibold">Data Quality Score</span>
            <span className="text-3xl font-extrabold text-emerald-400">94%</span>
          </div>
          <div className="h-10 w-10 rounded-xl bg-emerald-950 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-bold text-xs">
            A+
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900">
          <span className="text-xs text-slate-400 block font-semibold">Total Scanned Rows</span>
          <span className="text-2xl font-bold text-white mt-1 block">14,250</span>
        </div>

        <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900">
          <span className="text-xs text-slate-400 block font-semibold">Anomalies Detected</span>
          <span className="text-2xl font-bold text-amber-400 mt-1 block">{issues.length}</span>
        </div>

        <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900">
          <span className="text-xs text-slate-400 block font-semibold">Approved Fixes</span>
          <span className="text-2xl font-bold text-blue-400 mt-1 block">{appliedCount}</span>
        </div>
      </div>

      {/* Issues Review Table */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-white">Detected Data Inconsistencies ({issues.length})</h3>
          <span className="text-xs text-slate-500 font-mono">User Approval Required Prior to Commit</span>
        </div>

        <div className="divide-y divide-slate-800 text-xs">
          {issues.map((iss) => (
            <div key={iss.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-800/40 transition-colors">
              <div className="flex items-center gap-3">
                <div
                  className={`h-9 w-9 rounded-xl flex items-center justify-center font-bold text-xs ${
                    iss.severity === "high"
                      ? "bg-rose-950 border border-rose-500/30 text-rose-400"
                      : "bg-amber-950 border border-amber-500/30 text-amber-400"
                  }`}
                >
                  R{iss.row}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white">{iss.issueType}</span>
                    <span className="text-slate-400 text-[11px]">in column <strong>{iss.column}</strong></span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Original: <code className="text-rose-400 bg-rose-950/40 px-1 rounded">{iss.originalValue}</code> → Suggested: <code className="text-emerald-400 bg-emerald-950/40 px-1 rounded">{iss.suggestedFix}</code>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {iss.status === "approved" ? (
                  <span className="text-[11px] font-bold text-emerald-400 bg-emerald-950/50 px-2.5 py-1 rounded border border-emerald-500/30 flex items-center gap-1">
                    <Check className="h-3.5 w-3.5" />
                    <span>Applied</span>
                  </span>
                ) : iss.status === "rejected" ? (
                  <span className="text-[11px] font-bold text-slate-500 bg-slate-800 px-2.5 py-1 rounded">
                    Ignored
                  </span>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleApprove(iss.id)}
                      className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1 shadow"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Approve Fix</span>
                    </button>
                    <button
                      onClick={() => handleReject(iss.id)}
                      className="px-3 py-1.5 rounded-lg border border-slate-800 hover:bg-slate-800 text-slate-400 font-semibold text-xs"
                    >
                      Ignore
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
