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
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed = false }) => {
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

  return (
    <aside className={`sticky top-16 h-[calc(100vh-4rem)] border-r border-gray-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm transition-all duration-300 flex flex-col justify-between p-3 overflow-y-auto ${
      collapsed ? "w-16" : "w-64"
    }`}>
      <div className="space-y-6">
        {navSections.map((section, sIdx) => (
          <div key={sIdx} className="space-y-1">
            {!collapsed && (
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
                  className={`flex items-center gap-3 px-3 py-2 text-xs font-medium transition-all group ${
                    isActive
                      ? "bg-blue-600 text-white font-semibold shadow-md shadow-blue-500/20 dark:bg-blue-600 rounded-xl"
                      : "text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800/60 hover:text-gray-900 dark:hover:text-white rounded-xl"
                  }`}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon className={`h-4 w-4 shrink-0 transition-transform group-hover:scale-110 ${
                    isActive ? "text-white" : "text-gray-400 dark:text-slate-400 group-hover:text-blue-500"
                  }`} />
                  
                  {!collapsed && (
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
      {!collapsed && (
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
              className="w-full mt-1.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-[11px] flex items-center justify-center gap-1.5 transition-colors shadow-md"
            >
              <Zap className="h-3.5 w-3.5 fill-slate-950" />
              <span>Upgrade Plan ($49/mo)</span>
            </Link>
          )}
        </div>
      )}
    </aside>
  );
};
