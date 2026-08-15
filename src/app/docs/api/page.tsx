"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Key, Code2, Terminal, Copy, Check, ShieldCheck, Zap, Server } from "lucide-react";

export default function ApiDocsPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copySnippet = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const curlExample = `curl -X POST https://api.insightflow.ai/v1/analyze \\
  -H "Authorization: Bearer if_live_pk_994827104817" \\
  -H "Content-Type: application/json" \\
  -d '{
    "dateRange": "Q3-2026",
    "metrics": ["gross_revenue", "net_profit", "customer_ltv"],
    "granularity": "monthly"
  }'`;

  const jsonResponse = `{
  "status": "success",
  "workspace": "Acme Corp (Production)",
  "period": "Q3-2026",
  "metrics": {
    "gross_revenue": 1248500.00,
    "net_profit": 342100.00,
    "margin_pct": 27.4,
    "active_customers": 1420
  },
  "ai_anomalies_detected": 0
}`;

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-4">
      {/* Top Banner */}
      <div>
        <div className="flex items-center gap-2">
          <Code2 className="h-6 w-6 text-blue-400" />
          <h1 className="text-2xl font-bold tracking-tight text-white">InsightFlow REST API v1 Documentation</h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Programmatically query datasets, generate real-time AI Insights, and retrieve executive KPI metrics via secure HTTP endpoints.
        </p>
      </div>

      {/* Authentication Section */}
      <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900 space-y-4">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <Key className="h-4 w-4 text-amber-400" />
          <span>API Key Authentication</span>
        </h2>
        <p className="text-xs text-slate-400 leading-relaxed">
          All HTTP requests must include a valid bearer token in the <code className="text-blue-400 bg-slate-950 px-1.5 py-0.5 rounded">Authorization</code> header. Generate your API key under <strong>Settings → API Keys</strong>.
        </p>
        <div className="p-3 rounded-xl border border-slate-800 bg-slate-950 font-mono text-xs text-slate-300">
          Authorization: Bearer if_live_pk_YOUR_API_KEY
        </div>
      </div>

      {/* Endpoint List */}
      <div className="space-y-6">
        <h2 className="text-sm font-bold text-white">Core Endpoints</h2>

        {/* POST /v1/analyze */}
        <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900 space-y-4">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded bg-blue-950 border border-blue-500/30 text-blue-400 font-mono font-bold text-xs">
              POST
            </span>
            <code className="text-xs font-bold text-white">/v1/analyze</code>
            <span className="text-xs text-slate-500 font-mono">Rate Limit: 1,000 req/min</span>
          </div>
          <p className="text-xs text-slate-400">
            Executes AI statistical analysis over workspace transactions and returns verified KPI metrics.
          </p>

          {/* cURL snippet */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Example Request (cURL)</span>
              <button
                onClick={() => copySnippet("curl", curlExample)}
                className="hover:text-white flex items-center gap-1"
              >
                {copiedId === "curl" ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedId === "curl" ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-blue-300 font-mono overflow-x-auto">
              {curlExample}
            </pre>
          </div>

          {/* Response JSON */}
          <div className="space-y-1">
            <div className="text-[11px] text-slate-400">Example Response (200 OK)</div>
            <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-emerald-400 font-mono overflow-x-auto">
              {jsonResponse}
            </pre>
          </div>
        </div>

        {/* GET /v1/health */}
        <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900 space-y-3">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded bg-emerald-950 border border-emerald-500/30 text-emerald-400 font-mono font-bold text-xs">
              GET
            </span>
            <code className="text-xs font-bold text-white">/v1/health</code>
          </div>
          <p className="text-xs text-slate-400">Returns backend API status and connected AI model metadata.</p>
        </div>
      </div>
    </div>
  );
}
