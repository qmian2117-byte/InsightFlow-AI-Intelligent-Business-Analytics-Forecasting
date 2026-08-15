"use client";

import React, { useState } from "react";
import { 
  FileText, 
  Download, 
  CheckCircle2, 
  Calendar, 
  Sparkles, 
  FileSpreadsheet, 
  FileType, 
  Printer,
  Share2
} from "lucide-react";

export default function ReportsPage() {
  const [reportType, setReportType] = useState<'monthly' | 'weekly' | 'quarterly' | 'annual'>('monthly');
  const [exportingFormat, setExportingFormat] = useState<string | null>(null);

  const handleDownload = (format: string) => {
    setExportingFormat(format);
    setTimeout(() => {
      setExportingFormat(null);
      alert(`Report successfully exported as ${format.toUpperCase()}!`);
    }, 1000);
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Smart Reports Generator & Exports
            </h1>
          </div>
          <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
            Generate executive summaries, profit breakdowns, and AI predictions ready for board presentation.
          </p>
        </div>

        {/* Report Period Selector */}
        <div className="flex items-center p-1 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs shadow-subtle">
          {(['weekly', 'monthly', 'quarterly', 'annual'] as const).map((period) => (
            <button
              key={period}
              onClick={() => setReportType(period)}
              className={`px-3 py-1.5 rounded-lg capitalize font-medium transition-all ${
                reportType === period ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-600 dark:text-slate-400'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Export Format Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="p-6 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle flex flex-col justify-between space-y-4">
          <div>
            <div className="p-3 w-fit rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 mb-3">
              <FileType className="h-6 w-6" />
            </div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">Executive PDF Report</h3>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
              Formatted PDF with executive summary, Recharts visual graphs, and AI recommendations.
            </p>
          </div>

          <button
            onClick={() => handleDownload('PDF')}
            disabled={exportingFormat === 'PDF'}
            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <Download className="h-4 w-4" />
            <span>{exportingFormat === 'PDF' ? 'Generating PDF...' : 'Export Executive PDF'}</span>
          </button>
        </div>

        <div className="p-6 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle flex flex-col justify-between space-y-4">
          <div>
            <div className="p-3 w-fit rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 mb-3">
              <FileSpreadsheet className="h-6 w-6" />
            </div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">Excel Spreadsheet (.xlsx)</h3>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
              Multi-tab Excel workbook with raw financial ledgers, customer LTV tables, and product margins.
            </p>
          </div>

          <button
            onClick={() => handleDownload('Excel')}
            disabled={exportingFormat === 'Excel'}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <Download className="h-4 w-4" />
            <span>{exportingFormat === 'Excel' ? 'Building Workbook...' : 'Export Excel (.xlsx)'}</span>
          </button>
        </div>

        <div className="p-6 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle flex flex-col justify-between space-y-4">
          <div>
            <div className="p-3 w-fit rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 mb-3">
              <FileText className="h-6 w-6" />
            </div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">Raw CSV Dataset (.csv)</h3>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
              Sanitized CSV file ready for database importing or external data warehouse ingestion.
            </p>
          </div>

          <button
            onClick={() => handleDownload('CSV')}
            disabled={exportingFormat === 'CSV'}
            className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <Download className="h-4 w-4" />
            <span>{exportingFormat === 'CSV' ? 'Exporting CSV...' : 'Export CSV Dataset'}</span>
          </button>
        </div>

      </div>

      {/* Generated Report Preview Card */}
      <div className="p-6 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-4">
          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">Report Preview: {reportType.toUpperCase()} BI SUMMARY</h3>
            <span className="text-xs text-gray-400">Period: July 01 - August 02, 2026</span>
          </div>

          <button onClick={() => window.print()} className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-slate-300 hover:text-gray-900">
            <Printer className="h-4 w-4" />
            <span>Print Report</span>
          </button>
        </div>

        <div className="space-y-3 text-xs text-gray-700 dark:text-slate-300 leading-relaxed font-mono">
          <p>• Gross Revenue Total: $142,850.00 (YoY Growth: +14.8%)</p>
          <p>• Net Profit Total: $51,200.00 (Net Margin: 28.4%)</p>
          <p>• Total Transactions Processed: 3,890 orders across 1,420 accounts</p>
          <p>• AI Executive Status: Satisfactory retention score (94.2%). SKU-402 inventory action pending.</p>
        </div>
      </div>

    </div>
  );
}
