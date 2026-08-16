"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { 
  LayoutDashboard, 
  UploadCloud, 
  Wand2, 
  Sparkles, 
  MessageSquare, 
  TrendingUp, 
  Users, 
  Package, 
  Boxes, 
  FileText, 
  Settings, 
  Globe,
  BarChart2,
  Plug,
  CreditCard,
  ShieldAlert,
  Bell,
  Building2,
  LogIn,
  Lock,
  Zap
} from "lucide-react";

interface SidebarProps {
  collapsed?: boolean;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  collapsed = false,
  mobileOpen = false,
  onCloseMobile
}) => {
  const pathname = usePathname();
  const { user } = useAuth();
  const isAdmin = user?.role === "Admin";
  const isFreeTrial = user?.plan === "Free Trial";

  const navSections = [
    {
      title: "Overview & Workspace",
      items: [
        { href: "/dashboard", label: "Executive Dashboard", icon: LayoutDashboard },
        { href: "/", label: "Landing Page", icon: Globe },
        { href: "/workspace", label: "Workspace & Team", icon: Building2 },
      ]
    },
    {
      title: "Data Engine & AI",
      items: [
        { href: "/import", label: "Data Import & Upload", icon: UploadCloud },
        { href: "/data-quality", label: "Data Quality Center", icon: Wand2, badge: "AI" },
        { href: "/insights", label: "AI Executive Insights", icon: Sparkles, badge: "Live" },
        { href: "/chat", label: "AI BI Chat Assistant", icon: MessageSquare, badge: "New" },
      ]
    },
    {
      title: "Predictive Analytics",
      items: [
        { href: "/forecasting", label: "Sales & Revenue Forecast", icon: TrendingUp },
        { href: "/analytics", label: "Visual Analytics Studio", icon: BarChart2 },
        { href: "/customers", label: "Customer LTV & Churn", icon: Users },
        { href: "/products", label: "Product Margins", icon: Package },
        { href: "/inventory", label: "Inventory Intelligence", icon: Boxes },
        { href: "/alerts", label: "Smart System Alerts", icon: Bell },
      ]
    },
    {
      title: "Enterprise & Billing",
      items: [
        { href: "/reports", label: "Smart Reports & Exports", icon: FileText },
        { href: "/integrations", label: "Integrations & APIs", icon: Plug },
        { href: "/billing", label: "Stripe Billing & Credits", icon: CreditCard, badge: isFreeTrial ? "Upgrade" : undefined },
        { href: "/settings", label: "Settings & Security", icon: Settings },
        { href: "/help", label: "Help & Support", icon: Globe },
        { href: "/status", label: "System Status", icon: Zap, badge: "Live" },
        ...(isAdmin ? [{ href: "/admin", label: "System Admin Panel", icon: ShieldAlert, badge: "Admin" }] : []),
      ]
    }
  ];

  const renderNavContent = (isMobile: boolean = false) => (
    <div className="flex flex-col justify-between h-full space-y-6">
      <div className="space-y-6">
        {navSections.map((section, sIdx) => (
          <div key={sIdx} className="space-y-1">
            {(!collapsed || isMobile) && (
              <h3 className="px-3 text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500 mb-2">
                {section.title}
              </h3>
            )}
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (item.href !== "/" && (pathname ? pathname.startsWith(item.href) : false));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    if (isMobile && onCloseMobile) {
                      onCloseMobile();
                    }
                  }}
                  className={`flex items-center gap-3 px-3 py-2 text-xs font-medium transition-all group ${
                    isActive
                      ? "bg-blue-600 text-white font-semibold shadow-md shadow-blue-500/20 dark:bg-blue-600 rounded-xl"
                      : "text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800/60 hover:text-gray-900 dark:hover:text-white rounded-xl"
                  }`}
                  title={collapsed && !isMobile ? item.label : undefined}
                >
                  <Icon className={`h-4 w-4 shrink-0 transition-transform group-hover:scale-110 ${
                    isActive ? "text-white" : "text-gray-400 dark:text-slate-400 group-hover:text-blue-500"
                  }`} />
                  
                  {(!collapsed || isMobile) && (
                    <div className="flex-1 flex items-center justify-between">
                      <span className="truncate">{item.label}</span>
                      {item.badge && (
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-extrabold uppercase ${
                          isActive
                            ? "bg-white/20 text-white"
                            : item.badge === 'Admin'
                            ? "bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 border border-purple-200"
                            : item.badge === 'Upgrade'
                            ? "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-300"
                            : "bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200/50"
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* Credit Meter Card in Sidebar Footer */}
      {(!collapsed || isMobile) && (
        <div className="mt-4 p-3.5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 text-white border border-slate-800 shadow-sm relative overflow-hidden space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase text-slate-400">Subscription Status</span>
            <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase ${
              isFreeTrial ? "bg-amber-500/20 text-amber-300 border border-amber-500/30" : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
            }`}>
              {user?.plan || "Free Trial"}
            </span>
          </div>

          <div className="flex items-baseline justify-between">
            <span className="text-xs font-bold text-white">
              {isAdmin || !isFreeTrial ? "Unlimited AI Credits" : `${user?.creditsLeft} / 5 Free AI Credits`}
            </span>
          </div>

          {isFreeTrial && (
            <Link
              href="/billing"
              onClick={() => {
                if (isMobile && onCloseMobile) {
                  onCloseMobile();
                }
              }}
              className="w-full mt-1.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-[11px] flex items-center justify-center gap-1.5 transition-colors shadow-md"
            >
              <Zap className="h-3.5 w-3.5 fill-slate-950" />
              <span>Upgrade Plan ($49/mo)</span>
            </Link>
          )}
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* 1. Desktop Persistent Sidebar */}
      <aside className={`hidden md:flex sticky top-16 h-[calc(100vh-4rem)] border-r border-gray-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm transition-all duration-300 flex-col justify-between p-3 overflow-y-auto ${
        collapsed ? "w-16" : "w-64"
      }`}>
        {renderNavContent(false)}
      </aside>

      {/* 2. Mobile Slide-Over Drawer with Backdrop */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop Blur Overlay */}
          <div 
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity animate-in fade-in"
            onClick={onCloseMobile}
            aria-hidden="true"
          />

          {/* Drawer Content Panel */}
          <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-800 shadow-2xl flex flex-col p-4 overflow-y-auto animate-in slide-in-from-left duration-200 z-50">
            {/* Mobile Drawer Header */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-200 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-500 text-white shadow-md">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="flex flex-col">
                  <span className="font-extrabold text-gray-900 dark:text-white tracking-tight text-sm leading-none">
                    Insight<span className="text-blue-600 dark:text-blue-400">Flow</span>
                  </span>
                  <span className="text-[9px] font-bold text-gray-400 dark:text-slate-400 tracking-wider uppercase leading-tight mt-0.5">
                    AI Intelligence
                  </span>
                </div>
              </div>

              <button
                onClick={onCloseMobile}
                className="p-1.5 rounded-xl border border-gray-200 dark:border-slate-800 text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Close menu"
              >
                <Lock className="h-0 w-0 hidden" />
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Navigation Sections */}
            {renderNavContent(true)}
          </div>
        </div>
      )}
    </>
  );
};
