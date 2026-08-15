"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, Check, X } from "lucide-react";

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("insightflow_cookie_consent");
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("insightflow_cookie_consent", "accepted");
    setShowBanner(false);
  };

  const handleDecline = () => {
    localStorage.setItem("insightflow_cookie_consent", "declined");
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-4 right-4 max-w-sm w-full z-50 p-5 rounded-2xl border border-slate-800 bg-slate-900/95 text-white shadow-2xl backdrop-blur-xl space-y-3 text-xs animate-in fade-in duration-300">
      <div className="flex items-center gap-2">
        <Cookie className="h-5 w-5 text-amber-400 shrink-0" />
        <h3 className="font-bold text-sm">Cookie Preferences</h3>
      </div>
      <p className="text-slate-400 leading-relaxed text-[11px]">
        We use essential cookies to maintain secure authentication sessions and performance telemetry. Read our{" "}
        <Link href="/privacy" className="text-blue-400 underline">
          Privacy Policy
        </Link>
        .
      </p>

      <div className="flex items-center justify-end gap-2 pt-1">
        <button
          onClick={handleDecline}
          className="px-3 py-1.5 rounded-lg border border-slate-800 text-slate-400 hover:bg-slate-800 font-semibold"
        >
          Decline Non-Essential
        </button>
        <button
          onClick={handleAccept}
          className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-md flex items-center gap-1"
        >
          <Check className="h-3.5 w-3.5" />
          <span>Accept Cookies</span>
        </button>
      </div>
    </div>
  );
}
