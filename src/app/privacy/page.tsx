"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Lock } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="space-y-6 max-w-3xl mx-auto py-6 text-white text-xs leading-relaxed">
      <div className="border-b border-slate-800 pb-4">
        <h1 className="text-2xl font-bold">Privacy Policy</h1>
        <p className="text-slate-400 mt-1">Effective Date: August 10, 2026</p>
      </div>

      <div className="space-y-4 text-slate-300">
        <section className="space-y-2">
          <h2 className="text-sm font-bold text-white">1. Data Isolation & Tenant Privacy</h2>
          <p>
            InsightFlow AI processes enterprise dataset information strictly within dedicated tenant organizations. Multi-tenant Row Level Security (RLS) guarantees that organizational data cannot be accessed by unauthorized tenants.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-white">2. Collection of Information</h2>
          <p>
            We collect profile information (email, full name, organization title), uploaded CSV/Excel financial transaction ledgers, and API telemetry required to render business intelligence reports.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-white">3. AI Processing & Hallucination Bounds</h2>
          <p>
            Customer datasets uploaded to InsightFlow AI are used solely for localized analysis within your workspace. Customer business data is never used to train global public machine learning models.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-white">4. Your Rights & Data Export</h2>
          <p>
            Under GDPR and CCPA guidelines, workspace owners may request a complete export of their dataset archives or execute a permanent tenant purge at any time under Settings → Account.
          </p>
        </section>
      </div>
    </div>
  );
}
