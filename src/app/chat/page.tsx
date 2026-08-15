"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { defaultChatHistory } from "@/lib/mockData";
import { ChatMessage } from "@/types";
import { 
  MessageSquare, 
  Send, 
  Sparkles, 
  BarChart2, 
  Download, 
  Table as TableIcon, 
  Bot, 
  User, 
  CornerDownLeft,
  ArrowRight,
  TrendingUp,
  Brain,
  Zap
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import Link from "next/link";

export default function ChatPage() {
  const { user, deductCredit } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>(defaultChatHistory);
  const [inputQuery, setInputQuery] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  const sampleQueries = [
    "Why did sales drop in product category B?",
    "Predict next month's revenue with confidence bounds.",
    "Which products have the highest net profit margin?",
    "Show top 5 enterprise customers by lifetime value.",
    "Compare January and February revenue performance."
  ];

  const handleSend = (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim()) return;

    // Deduct Credit Check
    const allowed = deductCredit();
    if (!allowed) return; // User gets redirected to /billing if out of credits

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content: textToSend
    };

    setMessages(prev => [...prev, userMsg]);
    if (!queryText) setInputQuery("");
    setIsThinking(true);

    setTimeout(() => {
      let aiResponse: ChatMessage;

      if (textToSend.toLowerCase().includes("predict") || textToSend.toLowerCase().includes("forecast")) {
        aiResponse = {
          id: `ai-${Date.now()}`,
          sender: 'assistant',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          content: "Based on our time-series forecasting model (Prophet + XGBoost), next month's revenue is predicted to reach **$156,000** (+9.2% growth) with a 95% confidence interval of [$142k, $168k].",
          chartData: {
            type: 'bar',
            title: 'Q4 Revenue Forecast ($)',
            data: [
              { month: 'Sep', revenue: 108000 },
              { month: 'Oct', revenue: 118000 },
              { month: 'Nov', revenue: 132000 },
              { month: 'Dec (Forecast)', revenue: 156000 },
            ],
            dataKeyX: 'month',
            dataKeyY: ['revenue']
          },
          recommendations: [
            "Increase cloud capacity by 15% to support Q4 volume spike.",
            "Promote annual plan lock-in before December price updates."
          ]
        };
      } else if (textToSend.toLowerCase().includes("margin") || textToSend.toLowerCase().includes("product") || textToSend.toLowerCase().includes("profit")) {
        aiResponse = {
          id: `ai-${Date.now()}`,
          sender: 'assistant',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          content: "Here are the top performing products ranked by net profit margin. Software suites maintain an 82% margin whereas physical hardware carries higher COGS.",
          tableData: {
            headers: ["Product Name", "SKU", "Sales Volume", "Revenue ($)", "Margin (%)"],
            rows: [
              ["AI Analytics Pro Suite", "SKU-101", 420, "$63,000", "82%"],
              ["Executive BI Dashboard", "SKU-102", 310, "$46,500", "78%"],
              ["Automated Data Connector", "SKU-103", 210, "$18,900", "65%"],
              ["Hardware Dedicated Node", "SKU-402", 45, "$13,500", "24%"]
            ]
          },
          recommendations: [
            "Shift marketing budget towards AI Analytics Pro Suite to maximize gross profit.",
            "Re-evaluate hardware node supplier pricing to improve low 24% margins."
          ]
        };
      } else {
        aiResponse = {
          id: `ai-${Date.now()}`,
          sender: 'assistant',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          content: `I analyzed your query: "${textToSend}". Sales expanded by 14.8% overall this month, driven primarily by Enterprise account upgrades. Customer retention rose to 94.2%.`,
          chartData: {
            type: 'bar',
            title: 'Revenue Comparison ($)',
            data: [
              { month: 'Jul', revenue: 85000 },
              { month: 'Aug', revenue: 94000 },
              { month: 'Sep', revenue: 108000 },
            ],
            dataKeyX: 'month',
            dataKeyY: ['revenue']
          },
          recommendations: [
            "Audit Starter Tier churn triggers.",
            "Schedule quarterly executive review."
          ]
        };
      }

      setMessages(prev => [...prev, aiResponse]);
      setIsThinking(false);
    }, 1200);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col justify-between space-y-4">
      
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-gray-200 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white shadow-sm">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">
              AI BI Chat Assistant
            </h1>
            <span className="text-[11px] text-gray-400">Ask natural language queries about revenue, margins, forecasts & churn.</span>
          </div>
        </div>

        {user?.plan === "Free Trial" && (
          <Link href="/billing" className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-xs font-semibold border border-amber-300">
            <Zap className="h-3.5 w-3.5 text-amber-500" />
            <span>{user.creditsLeft} Credits Left</span>
          </Link>
        )}
      </div>

      {/* Chat Messages Feed Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'assistant' && (
              <div className="h-8 w-8 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center shrink-0 shadow-sm">
                <Bot className="h-4 w-4" />
              </div>
            )}

            <div className={`max-w-2xl rounded-2xl p-4 text-xs space-y-3 ${
              msg.sender === 'user'
                ? 'bg-blue-600 text-white font-medium rounded-tr-none'
                : 'bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-800 dark:text-slate-200 rounded-tl-none shadow-subtle'
            }`}>
              <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>

              {msg.chartData && (
                <div className="mt-3 p-4 rounded-xl bg-gray-50 dark:bg-slate-800/80 border border-gray-100 dark:border-slate-800 space-y-2">
                  <h4 className="font-bold text-gray-900 dark:text-white text-xs">{msg.chartData.title}</h4>
                  <div className="h-44 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={msg.chartData.data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(156, 163, 175, 0.2)" />
                        <XAxis dataKey={msg.chartData.dataKeyX} tick={{ fontSize: 10 }} />
                        <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ backgroundColor: "#0f172a", color: "#fff", borderRadius: "8px", fontSize: "11px" }} />
                        <Bar dataKey="revenue" fill="#2563eb" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {msg.tableData && (
                <div className="mt-3 overflow-x-auto rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/50">
                  <table className="w-full text-left text-[11px]">
                    <thead className="bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 font-bold border-b border-gray-200 dark:border-slate-700">
                      <tr>
                        {msg.tableData.headers.map((h, i) => (
                          <th key={i} className="p-2">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-slate-800">
                      {msg.tableData.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-white dark:hover:bg-slate-800">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="p-2 font-mono">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {msg.recommendations && (
                <div className="mt-3 pt-2 border-t border-gray-100 dark:border-slate-800 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase text-blue-600 dark:text-blue-400">AI Recommended Actions:</span>
                  {msg.recommendations.map((rec, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px] text-gray-600 dark:text-slate-300">
                      <ArrowRight className="h-3 w-3 text-emerald-500 shrink-0" />
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              )}

              <span className={`block text-[9px] text-right mt-1 ${msg.sender === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>
                {msg.timestamp}
              </span>
            </div>

            {msg.sender === 'user' && (
              <div className="h-8 w-8 rounded-xl bg-slate-900 text-white font-bold flex items-center justify-center shrink-0 border border-slate-700">
                <User className="h-4 w-4" />
              </div>
            )}
          </div>
        ))}

        {isThinking && (
          <div className="flex gap-3">
            <div className="h-8 w-8 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center shrink-0">
              <Bot className="h-4 w-4" />
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-xs text-gray-500 dark:text-slate-400 flex items-center gap-2">
              <Brain className="h-4 w-4 animate-spin text-blue-500" />
              <span>Analyzing financial models and generating visualization...</span>
            </div>
          </div>
        )}
      </div>

      {/* Suggested Quick Prompt Pills */}
      <div className="flex items-center gap-2 overflow-x-auto py-1">
        {sampleQueries.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-[11px] text-gray-600 dark:text-slate-300 hover:border-blue-500 hover:text-blue-600 whitespace-nowrap transition-colors shadow-subtle shrink-0"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input Form Bar */}
      <div className="flex items-center gap-2 p-2 rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle">
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask AI anything (e.g. 'Predict Q4 revenue', 'Show high margin products')..."
          className="flex-1 text-xs bg-transparent border-none outline-none px-3 text-gray-900 dark:text-white placeholder:text-gray-400"
        />
        <button
          onClick={() => handleSend()}
          disabled={!inputQuery.trim()}
          className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white transition-colors"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>

    </div>
  );
}
