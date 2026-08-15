"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Building2,
  Database,
  UploadCloud,
  CheckCircle,
  BarChart3,
  Globe,
  Zap,
} from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const { user, updateProfileDetails } = useAuth();

  const [step, setStep] = useState(1);
  const [companyName, setCompanyName] = useState(user?.organization || "");
  const [businessType, setBusinessType] = useState("E-Commerce & Retail");
  const [companySize, setCompanySize] = useState("10-50 employees");
  const [currency, setCurrency] = useState("USD ($)");
  const [selectedSource, setSelectedSource] = useState("CSV / Excel Upload");
  const [isGenerating, setIsGenerating] = useState(false);

  const totalSteps = 6;
  const progressPct = Math.round((step / totalSteps) * 100);

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      finishOnboarding();
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const finishOnboarding = async () => {
    setIsGenerating(true);
    await updateProfileDetails({
      organization: companyName || "My Business Workspace",
      currency: currency.slice(0, 3),
    });
    setTimeout(() => {
      setIsGenerating(false);
      router.push("/dashboard?onboarding=completed");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between selection:bg-blue-500/30 p-6">
      {/* Top Bar */}
      <div className="max-w-4xl w-full mx-auto flex items-center justify-between py-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-md">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="font-extrabold text-lg tracking-tight">
            Insight<span className="text-blue-500">Flow</span>
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <span className="text-slate-400 font-medium">Step {step} of {totalSteps}</span>
          <button
            onClick={() => router.push("/dashboard")}
            className="text-slate-400 hover:text-white font-medium hover:underline transition-colors"
          >
            Skip for now
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="max-w-4xl w-full mx-auto mt-4">
        <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
          <div
            className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Main Content Card */}
      <div className="max-w-2xl w-full mx-auto my-8 p-8 rounded-3xl border border-slate-800 bg-slate-900/90 shadow-2xl backdrop-blur-xl">
        {step === 1 && (
          <div className="space-y-6 text-center">
            <div className="h-16 w-16 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex items-center justify-center mx-auto text-blue-400">
              <Zap className="h-8 w-8" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Welcome to InsightFlow AI</h2>
              <p className="text-sm text-slate-400 leading-relaxed max-w-md mx-auto">
                Let&apos;s customize your executive analytics environment. We&apos;ll configure your workspace and set up your initial data insights in under 2 minutes.
              </p>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Building2 className="h-5 w-5 text-blue-400" />
                <span>Organization & Business Name</span>
              </h2>
              <p className="text-xs text-slate-400">What is the official name of your company or business unit?</p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1.5">Company Name</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Acme Retail Solutions"
                  className="w-full px-4 py-3 rounded-xl border border-slate-800 bg-slate-950 text-white outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Globe className="h-5 w-5 text-blue-400" />
                <span>Industry & Company Size</span>
              </h2>
              <p className="text-xs text-slate-400">This tailors our AI forecasting parameters to your industry benchmark.</p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1.5">Primary Industry / Business Type</label>
                <select
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-800 bg-slate-950 text-white outline-none focus:border-blue-500"
                >
                  <option>E-Commerce & Retail</option>
                  <option>B2B SaaS / Software</option>
                  <option>Healthcare & Life Sciences</option>
                  <option>Finance & Banking</option>
                  <option>Manufacturing & Logistics</option>
                  <option>Professional Services</option>
                </select>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1.5">Team / Company Size</label>
                <div className="grid grid-cols-2 gap-3">
                  {["1-10 employees", "10-50 employees", "50-250 employees", "250+ enterprise"].map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setCompanySize(sz)}
                      className={`p-3 rounded-xl border text-left text-xs transition-all ${
                        companySize === sz
                          ? "border-blue-500 bg-blue-950/40 text-white font-bold"
                          : "border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-400" />
                <span>Financial Currency & Format</span>
              </h2>
              <p className="text-xs text-slate-400">Select the primary currency for revenue reporting and charts.</p>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              {[
                { code: "USD ($)", name: "United States Dollar" },
                { code: "EUR (€)", name: "Euro Zone" },
                { code: "GBP (£)", name: "British Pound" },
                { code: "CAD ($)", name: "Canadian Dollar" },
                { code: "AUD ($)", name: "Australian Dollar" },
                { code: "JPY (¥)", name: "Japanese Yen" },
              ].map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCurrency(c.code)}
                  className={`p-3 rounded-xl border text-left text-xs transition-all ${
                    currency === c.code
                      ? "border-blue-500 bg-blue-950/40 text-white font-bold"
                      : "border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"
                  }`}
                >
                  <div className="font-bold text-sm text-white">{c.code}</div>
                  <div className="text-[10px] text-slate-500">{c.name}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Database className="h-5 w-5 text-blue-400" />
                <span>Select Data Integration</span>
              </h2>
              <p className="text-xs text-slate-400">How will you bring business records into InsightFlow AI?</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              {[
                { name: "CSV / Excel Upload", desc: "Instant drag & drop spreadsheet import" },
                { name: "Shopify Store", desc: "Direct e-commerce sales integration" },
                { name: "Google Sheets", desc: "Real-time sync with online sheets" },
                { name: "PostgreSQL Database", desc: "Direct SQL query connection" },
              ].map((src) => (
                <button
                  key={src.name}
                  type="button"
                  onClick={() => setSelectedSource(src.name)}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    selectedSource === src.name
                      ? "border-blue-500 bg-blue-950/40 text-white font-bold"
                      : "border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"
                  }`}
                >
                  <div className="font-bold text-xs text-white">{src.name}</div>
                  <div className="text-[11px] text-slate-400 mt-1">{src.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-6 text-center">
            <div className="h-16 w-16 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle className="h-8 w-8" />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-bold">Workspace Ready for Launch</h2>
              <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                We have generated demo dataset metrics for <strong className="text-white">{companyName}</strong>. Your dashboard and AI Insights Engine are fully configured.
              </p>
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-800 mt-6">
          {step > 1 ? (
            <button
              onClick={handleBack}
              disabled={isGenerating}
              className="py-2.5 px-4 rounded-xl border border-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-800 flex items-center gap-2 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={handleNext}
            disabled={isGenerating}
            className="py-2.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2"
          >
            <span>{isGenerating ? "Preparing Workspace..." : step === totalSteps ? "Launch Workspace" : "Continue"}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Footer info */}
      <div className="text-center text-xs text-slate-500">
        Enterprise Security & Row Level Isolation Powered by Supabase RLS & AES-256 Encryption
      </div>
    </div>
  );
}
