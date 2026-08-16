"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import NotificationCenter from "./NotificationCenter";
import { 
  Search, 
  Bell, 
  Sparkles, 
  ChevronDown, 
  Building2, 
  Moon, 
  Sun, 
  User, 
  Settings, 
  LogOut,
  SlidersHorizontal,
  Check,
  Zap,
  CreditCard,
  Crown,
  Menu,
  X
} from "lucide-react";

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onToggleMobileNav?: () => void;
  mobileNavOpen?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onOpenCommandPalette,
  onToggleMobileNav,
  mobileNavOpen = false
}) => {
  const { user, logout, switchOrganization } = useAuth();
  const [darkMode, setDarkMode] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const [workspaceDropdown, setWorkspaceDropdown] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const activeOrg = user?.organization || "Acme Corp (Production)";
  const isFreeTrial = user?.plan === "Free Trial";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md transition-colors shadow-subtle">
      <div className="flex h-16 items-center justify-between px-3 sm:px-4 md:px-6">
        
        {/* Left: Hamburger Button, Brand Logo & Workspace Switcher */}
        <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
          {/* Mobile Menu Toggle Button */}
          <button
            onClick={onToggleMobileNav}
            className="md:hidden p-2 rounded-xl border border-gray-200 dark:border-slate-800 text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileNavOpen ? (
              <X className="h-5 w-5 text-gray-700 dark:text-slate-200" />
            ) : (
              <Menu className="h-5 w-5 text-gray-700 dark:text-slate-200" />
            )}
          </button>

          <Link href="/dashboard" className="flex items-center gap-2 sm:gap-2.5 group">
            <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-500 text-white shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform shrink-0">
              <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-gray-900 dark:text-white tracking-tight text-sm sm:text-base leading-none">
                Insight<span className="text-blue-600 dark:text-blue-400">Flow</span>
              </span>
              <span className="text-[9px] sm:text-[10px] font-bold text-gray-400 dark:text-slate-400 tracking-wider uppercase leading-tight mt-0.5 hidden xs:block">
                AI Intelligence
              </span>
            </div>
          </Link>

          <div className="h-5 w-px bg-gray-200 dark:bg-slate-800 hidden sm:block" />

          {/* Workspace Selector */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setWorkspaceDropdown(!workspaceDropdown)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/60 hover:bg-gray-100 dark:hover:bg-slate-800 text-xs font-semibold text-gray-700 dark:text-slate-200 transition-all"
            >
              <Building2 className="h-3.5 w-3.5 text-blue-500" />
              <span>{activeOrg}</span>
              <ChevronDown className="h-3.5 w-3.5 text-gray-400" />
            </button>

            {workspaceDropdown && (
              <div className="absolute left-0 mt-2 w-60 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl py-2 z-50 text-xs">
                <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500">
                  Select Active Workspace
                </div>
                {["Acme Corp (Production)", "Starlight SaaS (Staging)", "Global Ventures"].map((org) => (
                  <button
                    key={org}
                    onClick={() => {
                      switchOrganization(org);
                      setWorkspaceDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-2 hover:bg-gray-50 dark:hover:bg-slate-800/80 flex items-center justify-between transition-colors ${
                      activeOrg === org ? "text-blue-600 font-bold dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/30" : "text-gray-700 dark:text-slate-300"
                    }`}
                  >
                    <span>{org}</span>
                    {activeOrg === org && <Check className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Center: Global Command Palette Search */}
        <div className="flex-1 max-w-md mx-4">
          <button
            onClick={onOpenCommandPalette}
            className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/50 hover:border-blue-500/50 text-gray-400 dark:text-slate-400 text-xs transition-all shadow-subtle group"
          >
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
              <span className="hidden sm:inline">Search revenue, customers, products...</span>
              <span className="sm:hidden">Search...</span>
            </div>
            <kbd className="hidden md:inline-flex items-center gap-0.5 px-2 py-0.5 rounded border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[10px] font-mono text-gray-500 dark:text-slate-400 shadow-sm">
              <span className="text-[11px]">⌘</span>K
            </kbd>
          </button>
        </div>

        {/* Right: Controls, Credit Meter & Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Free Trial Credit Meter / Upgrade Badge */}
          {isFreeTrial ? (
            <Link
              href="/billing"
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-amber-300 dark:border-amber-900/60 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-xs font-semibold hover:scale-105 transition-all shadow-sm"
              title="Free Trial AI Credits"
            >
              <Zap className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
              <span>{user?.creditsLeft || 0} / 5 Free AI Credits</span>
              <span className="bg-amber-500 text-white text-[9px] px-1.5 py-0.5 rounded font-extrabold uppercase">Upgrade</span>
            </Link>
          ) : (
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-300 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
              <Crown className="h-3.5 w-3.5 text-emerald-500" />
              <span>{user?.plan || "Pro"} Subscribed</span>
            </div>
          )}

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-xl border border-gray-200 dark:border-slate-800 text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            title="Toggle theme"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-600" />}
          </button>

          {/* Real-Time Notification Center */}
          <NotificationCenter />


          {/* User Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setUserDropdown(!userDropdown)}
              className="flex items-center gap-2.5 p-1 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            >
              <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-slate-900 to-indigo-950 text-white font-bold text-xs flex items-center justify-center border border-slate-700 shadow-sm">
                {user?.name ? user.name.split(" ").map(n => n[0]).join("") : "JD"}
              </div>
              <div className="hidden lg:flex flex-col text-left">
                <span className="text-xs font-bold text-gray-900 dark:text-white leading-tight">
                  {user?.name || "Jane Doe"}
                </span>
                <span className={`text-[10px] font-extrabold uppercase leading-tight ${
                  user?.role === 'Admin' ? 'text-purple-600 dark:text-purple-400' : 'text-blue-600 dark:text-blue-400'
                }`}>
                  {user?.role === 'Admin' ? 'System Admin' : 'Registered User'}
                </span>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-gray-400 hidden lg:block" />
            </button>

            {userDropdown && (
              <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl py-2 z-50 text-xs">
                <div className="px-3 py-2 border-b border-gray-100 dark:border-slate-800">
                  <p className="font-bold text-gray-900 dark:text-white">{user?.name || "Jane Doe"}</p>
                  <p className="text-[11px] text-gray-400 dark:text-slate-400 truncate">{user?.email || "jane.doe@acmecorp.com"}</p>
                  <div className="mt-1 flex items-center justify-between text-[10px] font-semibold">
                    <span className="text-gray-500">Role: <strong className="text-gray-900 dark:text-white">{user?.role}</strong></span>
                    <span className="text-amber-600 dark:text-amber-400 font-bold">{user?.plan}</span>
                  </div>
                </div>

                <Link
                  href="/billing"
                  onClick={() => setUserDropdown(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-amber-600 dark:text-amber-400 font-semibold hover:bg-amber-50 dark:hover:bg-amber-950/30"
                >
                  <CreditCard className="h-3.5 w-3.5" />
                  <span>{isFreeTrial ? "Upgrade Subscription" : "Subscription Details"}</span>
                </Link>

                <Link
                  href="/settings"
                  onClick={() => setUserDropdown(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800"
                >
                  <User className="h-3.5 w-3.5 text-gray-400" />
                  <span>Profile Settings</span>
                </Link>

                <div className="my-1 border-t border-gray-100 dark:border-slate-800" />
                
                <button
                  onClick={() => {
                    setUserDropdown(false);
                    logout();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 font-bold"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Log Out Session</span>
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};
