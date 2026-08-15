"use client";

import React, { useState } from "react";
import { useData } from "@/context/DataContext";
import { CleaningIssue } from "@/types";
import { 
  UploadCloud, 
  FileSpreadsheet, 
  Database, 
  Wand2, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Sparkles, 
  RefreshCw, 
  Sliders, 
  Layers,
  FileCheck,
  Download,
  Trash2
} from "lucide-react";
import Link from "next/link";

export default function ImportPage() {
  const { dataset, issues, processCsvFile, applyIssueFix, applyAllFixes, resetDataset } = useData();
  const [activeTab, setActiveTab] = useState<'upload' | 'clean' | 'map'>('upload');
  const [dragOver, setDragOver] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const [columnMapping, setColumnMapping] = useState({
    dateCol: "",
    revenueCol: "",
    customerCol: "",
    productCol: ""
  });

  const handleFileUpload = async (file: File) => {
    if (!file) return;
    setIsProcessing(true);
    try {
      await processCsvFile(file);
      setIsProcessing(false);
      setActiveTab('map');
    } catch (e) {
      setIsProcessing(false);
      alert("Failed to parse CSV file. Please make sure it's a valid CSV dataset.");
    }
  };

  const handleNativeFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileUpload(file);
  };

  const exportCleanedCsv = () => {
    if (!dataset) return;
    const csvContent = "data:text/csv;charset=utf-8," + dataset.data.map(e => Object.values(e).join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Cleaned_${dataset.fileName}`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const availableCols = dataset?.columns || ["transaction_date", "gross_revenue", "customer_id", "sku_code"];

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Data Import & AI Cleaning Engine
          </h1>
          <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
            Upload custom CSV/XLSX spreadsheets or connect live SQL databases. AI automatically sanitizes anomalies.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center p-1 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs shadow-subtle">
          <button
            onClick={() => setActiveTab('upload')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'upload' ? 'bg-blue-600 text-white shadow-sm font-semibold' : 'text-gray-600 dark:text-slate-400'
            }`}
          >
            <UploadCloud className="h-3.5 w-3.5" />
            <span>1. Upload CSV File</span>
          </button>

          <button
            onClick={() => setActiveTab('map')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'map' ? 'bg-blue-600 text-white shadow-sm font-semibold' : 'text-gray-600 dark:text-slate-400'
            }`}
          >
            <Sliders className="h-3.5 w-3.5" />
            <span>2. Column Mapping</span>
          </button>

          <button
            onClick={() => setActiveTab('clean')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'clean' ? 'bg-blue-600 text-white shadow-sm font-semibold' : 'text-gray-600 dark:text-slate-400'
            }`}
          >
            <Wand2 className="h-3.5 w-3.5 text-amber-400" />
            <span>3. AI Sanitization ({issues.filter(i => !i.applied).length})</span>
          </button>
        </div>
      </div>

      {/* Active Dataset Status Box */}
      {dataset && (
        <div className="p-4 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
            <div>
              <h3 className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                Uploaded: {dataset.fileName} ({dataset.rowCount} rows • {dataset.columns.length} columns)
              </h3>
              <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
                Uploaded at {dataset.uploadTime}. AI Sanitization found {issues.length} anomalies to review.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={exportCleanedCsv}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors flex items-center gap-1.5"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Cleaned CSV</span>
            </button>
            <button
              onClick={resetDataset}
              className="px-3 py-1.5 rounded-xl border border-emerald-200 text-emerald-800 dark:text-emerald-300 text-xs font-medium hover:bg-emerald-100"
            >
              Clear File
            </button>
          </div>
        </div>
      )}

      {/* TAB 1: UPLOAD & CONNECTORS */}
      {activeTab === 'upload' && (
        <div className="space-y-6">
          
          {/* Drag & Drop Card */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              const file = e.dataTransfer.files?.[0];
              if (file) handleFileUpload(file);
            }}
            className={`p-12 rounded-3xl border-2 border-dashed transition-all text-center flex flex-col items-center justify-center relative ${
              dragOver
                ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 scale-[1.01]'
                : 'border-gray-300 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-gray-400 dark:hover:border-slate-700'
            }`}
          >
            <div className="h-16 w-16 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4 shadow-sm">
              <UploadCloud className="h-8 w-8" />
            </div>

            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              Drag & drop your custom CSV or Excel file here
            </h3>
            <p className="text-xs text-gray-400 dark:text-slate-500 mt-1 max-w-sm">
              Instant PapaParse engine extracts headers, detects missing dates, wrong currency codes, and outliers automatically.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <label className="cursor-pointer px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-all shadow-md shadow-blue-500/20 flex items-center gap-2">
                {isProcessing ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Parsing CSV Data...</span>
                  </>
                ) : (
                  <>
                    <FileSpreadsheet className="h-4 w-4" />
                    <span>Browse CSV File</span>
                  </>
                )}
                <input type="file" accept=".csv, .xlsx, .json" onChange={handleNativeFileInput} className="hidden" />
              </label>
            </div>
          </div>

          {/* Preset Database Integrations Grid */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3">
              Direct Database & API Connectors
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { name: "Supabase / PostgreSQL", desc: "Live RLS Database Sync", icon: Database },
                { name: "Shopify Store", desc: "Realtime Orders & Customers", icon: FileCheck },
                { name: "WooCommerce", desc: "Product & Sales Feed", icon: Layers },
                { name: "Google Sheets", desc: "Automated Sheet Polling", icon: FileSpreadsheet },
              ].map((conn, idx) => {
                const Icon = conn.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500 dark:hover:border-blue-500 transition-all cursor-pointer group"
                  >
                    <div className="p-2 w-fit rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 group-hover:bg-blue-600 group-hover:text-white transition-colors mb-3">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="text-xs font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {conn.name}
                    </h4>
                    <p className="text-[10px] text-gray-400 dark:text-slate-500 mt-0.5">
                      {conn.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: COLUMN MAPPING */}
      {activeTab === 'map' && (
        <div className="p-6 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-6">
          <div>
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              Map Ingested CSV Columns ({dataset ? dataset.fileName : "Demo File"})
            </h3>
            <p className="text-xs text-gray-400 dark:text-slate-500 mt-1">
              Select which dataset columns match standard BI schema fields.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="p-4 rounded-xl border border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-800/40 space-y-2">
              <label className="text-xs font-semibold text-gray-700 dark:text-slate-300">Transaction Date Column</label>
              <select
                value={columnMapping.dateCol || availableCols[0]}
                onChange={(e) => setColumnMapping({ ...columnMapping, dateCol: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-white"
              >
                {availableCols.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="p-4 rounded-xl border border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-800/40 space-y-2">
              <label className="text-xs font-semibold text-gray-700 dark:text-slate-300">Gross Revenue / Price Column</label>
              <select
                value={columnMapping.revenueCol || availableCols[1] || availableCols[0]}
                onChange={(e) => setColumnMapping({ ...columnMapping, revenueCol: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-white"
              >
                {availableCols.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="p-4 rounded-xl border border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-800/40 space-y-2">
              <label className="text-xs font-semibold text-gray-700 dark:text-slate-300">Customer Identifier Column</label>
              <select
                value={columnMapping.customerCol || availableCols[2] || availableCols[0]}
                onChange={(e) => setColumnMapping({ ...columnMapping, customerCol: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-white"
              >
                {availableCols.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="p-4 rounded-xl border border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-800/40 space-y-2">
              <label className="text-xs font-semibold text-gray-700 dark:text-slate-300">Product SKU / Code Column</label>
              <select
                value={columnMapping.productCol || availableCols[3] || availableCols[0]}
                onChange={(e) => setColumnMapping({ ...columnMapping, productCol: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-white"
              >
                {availableCols.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

          </div>

          <div className="flex justify-end gap-3">
            <button
              onClick={() => setActiveTab('clean')}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center gap-2"
            >
              <span>Confirm Mapping & Run AI Sanitization</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: AI CLEANING & SANITIZATION */}
      {activeTab === 'clean' && (
        <div className="space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/20 text-amber-900 dark:text-amber-200">
            <div className="flex items-center gap-3">
              <Sparkles className="h-6 w-6 text-amber-600 shrink-0" />
              <div>
                <h3 className="text-sm font-bold">AI Sanitization Scan Complete</h3>
                <p className="text-xs text-amber-700 dark:text-amber-300 mt-0.5">
                  Detected {issues.length} anomalies across uploaded rows (Missing values, date overflows, currency symbols).
                </p>
              </div>
            </div>

            <button
              onClick={applyAllFixes}
              className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-colors shrink-0 shadow-sm"
            >
              Apply All {issues.length} AI Fixes
            </button>
          </div>

          {/* Issues List */}
          <div className="rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-subtle">
            <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500">
                Detected Anomalies & Proposed Fixes
              </h4>
              <span className="text-xs text-gray-500 dark:text-slate-400 font-mono">
                {issues.filter(i => i.applied).length} / {issues.length} Fixes Applied
              </span>
            </div>

            <div className="divide-y divide-gray-100 dark:divide-slate-800 text-xs">
              {issues.map((issue) => (
                <div key={issue.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                  
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        issue.severity === 'high' ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400' : 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400'
                      }`}>
                        Row {issue.rowNumber} • {issue.issueType}
                      </span>
                      <span className="text-gray-400 dark:text-slate-500 font-mono text-[11px]">Column: [{issue.column}]</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs">
                      <span className="text-rose-600 dark:text-rose-400 line-through bg-rose-50 dark:bg-rose-950/30 px-2 py-0.5 rounded">
                        Original: {issue.originalValue}
                      </span>
                      <ArrowRight className="h-3 w-3 text-gray-400" />
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 rounded">
                        Fixed: {issue.suggestedFix}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => applyIssueFix(issue.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 flex items-center gap-1.5 ${
                      issue.applied
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800"
                        : "bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                    }`}
                  >
                    {issue.applied ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Fix Applied</span>
                      </>
                    ) : (
                      <span>Apply AI Fix</span>
                    )}
                  </button>

                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Link
              href="/dashboard"
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-colors flex items-center gap-2"
            >
              <span>Sync Dataset to Dashboard & Analytics</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

        </div>
      )}

    </div>
  );
}
