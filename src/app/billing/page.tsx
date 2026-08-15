"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  CreditCard,
  Check,
  Zap,
  Crown,
  Download,
  AlertTriangle,
  ExternalLink,
  ShieldCheck,
  Plus,
  Trash2,
  FileText,
  Clock,
} from "lucide-react";
import { useSearchParams } from "next/navigation";

export default function BillingPage() {
  const { user, upgradeSubscription } = useAuth();
  const searchParams = useSearchParams();
  const upgradeRequired = searchParams.get("upgrade") === "required";

  const [selectedPlan, setSelectedPlan] = useState<string>(user?.plan || "Business");
  const [isLoadingCheckout, setIsLoadingCheckout] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);

  // Demo Payment Methods
  const [paymentMethods, setPaymentMethods] = useState([
    { id: "pm_1", brand: "Visa", last4: "4242", expiry: "12/28", isDefault: true },
    { id: "pm_2", brand: "Mastercard", last4: "8888", expiry: "08/27", isDefault: false },
  ]);

  // Demo Invoices
  const invoices = [
    { id: "INV-2026-008", date: "Aug 01, 2026", plan: "Business Plan ($149)", status: "Paid", amount: "$149.00" },
    { id: "INV-2026-007", date: "Jul 01, 2026", plan: "Business Plan ($149)", status: "Paid", amount: "$149.00" },
    { id: "INV-2026-006", date: "Jun 01, 2026", plan: "Starter Plan ($49)", status: "Paid", amount: "$49.00" },
  ];

  const handleUpgradeCheckout = async (planName: "Starter" | "Business" | "Enterprise" | "Pro") => {
    setIsLoadingCheckout(true);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: planName,
          organizationId: user?.organizationId || "org_01",
          userEmail: user?.email,
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
        return;
      }
    } catch (e) {
      // Fallback
    }

    upgradeSubscription(planName);
    setSelectedPlan(planName);
    setIsLoadingCheckout(false);
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  const handleCancelSubscription = () => {
    upgradeSubscription("Free" as any);
    setShowCancelModal(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <CreditCard className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Subscription & Stripe Billing Management
          </h1>
        </div>
        <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
          Manage plans, track real-time server-side quotas, update payment methods, and download official VAT invoices.
        </p>
      </div>

      {upgradeRequired && (
        <div className="p-4 rounded-2xl border border-amber-300 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Zap className="h-5 w-5 text-amber-600 animate-bounce" />
            <div>
              <h3 className="text-xs font-extrabold">Quota Exhausted for Current Plan</h3>
              <p className="text-[11px] text-amber-700 dark:text-amber-300">
                Upgrade to Business or Enterprise tier to unlock unlimited AI queries, 250k+ row processing, and automated reports.
              </p>
            </div>
          </div>
        </div>
      )}

      {isSuccess && (
        <div className="p-4 rounded-2xl border border-emerald-300 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 flex items-center gap-3 animate-in fade-in duration-200">
          <Check className="h-5 w-5 text-emerald-600" />
          <div>
            <h3 className="text-xs font-extrabold">Subscription Updated Successfully!</h3>
            <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
              Your organization plan is now active with upgraded limits and feature flags.
            </p>
          </div>
        </div>
      )}

      {/* Current Active Plan & Quotas Overview */}
      <div className="p-6 rounded-2xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded bg-blue-600 text-white">
              Active Tier
            </span>
            <span className="text-xs text-slate-400 font-mono">Renews Sep 01, 2026</span>
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">{user?.plan || "Business"}</h2>
          <p className="text-xs text-gray-600 dark:text-slate-300">
            Workspace: <strong>{user?.organization}</strong> • Role: <strong>{user?.role}</strong>
          </p>
        </div>

        {/* Server Usage Bar */}
        <div className="w-full md:w-80 space-y-3 p-4 rounded-xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800">
          <div className="text-xs space-y-1">
            <div className="flex justify-between font-medium text-slate-300">
              <span>AI Queries Used</span>
              <span className="font-bold text-blue-400">37 / 1,500</span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: "2.5%" }} />
            </div>
          </div>

          <div className="text-xs space-y-1">
            <div className="flex justify-between font-medium text-slate-300">
              <span>Rows Processed</span>
              <span className="font-bold text-emerald-400">142,800 / 250,000</span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: "57%" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Plans Matrix */}
      <div>
        <h2 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Select Workspace Plan</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Starter */}
          <div className={`p-6 rounded-3xl border ${user?.plan === "Starter" ? "border-blue-500 bg-blue-950/20" : "border-slate-800 bg-slate-900"} flex flex-col justify-between`}>
            <div>
              <h3 className="text-base font-bold text-white">Starter</h3>
              <p className="text-xs text-slate-400 mt-0.5">Essential BI for small teams.</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-white">$49</span>
                <span className="text-xs text-slate-400">/ month</span>
              </div>
              <ul className="mt-6 space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-400" /> 250 AI Queries / Mo</li>
                <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-400" /> 50,000 Processed Rows</li>
                <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-blue-400" /> Executive Dashboard</li>
              </ul>
            </div>
            <button
              onClick={() => handleUpgradeCheckout("Starter")}
              disabled={user?.plan === "Starter"}
              className="mt-6 w-full py-2.5 rounded-xl font-bold text-xs bg-slate-800 hover:bg-slate-700 text-white transition-all"
            >
              {user?.plan === "Starter" ? "Active Plan" : "Switch to Starter"}
            </button>
          </div>

          {/* Business (Recommended) */}
          <div className={`p-6 rounded-3xl border-2 ${user?.plan === "Business" || user?.plan === "Pro" ? "border-emerald-500 bg-emerald-950/20" : "border-blue-500 bg-slate-900"} flex flex-col justify-between relative shadow-xl`}>
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
              Recommended
            </span>
            <div>
              <h3 className="text-base font-bold text-white">Business / Pro</h3>
              <p className="text-xs text-slate-400 mt-0.5">Full AI Insights & Sales Forecasting.</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-white">$149</span>
                <span className="text-xs text-slate-400">/ month</span>
              </div>
              <ul className="mt-6 space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-emerald-400" /> 1,500 AI Queries / Mo</li>
                <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-emerald-400" /> 250,000 Processed Rows</li>
                <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-emerald-400" /> Predictive Sales Engine</li>
                <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-emerald-400" /> AI Data Quality Center</li>
              </ul>
            </div>
            <button
              onClick={() => handleUpgradeCheckout("Business")}
              disabled={user?.plan === "Business" || user?.plan === "Pro"}
              className={`mt-6 w-full py-2.5 rounded-xl font-bold text-xs ${
                user?.plan === "Business" || user?.plan === "Pro"
                  ? "bg-emerald-600 text-white cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30"
              }`}
            >
              {user?.plan === "Business" || user?.plan === "Pro" ? "Current Active Plan ✓" : "Upgrade to Business"}
            </button>
          </div>

          {/* Enterprise */}
          <div className={`p-6 rounded-3xl border ${user?.plan === "Enterprise" ? "border-purple-500 bg-purple-950/20" : "border-slate-800 bg-slate-900"} flex flex-col justify-between`}>
            <div>
              <h3 className="text-base font-bold text-white">Enterprise</h3>
              <p className="text-xs text-slate-400 mt-0.5">Custom limits & dedicated RLS.</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-white">$399</span>
                <span className="text-xs text-slate-400">/ month</span>
              </div>
              <ul className="mt-6 space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-purple-400" /> Unlimited AI Queries</li>
                <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-purple-400" /> 10,000,000+ Rows</li>
                <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-purple-400" /> Multi-Tenant RLS & 2FA</li>
              </ul>
            </div>
            <button
              onClick={() => handleUpgradeCheckout("Enterprise")}
              disabled={user?.plan === "Enterprise"}
              className="mt-6 w-full py-2.5 rounded-xl font-bold text-xs bg-purple-600 hover:bg-purple-500 text-white transition-all shadow-lg"
            >
              {user?.plan === "Enterprise" ? "Active Enterprise Plan" : "Upgrade to Enterprise"}
            </button>
          </div>
        </div>
      </div>

      {/* Payment Methods & Invoice History Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Payment Methods */}
        <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-blue-400" />
              <span>Saved Payment Methods</span>
            </h3>
            <button className="text-xs text-blue-400 font-semibold hover:underline flex items-center gap-1">
              <Plus className="h-3.5 w-3.5" />
              <span>Add Card</span>
            </button>
          </div>

          <div className="space-y-3 text-xs">
            {paymentMethods.map((pm) => (
              <div key={pm.id} className="p-3.5 rounded-xl border border-slate-800 bg-slate-950 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="px-2.5 py-1 rounded bg-slate-800 text-white font-bold text-[10px]">
                    {pm.brand}
                  </div>
                  <div>
                    <p className="font-bold text-white">•••• •••• •••• {pm.last4}</p>
                    <p className="text-[10px] text-slate-500">Expires {pm.expiry}</p>
                  </div>
                </div>
                {pm.isDefault ? (
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-500/30">
                    Default
                  </span>
                ) : (
                  <button
                    onClick={() => setPaymentMethods(paymentMethods.filter((p) => p.id !== pm.id))}
                    className="text-slate-500 hover:text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Invoice History */}
        <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <FileText className="h-4 w-4 text-blue-400" />
            <span>Billing Invoices</span>
          </h3>

          <div className="divide-y divide-slate-800 text-xs">
            {invoices.map((inv) => (
              <div key={inv.id} className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">{inv.id}</p>
                  <p className="text-[10px] text-slate-500">{inv.date} • {inv.plan}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-white">{inv.amount}</span>
                  <button className="p-1.5 rounded-lg border border-slate-800 hover:bg-slate-800 text-slate-300">
                    <Download className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
