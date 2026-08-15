"use client";

import React from "react";
import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="space-y-6 max-w-3xl mx-auto py-6 text-white text-xs leading-relaxed">
      <div className="border-b border-slate-800 pb-4">
        <h1 className="text-2xl font-bold">Terms of Service</h1>
        <p className="text-slate-400 mt-1">Effective Date: August 10, 2026</p>
      </div>

      <div className="space-y-4 text-slate-300">
        <section className="space-y-2">
          <h2 className="text-sm font-bold text-white">1. Acceptance of Terms</h2>
          <p>
            By creating an account or subscribing to InsightFlow AI SaaS platform, you agree to comply with these terms, usage quotas, and billing schedules.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-white">2. Subscription & Billing</h2>
          <p>
            Subscriptions auto-renew monthly via Stripe. Workspace administrators may cancel or modify plans at any time via the Billing portal.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-white">3. Service Level Agreement (SLA)</h2>
          <p>
            Enterprise plan customers receive a 99.9% uptime guarantee backed by priority email and ticket support.
          </p>
        </section>
      </div>
    </div>
  );
}
