"use client";

import React, { useState } from "react";
import { Bell, Check, Trash2, ShieldAlert, CreditCard, Sparkles, CheckCircle2 } from "lucide-react";
import { NotificationItem } from "@/types";
import { useAuth } from "@/context/AuthContext";

export default function NotificationCenter() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const notifKey = user ? `insightflow_notifications_${user.email.toLowerCase()}` : "";

  React.useEffect(() => {
    if (!notifKey) return;
    const savedNotifs = localStorage.getItem(notifKey);
    let currentNotifs = savedNotifs ? JSON.parse(savedNotifs) : [];
    if (currentNotifs.length === 0) {
      currentNotifs = [
        {
          id: "n1",
          title: "Low Inventory Alert",
          message: "Starter Store Kit (SKU-STR-03) has fallen below reorder threshold (12 units remaining).",
          type: "alert",
          isRead: false,
          createdAt: "10 mins ago",
        },
        {
          id: "n2",
          title: "Subscription Renewal Notice",
          message: "Your Business Plan will renew on September 01, 2026 for $149.00.",
          type: "info",
          isRead: false,
          createdAt: "2 hours ago",
        },
        {
          id: "n3",
          title: "Import Ingestion Completed",
          message: "Q3_Sales_Transactions_2026.csv (14,250 rows) successfully ingested into workspace ledger.",
          type: "success",
          isRead: true,
          createdAt: "Yesterday",
        },
      ];
      localStorage.setItem(notifKey, JSON.stringify(currentNotifs));
    }
    setNotifications(currentNotifs);
  }, [notifKey]);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAllRead = () => {
    const updated = notifications.map((n) => ({ ...n, isRead: true }));
    setNotifications(updated);
    if (notifKey) localStorage.setItem(notifKey, JSON.stringify(updated));
  };

  const removeNotification = (id: string) => {
    const updated = notifications.filter((n) => n.id !== id);
    setNotifications(updated);
    if (notifKey) localStorage.setItem(notifKey, JSON.stringify(updated));
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-900 text-gray-700 dark:text-slate-300 hover:text-blue-500 transition-colors"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-rose-500 text-white font-bold text-[9px] flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-[calc(100vw-2rem)] sm:w-96 max-w-sm rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl z-50 overflow-hidden">
          <div className="p-3.5 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-bold text-gray-900 dark:text-white">Notifications</h3>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-[10px] font-bold">
                  {unreadCount} new
                </span>
              )}
            </div>

            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="text-[11px] text-blue-500 font-semibold hover:underline"
              >
                Mark all read
              </button>
            )}
          </div>

          <div className="divide-y divide-gray-100 dark:divide-slate-800 max-h-80 overflow-y-auto text-xs">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-slate-500 text-xs">No active notifications</div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  className={`p-3.5 flex items-start justify-between gap-3 transition-colors ${
                    !n.isRead ? "bg-blue-50/40 dark:bg-blue-950/20" : "hover:bg-gray-50 dark:hover:bg-slate-800/40"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <div className="mt-0.5">
                      {n.type === "alert" ? (
                        <ShieldAlert className="h-4 w-4 text-rose-500" />
                      ) : n.type === "success" ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <Sparkles className="h-4 w-4 text-blue-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 dark:text-white text-xs">{n.title}</p>
                      <p className="text-[11px] text-gray-500 dark:text-slate-400 leading-snug mt-0.5">{n.message}</p>
                      <span className="text-[10px] text-slate-500 mt-1 block">{n.createdAt}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => removeNotification(n.id)}
                    className="text-slate-400 hover:text-rose-500 shrink-0"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
