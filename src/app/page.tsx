"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { 
  Sparkles, 
  ArrowRight, 
  Check, 
  TrendingUp, 
  Database, 
  Brain, 
  BarChart2, 
  ShieldCheck, 
  Zap, 
  ChevronDown, 
  ChevronRight,
  Play,
  Layers,
  FileSpreadsheet,
  Globe,
  Star,
  Users,
  CheckCircle2,
  Lock,
  Menu,
  X
} from "lucide-react";

export default function LandingPage() {
  const { user, isAuthenticated, logout } = useAuth();
  const [annualBilling, setAnnualBilling] = useState(true);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'insights' | 'chat'>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const faqs = [
    {
      q: "How does InsightFlow AI connect with our existing databases and spreadsheets?",
      a: "InsightFlow supports direct drag-and-drop ingestion of custom CSV and Excel files, live connections to Supabase, PostgreSQL, MySQL, and automated API webhooks. Our PapaParse & AI cleaning engine automatically sanitizes formats before importing."
    },
    {
      q: "Is our business data kept private and secure?",
      a: "Yes. Enterprise security is built into our core with Row-Level Security (RLS), end-to-end encryption, and isolated client workspaces. We do not use your private financial data to train external models."
    },
    {
      q: "Can non-technical team members use the natural language AI assistant?",
      a: "Absolutely. Any team member can type natural questions like 'Why did sales drop last week?' or 'Show me top customer churn risks' and receive instant visual charts, tables, and executive summaries."
    },
    {
      q: "What forecasting algorithms power the predictive engine?",
      a: "We combine statistical time-series models (Prophet & ARIMA) with machine learning gradient boosting to generate daily, weekly, and monthly sales predictions with 95% confidence intervals."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      
      {/* Top Floating Announcement & Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-500 text-white shadow-lg shadow-blue-500/30">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-white font-sans">
              Insight<span className="text-blue-500">Flow</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-300">
            <a href="#features" className="hover:text-blue-400 transition-colors">Features</a>
            <a href="#preview" className="hover:text-blue-400 transition-colors">Interactive Demo</a>
            <a href="#pricing" className="hover:text-blue-400 transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-blue-400 transition-colors">FAQ</a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {isAuthenticated && user ? (
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-xs font-semibold text-slate-300 hidden lg:inline">
                  Signed in as <strong className="text-white">{user.name}</strong>
                </span>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all shadow-lg shadow-blue-600/30 hover:scale-105"
                >
                  <span className="hidden sm:inline">Go to Dashboard</span>
                  <span className="sm:hidden">Dashboard</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  onClick={logout}
                  className="text-xs text-rose-400 hover:underline font-semibold hidden sm:inline"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 sm:gap-3">
                <Link
                  href="/auth/login"
                  className="text-xs font-semibold text-slate-300 hover:text-white px-2.5 sm:px-3 py-2 transition-colors hidden xs:inline"
                >
                  Sign In
                </Link>
                <Link
                  href="/auth/signup"
                  className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all shadow-lg shadow-blue-600/30 hover:scale-105"
                >
                  <span>Start Free</span>
                  <ArrowRight className="h-3.5 w-3.5 hidden xs:inline" />
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl border border-slate-800 text-slate-300 hover:bg-slate-900 transition-colors ml-1"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Slide-Down Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-950/95 backdrop-blur-2xl px-4 py-4 space-y-3 animate-in slide-in-from-top-2 duration-150">
            <div className="flex flex-col space-y-2 text-sm font-semibold text-slate-300">
              <a 
                href="#features" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-900 hover:text-blue-400 transition-colors"
              >
                Features
              </a>
              <a 
                href="#preview" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-900 hover:text-blue-400 transition-colors"
              >
                Interactive Demo
              </a>
              <a 
                href="#pricing" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-900 hover:text-blue-400 transition-colors"
              >
                Pricing Plans
              </a>
              <a 
                href="#faq" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-900 hover:text-blue-400 transition-colors"
              >
                Frequently Asked Questions
              </a>
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex flex-col gap-2">
              {isAuthenticated ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-center text-xs shadow-md"
                  >
                    Open Executive Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      logout();
                    }}
                    className="w-full py-2 rounded-xl text-rose-400 text-xs font-semibold text-center hover:bg-rose-950/20"
                  >
                    Log Out Session
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Link
                    href="/auth/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2.5 rounded-xl border border-slate-800 hover:bg-slate-900 text-center text-xs font-semibold text-slate-300"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/auth/signup"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-center text-xs font-bold text-white shadow-md"
                  >
                    Start Free Trial
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-20 pb-28 overflow-hidden">
        {/* Glow Background Gradient Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-blue-600/20 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-[500px] h-[300px] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          {/* Animated Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-950/60 text-blue-400 text-xs font-semibold mb-8 backdrop-blur-md shadow-lg shadow-blue-950/50">
            <Zap className="h-4 w-4 text-amber-400 animate-bounce" />
            <span>InsightFlow 2.0 • Autonomous AI Business Intelligence Assistant</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black tracking-tight text-white max-w-5xl mx-auto leading-[1.1]">
            Transform Enterprise Data into <br />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400 bg-clip-text text-transparent">
              Automated Revenue Growth
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
            The next-generation BI assistant built for SMB leadership. Ingest CSVs, SQL databases, and spreadsheets in seconds to receive automated revenue predictions, churn alerts, and natural language analytics.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-sm transition-all shadow-2xl shadow-blue-600/40 hover:scale-105"
            >
              <span>Launch Platform Demo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#preview"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl border border-slate-800 bg-slate-900/80 hover:bg-slate-800 text-slate-200 font-bold text-sm transition-all backdrop-blur-md"
            >
              <Play className="h-4 w-4 fill-slate-200" />
              <span>Explore Interactive Demo</span>
            </a>
          </div>

          {/* Trust Metrics */}
          <div className="mt-16 pt-10 border-t border-slate-900 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto text-slate-400 text-xs">
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80">
              <p className="text-2xl font-black text-white">99.4%</p>
              <p className="text-[11px] font-semibold mt-1 text-slate-400">Forecast Accuracy</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80">
              <p className="text-2xl font-black text-white">&lt; 15 sec</p>
              <p className="text-[11px] font-semibold mt-1 text-slate-400">CSV to AI Insights</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80">
              <p className="text-2xl font-black text-white">1,420+</p>
              <p className="text-[11px] font-semibold mt-1 text-slate-400">Companies Powered</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80">
              <p className="text-2xl font-black text-white">SOC-2 Type II</p>
              <p className="text-[11px] font-semibold mt-1 text-slate-400">Enterprise Certified</p>
            </div>
          </div>

        </div>
      </section>

      {/* PRODUCT INTERACTIVE PREVIEW DEMO */}
      <section id="preview" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 shadow-2xl p-6 sm:p-10 backdrop-blur-2xl">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
            <div>
              <h2 className="text-xl font-bold text-white">Live Platform Interactive Frame</h2>
              <p className="text-xs text-slate-400 mt-1">Switch tabs below to test live dashboard widgets and natural language queries.</p>
            </div>

            <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 text-xs">
              {(['dashboard', 'insights', 'chat'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl capitalize font-semibold transition-all ${
                    activeTab === tab
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {tab === 'dashboard' ? 'Executive Dashboard' : tab === 'insights' ? 'AI Executive Insights' : 'AI Chat Assistant'}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Teaser Content */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 sm:p-8">
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
                    <span className="text-xs font-semibold text-slate-400">Monthly Recurring Revenue</span>
                    <p className="text-3xl font-extrabold text-white mt-1">$142,850</p>
                    <span className="text-xs text-emerald-400 font-bold">+14.8% vs last month</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
                    <span className="text-xs font-semibold text-slate-400">Net Profit Margin</span>
                    <p className="text-3xl font-extrabold text-white mt-1">28.4%</p>
                    <span className="text-xs text-emerald-400 font-bold">+3.2% optimization</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
                    <span className="text-xs font-semibold text-slate-400">Predicted Q4 Expansion</span>
                    <p className="text-3xl font-extrabold text-white mt-1">$185,000</p>
                    <span className="text-xs text-blue-400 font-bold">95% Confidence Bounds</span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0">
                      <TrendingUp className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm">AI Seasonality Detected</p>
                      <p className="text-slate-400 mt-0.5">Q4 Enterprise upgrades expected to increase order volume by 22%.</p>
                    </div>
                  </div>
                  <Link href="/dashboard" className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500 transition-colors shadow-md shrink-0">
                    Open Dashboard
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'insights' && (
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400 uppercase">Growth Opportunity</span>
                    <span className="text-xs text-slate-400 font-mono">Impact Score: 92/100</span>
                  </div>
                  <h4 className="font-bold text-white text-base">Enterprise Tier Expansion Surge</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">Mid-Market upgrade rate increased by 24.2% after introducing team workspace features.</p>
                </div>
              </div>
            )}

            {activeTab === 'chat' && (
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 text-xs">
                  <div className="flex justify-end">
                    <span className="px-4 py-2 rounded-2xl bg-blue-600 text-white font-medium">Why did sales drop in product category B?</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300 leading-relaxed">
                    <p className="font-bold text-blue-400 mb-1 text-xs">AI Assistant Analysis:</p>
                    Category B suffered a 12% revenue drop due to SKU-402 inventory stockout between Aug 10 - Aug 16. Triggering supplier reorder resolves future fulfillment delays.
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* FEATURES GRID */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Engineered for Executive Clarity</h2>
          <p className="text-sm text-slate-400 mt-2 max-w-xl mx-auto">
            Everything your leadership team needs to make data-driven decisions without expensive data engineering pipelines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="p-8 rounded-3xl border border-slate-800 bg-slate-900/60 hover:border-slate-700 transition-all">
            <div className="h-12 w-12 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center mb-6">
              <FileSpreadsheet className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Smart CSV / DB Import & Cleaning</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Upload raw spreadsheets or connect live SQL databases. Our PapaParse engine detects missing dates, wrong currency symbols, and outlier values before ingestion.
            </p>
          </div>

          <div className="p-8 rounded-3xl border border-slate-800 bg-slate-900/60 hover:border-slate-700 transition-all">
            <div className="h-12 w-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center mb-6">
              <Brain className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Natural Language AI Assistant</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Query your data in plain English. Get instant interactive Recharts, structured data tables, and executable strategic action recommendations.
            </p>
          </div>

          <div className="p-8 rounded-3xl border border-slate-800 bg-slate-900/60 hover:border-slate-700 transition-all">
            <div className="h-12 w-12 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center mb-6">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Sales & Inventory Forecasting</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Predict daily, weekly, and monthly sales trends with 95% confidence intervals. Get automated low stock and overstock warnings.
            </p>
          </div>

        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Transparent Enterprise Pricing</h2>
          <p className="text-sm text-slate-400 mt-2">Scale as your business intelligence needs grow.</p>

          <div className="mt-6 inline-flex items-center gap-3 p-1.5 rounded-2xl border border-slate-800 bg-slate-900 text-xs">
            <button
              onClick={() => setAnnualBilling(false)}
              className={`px-5 py-2 rounded-xl transition-all ${!annualBilling ? 'bg-blue-600 text-white font-bold' : 'text-slate-400'}`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnualBilling(true)}
              className={`px-5 py-2 rounded-xl transition-all flex items-center gap-1.5 ${annualBilling ? 'bg-blue-600 text-white font-bold' : 'text-slate-400'}`}
            >
              <span>Annual Billing</span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-extrabold">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="p-8 rounded-3xl border border-slate-800 bg-slate-900/50 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">Starter</h3>
              <p className="text-xs text-slate-400 mt-1">For early-stage startups and small stores.</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-black text-white">${annualBilling ? '49' : '59'}</span>
                <span className="text-xs text-slate-400">/ month</span>
              </div>

              <ul className="mt-8 space-y-3.5 text-xs text-slate-300">
                <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-blue-400" /> Up to 100,000 dataset rows</li>
                <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-blue-400" /> Executive BI Dashboard & KPIs</li>
                <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-blue-400" /> CSV & Excel Data Importer</li>
                <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-blue-400" /> 50 AI Assistant Queries / mo</li>
              </ul>
            </div>

            <Link href="/dashboard" className="mt-8 w-full py-3.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs text-center transition-colors">
              Get Started
            </Link>
          </div>

          <div className="p-8 rounded-3xl border-2 border-blue-500 bg-slate-900 shadow-2xl shadow-blue-500/10 flex flex-col justify-between relative">
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-blue-600 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-md">
              Most Popular
            </span>
            <div>
              <h3 className="text-lg font-bold text-white">Pro BI Assistant</h3>
              <p className="text-xs text-slate-400 mt-1">For fast-growing companies and teams.</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-black text-white">${annualBilling ? '149' : '179'}</span>
                <span className="text-xs text-slate-400">/ month</span>
              </div>

              <ul className="mt-8 space-y-3.5 text-xs text-slate-300">
                <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-blue-400" /> Unlimited dataset rows</li>
                <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-blue-400" /> Full Predictive Sales Forecasts</li>
                <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-blue-400" /> AI Data Sanitization Engine</li>
                <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-blue-400" /> Unlimited AI BI Chat Queries</li>
                <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-blue-400" /> Customer LTV & Churn Analysis</li>
              </ul>
            </div>

            <Link href="/dashboard" className="mt-8 w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs text-center transition-colors shadow-lg shadow-blue-600/30">
              Start Free Trial
            </Link>
          </div>

          <div className="p-8 rounded-3xl border border-slate-800 bg-slate-900/50 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">Enterprise</h3>
              <p className="text-xs text-slate-400 mt-1">Dedicated security, custom models, SLA.</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-black text-white">${annualBilling ? '399' : '449'}</span>
                <span className="text-xs text-slate-400">/ month</span>
              </div>

              <ul className="mt-8 space-y-3.5 text-xs text-slate-300">
                <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-blue-400" /> Multi-tenant Workspaces</li>
                <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-blue-400" /> Direct Supabase & Postgres sync</li>
                <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-blue-400" /> Dedicated Account Manager</li>
                <li className="flex items-center gap-2.5"><Check className="h-4 w-4 text-blue-400" /> Custom AI Model Fine-tuning</li>
              </ul>
            </div>

            <Link href="/settings" className="mt-8 w-full py-3.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs text-center transition-colors">
              Contact Sales
            </Link>
          </div>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        <h2 className="text-3xl font-extrabold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden">
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left text-xs sm:text-sm font-semibold text-white hover:text-blue-400 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {activeFaq === idx && (
                <div className="p-5 pt-0 text-xs text-slate-400 border-t border-slate-800/60 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-900 bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-500" />
            <span className="font-bold text-slate-200">InsightFlow AI Business Intelligence Platform</span>
          </div>
          <p>© 2026 InsightFlow Inc. All rights reserved. Enterprise-grade AI Analytics.</p>
        </div>
      </footer>

    </div>
  );
}
