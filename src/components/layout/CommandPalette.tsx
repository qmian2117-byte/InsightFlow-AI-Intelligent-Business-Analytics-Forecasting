"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  Search, 
  X, 
  LayoutDashboard, 
  UploadCloud, 
  Sparkles, 
  MessageSquare, 
  TrendingUp, 
  Users, 
  Package, 
  Boxes, 
  FileText, 
  Settings,
  ArrowRight
} from "lucide-react";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const searchCommands = [
    { title: "Executive BI Dashboard", category: "Navigation", href: "/dashboard", icon: LayoutDashboard },
    { title: "Upload New CSV / Excel File", category: "Data Engine", href: "/import", icon: UploadCloud },
    { title: "AI Data Sanitization Engine", category: "Data Engine", href: "/import?tab=clean", icon: Sparkles },
    { title: "AI Executive Insights", category: "AI Analytics", href: "/insights", icon: Sparkles },
    { title: "AI BI Chat Assistant", category: "AI Analytics", href: "/chat", icon: MessageSquare },
    { title: "Sales & Revenue Forecast", category: "Predictive", href: "/forecasting", icon: TrendingUp },
    { title: "Customer LTV & Churn Analysis", category: "Predictive", href: "/customers", icon: Users },
    { title: "Product Profitability & Margins", category: "Operations", href: "/products", icon: Package },
    { title: "Inventory Intelligence & Stock", category: "Operations", href: "/inventory", icon: Boxes },
    { title: "Export Smart PDF & CSV Reports", category: "Reports", href: "/reports", icon: FileText },
    { title: "Workspace & API Key Settings", category: "Settings", href: "/settings", icon: Settings },
  ];

  const filtered = query.trim() === ""
    ? searchCommands
    : searchCommands.filter(c => c.title.toLowerCase().includes(query.toLowerCase()) || c.category.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-900/60 backdrop-blur-sm transition-opacity">
      <div className="w-full max-w-xl rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Input */}
        <div className="flex items-center px-4 py-3.5 border-b border-gray-100 dark:border-slate-800">
          <Search className="h-4 w-4 text-gray-400 dark:text-slate-500 shrink-0 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search metrics, reports, products..."
            className="w-full text-sm bg-transparent border-none outline-none text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-400 dark:text-slate-500"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-gray-400 dark:text-slate-500">
              No matching commands or pages found for &quot;{query}&quot;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    router.push(item.href);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left hover:bg-blue-50 dark:hover:bg-slate-800/80 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-300 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                        {item.title}
                      </p>
                      <span className="text-[10px] text-gray-400 dark:text-slate-500">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-gray-300 dark:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-2 bg-gray-50 dark:bg-slate-950 border-t border-gray-100 dark:border-slate-800 text-[10px] text-gray-400 dark:text-slate-500">
          <span>Navigate with arrows or click</span>
          <span className="font-mono">ESC to close</span>
        </div>

      </div>
    </div>
  );
};
