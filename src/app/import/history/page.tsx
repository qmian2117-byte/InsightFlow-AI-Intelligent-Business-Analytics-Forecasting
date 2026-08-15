"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FileText, Download, RotateCcw, Trash2, CheckCircle2, AlertTriangle, ArrowLeft } from "lucide-react";

export default function ImportHistoryPage() {
  const [history, setHistory] = useState([
    {
      id: "imp_101",
      fileName: "Q3_Sales_Transactions_2026.csv",
      source: "CSV Upload",
      rows: 14250,
      date: "Aug 10, 2026 14:32",
      status: "Success",
      duration: "1.2s",
      warnings: 0,
      errors: 0,
    },
    {
      id: "imp_102",
      fileName: "Inventory_Stock_Master.xlsx",
      source: "Excel",
      rows: 3200,
      date: "Aug 08, 2026 09:15",
      status: "Success",
      duration: "0.8s",
      warnings: 2,
      errors: 0,
    },
    {
      id: "imp_103",
      fileName: "Customer_LTV_Export.csv",
      source: "CSV Upload",
      rows: 890,
      date: "Aug 05, 2026 16:44",
      status: "Warning",
      duration: "0.5s",
      warnings: 14,
      errors: 0,
    },
    {
      id: "imp_104",
      fileName: "Legacy_Store_Data_2024.csv",
      source: "CSV Upload",
      rows: 0,
      date: "Aug 01, 2026 11:20",
      status: "Failed",
      duration: "0.3s",
      warnings: 0,
      errors: 8,
    },
  ]);

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/import"
            className="inline-flex items-center gap-1.5 text-xs text-blue-400 font-semibold mb-2 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Import Center</span>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-white">Import History & Audit Log</h1>
          <p className="text-xs text-slate-400 mt-1">Review past dataset ingestion runs, row counts, durations, and download error logs.</p>
        </div>
      </div>

      {/* History Table */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-white">Historical Ingestion Jobs ({history.length})</h3>
          <span className="text-xs text-slate-500 font-mono">Row Level Audit Active</span>
        </div>

        <div className="divide-y divide-slate-800 text-xs">
          {history.map((job) => (
            <div key={job.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-800/40 transition-colors">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-blue-400">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold text-white">{job.fileName}</p>
                  <p className="text-[11px] text-slate-500">{job.source} • {job.date} • Duration: {job.duration}</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div>
                  <span className="text-slate-400 text-[11px] block">Processed Rows</span>
                  <span className="font-bold text-white">{job.rows.toLocaleString()}</span>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    job.status === "Success"
                      ? "bg-emerald-950 text-emerald-400 border border-emerald-500/30"
                      : job.status === "Warning"
                      ? "bg-amber-950 text-amber-400 border border-amber-500/30"
                      : "bg-rose-950 text-rose-400 border border-rose-500/30"
                  }`}
                >
                  {job.status}
                </span>

                <div className="flex items-center gap-2">
                  {job.errors > 0 && (
                    <button className="p-1.5 rounded-lg border border-slate-800 hover:bg-slate-800 text-rose-400 text-[11px] flex items-center gap-1">
                      <Download className="h-3.5 w-3.5" />
                      <span>Errors ({job.errors})</span>
                    </button>
                  )}
                  <button
                    onClick={() => setHistory(history.filter((h) => h.id !== job.id))}
                    className="p-1.5 rounded-lg border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
