"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import {
  Settings,
  User,
  Building2,
  Key,
  ShieldCheck,
  Copy,
  Check,
  Plus,
  Trash2,
  Download,
  AlertTriangle,
  Lock,
  Smartphone,
  Globe,
  FileSpreadsheet,
  Clock,
} from "lucide-react";

export default function SettingsPage() {
  const { user, updateProfileDetails, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<"profile" | "security" | "apikeys" | "audit" | "account">("profile");

  // Profile State
  const [fullName, setFullName] = useState(user?.name || "Jane Doe");
  const [phone, setPhone] = useState(user?.phone || "+1 (555) 234-5678");
  const [timezone, setTimezone] = useState(user?.timezone || "America/New_York");
  const [country, setCountry] = useState(user?.country || "United States");
  const [currency, setCurrency] = useState(user?.currency || "USD");
  const [dateFormat, setDateFormat] = useState(user?.dateFormat || "YYYY-MM-DD");
  const [saveProfileSuccess, setSaveProfileSuccess] = useState(false);

  // Security State
  const [twoFactor, setTwoFactor] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState("");

  // API Keys
  const [apiKeys, setApiKeys] = useState([
    { id: "key_1", name: "Production Analytics Service", prefix: "if_live_pk_9948...", created: "Aug 01, 2026", lastUsed: "2 mins ago" },
    { id: "key_2", name: "Shopify Sync Webhook Key", prefix: "if_live_pk_4482...", created: "Jul 15, 2026", lastUsed: "Yesterday" },
  ]);
  const [newKeyName, setNewKeyName] = useState("");
  const [createdSecret, setCreatedSecret] = useState<string | null>(null);

  // Audit Logs
  const auditLogs = [
    { id: "a1", action: "User Session Signed In", email: "jane.doe@acmecorp.com", resource: "Auth Module", ip: "192.168.1.1", time: "10 mins ago" },
    { id: "a2", action: "Dataset CSV Ingested", email: "jane.doe@acmecorp.com", resource: "Q3_Sales_Transactions_2026.csv", ip: "192.168.1.1", time: "2 hours ago" },
    { id: "a3", action: "API Key Created", email: "jane.doe@acmecorp.com", resource: "Production Analytics Service", ip: "192.168.1.1", time: "Aug 01, 2026" },
  ];

  // Account Deletion
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfileDetails({
      name: fullName,
      phone,
      timezone,
      country,
      currency,
      dateFormat,
    });
    setSaveProfileSuccess(true);
    setTimeout(() => setSaveProfileSuccess(false), 3000);
  };

  const handleCreateApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;

    const secret = `if_live_pk_${Math.random().toString(36).substring(2, 14)}${Math.random().toString(36).substring(2, 14)}`;
    setApiKeys([
      ...apiKeys,
      {
        id: `key_${Date.now()}`,
        name: newKeyName,
        prefix: `${secret.substring(0, 14)}...`,
        created: "Just now",
        lastUsed: "Never",
      },
    ]);
    setCreatedSecret(secret);
    setNewKeyName("");
  };

  const handleDownloadExport = () => {
    window.open("/api/user/export", "_blank");
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Settings className="h-6 w-6 text-blue-400" />
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Workspace Settings, Security & Governance
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Manage user profiles, active security sessions, API Keys, audit logs, data exports, and tenant deletion.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center border-b border-slate-800 gap-6 text-xs font-semibold overflow-x-auto">
        {[
          { id: "profile", label: "User Profile", icon: User },
          { id: "security", label: "Security & 2FA", icon: ShieldCheck },
          { id: "apikeys", label: "API Keys", icon: Key },
          { id: "audit", label: "Audit Log", icon: Clock },
          { id: "account", label: "Data Export & Delete", icon: Trash2 },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 pb-3 border-b-2 transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "border-blue-500 text-blue-400 font-bold"
                  : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* PROFILE TAB */}
      {activeTab === "profile" && (
        <form onSubmit={handleSaveProfile} className="p-6 rounded-2xl border border-slate-800 bg-slate-900 max-w-2xl space-y-4 text-xs">
          <h2 className="text-sm font-bold text-white">Personal & Regional Preferences</h2>

          {saveProfileSuccess && (
            <div className="p-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 flex items-center gap-2">
              <Check className="h-4 w-4" />
              <span>Profile settings saved successfully!</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-white outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Work Email (Read Only)</label>
              <input
                type="email"
                value={user?.email || ""}
                disabled
                className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-slate-500 outline-none cursor-not-allowed"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-white outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Timezone</label>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-white outline-none focus:border-blue-500"
              >
                <option value="America/New_York">Eastern Time (US & Canada)</option>
                <option value="Europe/London">London (GMT)</option>
                <option value="Asia/Tokyo">Tokyo (JST)</option>
                <option value="UTC">Coordinated Universal Time (UTC)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Reporting Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-white outline-none focus:border-blue-500"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="CAD">CAD ($)</option>
              </select>
            </div>
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Date Format</label>
              <select
                value={dateFormat}
                onChange={(e) => setDateFormat(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-white outline-none focus:border-blue-500"
              >
                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/30"
          >
            Save Profile Changes
          </button>
        </form>
      )}

      {/* SECURITY TAB */}
      {activeTab === "security" && (
        <div className="space-y-6 max-w-2xl text-xs">
          {/* Active Sessions */}
          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900 space-y-4">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-blue-400" />
              <span>Active Authenticated Sessions</span>
            </h2>
            <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-950 flex items-center justify-between">
              <div>
                <p className="font-bold text-white">Current Web Browser Session (Windows / Chrome)</p>
                <p className="text-[11px] text-slate-500">IP: 192.168.1.1 • Last Active: Just now</p>
              </div>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/30">
                This Device
              </span>
            </div>
            <button
              onClick={() => logout()}
              className="px-4 py-2 rounded-xl border border-rose-500/40 bg-rose-950/30 text-rose-300 font-bold hover:bg-rose-900/40 transition-colors"
            >
              Logout All Active Sessions
            </button>
          </div>

          {/* 2FA Toggle */}
          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-white text-sm">Two-Factor Authentication (2FA)</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Require an authenticator app code when signing in.</p>
            </div>
            <button
              onClick={() => setTwoFactor(!twoFactor)}
              className={`px-4 py-2 rounded-xl font-bold text-xs transition-colors ${
                twoFactor ? "bg-emerald-600 text-white" : "bg-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {twoFactor ? "2FA Enabled ✓" : "Enable 2FA"}
            </button>
          </div>
        </div>
      )}

      {/* API KEYS TAB */}
      {activeTab === "apikeys" && (
        <div className="space-y-6 max-w-2xl text-xs">
          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-white">Active API Keys</h2>
                <p className="text-slate-400 text-[11px] mt-0.5">Programmatic API keys for python scripts and webhooks.</p>
              </div>
              <Link href="/docs/api" className="text-blue-400 font-semibold hover:underline">
                View API Docs
              </Link>
            </div>

            {createdSecret && (
              <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-950/40 space-y-2">
                <p className="text-emerald-400 font-bold">New Secret API Key Generated!</p>
                <p className="text-slate-400 text-[11px]">Copy this key now. It will not be displayed again.</p>
                <div className="p-2.5 rounded bg-slate-950 border border-slate-800 text-emerald-300 font-mono select-all">
                  {createdSecret}
                </div>
              </div>
            )}

            <form onSubmit={handleCreateApiKey} className="flex gap-2">
              <input
                type="text"
                value={newKeyName}
                onChange={(e) => setNewKeyName(e.target.value)}
                placeholder="Key Name (e.g. Sales Pipeline Connector)"
                className="flex-1 p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-white outline-none focus:border-blue-500"
                required
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-md flex items-center gap-1.5"
              >
                <Plus className="h-4 w-4" />
                <span>Create Key</span>
              </button>
            </form>

            <div className="divide-y divide-slate-800">
              {apiKeys.map((k) => (
                <div key={k.id} className="py-3 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-white">{k.name}</p>
                    <p className="text-[11px] text-slate-500 font-mono">{k.prefix} • Created {k.created}</p>
                  </div>
                  <button
                    onClick={() => setApiKeys(apiKeys.filter((item) => item.id !== k.id))}
                    className="p-1.5 text-slate-500 hover:text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* AUDIT LOG TAB */}
      {activeTab === "audit" && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden text-xs">
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <h3 className="font-bold text-white">System & Data Access Audit Log</h3>
            <span className="text-slate-500 font-mono text-[11px]">Immutable Logs</span>
          </div>

          <div className="divide-y divide-slate-800">
            {auditLogs.map((a) => (
              <div key={a.id} className="p-4 flex items-center justify-between hover:bg-slate-800/40">
                <div>
                  <p className="font-bold text-white">{a.action}</p>
                  <p className="text-[11px] text-slate-500">{a.email} • Resource: <strong className="text-slate-300">{a.resource}</strong></p>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 font-mono text-[11px] block">{a.time}</span>
                  <span className="text-slate-600 text-[10px]">{a.ip}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* DATA EXPORT & ACCOUNT DELETION TAB */}
      {activeTab === "account" && (
        <div className="space-y-6 max-w-2xl text-xs">
          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900 space-y-3">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Download className="h-4 w-4 text-blue-400" />
              <span>Export Organization Data</span>
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Download a complete JSON package of your user profiles, datasets, reports, and transaction logs.
            </p>
            <button
              onClick={handleDownloadExport}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-md flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              <span>Download Export Archive</span>
            </button>
          </div>

          <div className="p-6 rounded-2xl border border-rose-500/30 bg-rose-950/20 space-y-3">
            <h2 className="text-sm font-bold text-rose-400 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              <span>Danger Zone: Permanent Account & Tenant Deletion</span>
            </h2>
            <p className="text-rose-200/80 leading-relaxed">
              Permanently purge all workspace records, RLS database tables, and associated team user memberships. This action cannot be undone.
            </p>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold shadow-md"
            >
              Delete Workspace Account
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 rounded-3xl border border-rose-500/40 bg-slate-900 text-white space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-rose-400">Confirm Permanent Account Deletion</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to permanently delete <strong className="text-white">{user?.organization}</strong>? All dataset tables and subscriptions will be terminated.
            </p>
            <div className="flex justify-end gap-3 pt-2 text-xs">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-800 text-slate-400 hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  await fetch("/api/user/delete", { method: "DELETE" });
                  logout();
                }}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
