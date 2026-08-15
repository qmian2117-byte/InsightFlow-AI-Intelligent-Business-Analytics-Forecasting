"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HelpCircle, Search, FileText, Send, CheckCircle2, MessageSquare, ExternalLink, ShieldCheck } from "lucide-react";

export default function HelpPage() {
  const [ticketSubmitted, setTicketSubmitted] = useState(false);
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("General");
  const [message, setMessage] = useState("");

  const faqs = [
    {
      q: "How does tenant data isolation work in InsightFlow AI?",
      a: "Every workspace is isolated at the database layer using Supabase PostgreSQL Row Level Security (RLS). Users can only access transaction ledgers belonging to their active organization.",
    },
    {
      q: "Can I connect live Shopify and Google Sheets data?",
      a: "Yes! Navigate to the Integrations Center to configure live OAuth or webhook sync schedules for Shopify, Google Sheets, PostgreSQL, and custom REST APIs.",
    },
    {
      q: "What file formats are supported for CSV/Excel data import?",
      a: "InsightFlow supports UTF-8 encoded .csv and .xlsx files up to 100MB with automatic header detection, currency parsing, and data quality scoring.",
    },
    {
      q: "How do AI credits work?",
      a: "AI Chat queries and predictive sales forecasts consume credits based on your active subscription tier. Free tier includes 25 credits/mo, while Business and Enterprise tiers provide up to unlimited queries.",
    },
  ];

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;

    setTicketSubmitted(true);
    setSubject("");
    setMessage("");
    setTimeout(() => setTicketSubmitted(false), 4000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-4 text-white">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <HelpCircle className="h-6 w-6 text-blue-400" />
          <h1 className="text-2xl font-bold tracking-tight">Help & Executive Support Center</h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Access documentation, system status, frequent answers, or submit a priority support ticket.
        </p>
      </div>

      {/* Quick Links Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/docs/api"
          className="p-5 rounded-2xl border border-slate-800 bg-slate-900 hover:border-blue-500/50 transition-all flex items-center gap-3"
        >
          <FileText className="h-6 w-6 text-blue-400" />
          <div>
            <h3 className="text-sm font-bold">API Documentation</h3>
            <p className="text-[11px] text-slate-400">Developer guides & REST endpoints</p>
          </div>
        </Link>

        <Link
          href="/status"
          className="p-5 rounded-2xl border border-slate-800 bg-slate-900 hover:border-emerald-500/50 transition-all flex items-center gap-3"
        >
          <ShieldCheck className="h-6 w-6 text-emerald-400" />
          <div>
            <h3 className="text-sm font-bold">System Status</h3>
            <p className="text-[11px] text-slate-400">Live uptime & service health</p>
          </div>
        </Link>

        <Link
          href="/settings"
          className="p-5 rounded-2xl border border-slate-800 bg-slate-900 hover:border-purple-500/50 transition-all flex items-center gap-3"
        >
          <MessageSquare className="h-6 w-6 text-purple-400" />
          <div>
            <h3 className="text-sm font-bold">Security Center</h3>
            <p className="text-[11px] text-slate-400">2FA & multi-session controls</p>
          </div>
        </Link>
      </div>

      {/* FAQ Section */}
      <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900 space-y-4">
        <h2 className="text-sm font-bold">Frequently Asked Questions</h2>
        <div className="space-y-4 text-xs">
          {faqs.map((f, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-slate-800 bg-slate-950 space-y-1.5">
              <h3 className="font-bold text-slate-200">{f.q}</h3>
              <p className="text-slate-400 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Priority Support Ticket Form */}
      <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900 space-y-4">
        <h2 className="text-sm font-bold flex items-center gap-2">
          <Send className="h-4 w-4 text-blue-400" />
          <span>Submit Priority Support Ticket</span>
        </h2>

        {ticketSubmitted && (
          <div className="p-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            <span>Support ticket submitted successfully! Our team will respond within 2 hours.</span>
          </div>
        )}

        <form onSubmit={handleSubmitTicket} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Subject</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Data Sync Issue with Google Sheets"
                className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-white outline-none focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-white outline-none focus:border-blue-500"
              >
                <option>General Support</option>
                <option>Billing & Stripe Invoices</option>
                <option>Data Pipeline & CSV Import</option>
                <option>AI Model & Forecasting</option>
                <option>Security & RLS</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-slate-300 font-semibold block mb-1">Detailed Description</label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe your issue or feature request..."
              className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-white outline-none focus:border-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 flex items-center gap-2"
          >
            <Send className="h-4 w-4" />
            <span>Send Support Ticket</span>
          </button>
        </form>
      </div>
    </div>
  );
}
