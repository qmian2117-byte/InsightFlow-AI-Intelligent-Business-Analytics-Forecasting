import { KpiMetric, RevenueDataPoint, CustomerSegment, ProductPerformance, AiInsight, ChatMessage, CleaningIssue } from "@/types";

export const initialKpis: KpiMetric[] = [
  {
    id: "kpi-rev",
    title: "Total Revenue",
    value: "$142,850",
    change: 14.8,
    changeType: "increase",
    timeframe: "vs last month",
    description: "Driven by enterprise plan upgrades & expansion"
  },
  {
    id: "kpi-profit",
    title: "Net Profit Margin",
    value: "28.4%",
    change: 3.2,
    changeType: "increase",
    timeframe: "vs last month",
    description: "Operational cost optimization in cloud infrastructure"
  },
  {
    id: "kpi-cust",
    title: "Active Customers",
    value: "1,420",
    change: 8.5,
    changeType: "increase",
    timeframe: "vs last month",
    description: "Net increase of 112 accounts this month"
  },
  {
    id: "kpi-orders",
    title: "Order Volume",
    value: "3,890",
    change: -2.1,
    changeType: "decrease",
    timeframe: "vs last month",
    description: "Higher average order value offset lower volume"
  },
  {
    id: "kpi-clv",
    title: "Avg Customer LTV",
    value: "$4,850",
    change: 11.4,
    changeType: "increase",
    timeframe: "vs last year",
    description: "Retention rate rose to 94.2%"
  },
  {
    id: "kpi-stock",
    title: "Restock Risk Index",
    value: "3 Items",
    change: 0,
    changeType: "neutral",
    timeframe: "Action Required",
    description: "SKU-402 and SKU-109 nearing stockout threshold"
  }
];

export const mockRevenueTrend: RevenueDataPoint[] = [
  { date: "Jan", revenue: 42000, profit: 12000, expenses: 30000, forecast: 41000 },
  { date: "Feb", revenue: 48000, profit: 14500, expenses: 33500, forecast: 47500 },
  { date: "Mar", revenue: 55000, profit: 18000, expenses: 37000, forecast: 54000 },
  { date: "Apr", revenue: 51000, profit: 15200, expenses: 35800, forecast: 52000 },
  { date: "May", revenue: 64000, profit: 21000, expenses: 43000, forecast: 62500 },
  { date: "Jun", revenue: 72000, profit: 24500, expenses: 47500, forecast: 71000 },
  { date: "Jul", revenue: 85000, profit: 29000, expenses: 56000, forecast: 83000 },
  { date: "Aug", revenue: 94000, profit: 32500, expenses: 61500, forecast: 92000 },
  { date: "Sep", revenue: 108000, profit: 38000, expenses: 70000, forecast: 105000, confidenceLower: 98000, confidenceUpper: 115000 },
  { date: "Oct", revenue: 118000, profit: 42000, expenses: 76000, forecast: 116000, confidenceLower: 108000, confidenceUpper: 126000 },
  { date: "Nov", revenue: 132000, profit: 47500, expenses: 84500, forecast: 130000, confidenceLower: 120000, confidenceUpper: 142000 },
  { date: "Dec", revenue: 142850, profit: 51200, expenses: 91650, forecast: 145000, confidenceLower: 132000, confidenceUpper: 156000 }
];

export const mockCustomerSegments: CustomerSegment[] = [
  { segment: "Enterprise SaaS", count: 180, avgLtv: 12400, churnRisk: "Low", growth: 18.4 },
  { segment: "Mid-Market B2B", count: 420, avgLtv: 5200, churnRisk: "Low", growth: 12.1 },
  { segment: "Small Business", count: 640, avgLtv: 1850, churnRisk: "Medium", growth: 6.8 },
  { segment: "Self-Serve Starter", count: 180, avgLtv: 450, churnRisk: "High", growth: -2.3 }
];

export const mockProducts: ProductPerformance[] = [
  { id: "p1", name: "AI Analytics Pro Suite", sku: "SKU-101", category: "Software", sales: 420, revenue: 63000, margin: 82, stockLevel: 999, status: "Top Seller" },
  { id: "p2", name: "Executive BI Dashboard", sku: "SKU-102", category: "Software", sales: 310, revenue: 46500, margin: 78, stockLevel: 999, status: "Top Seller" },
  { id: "p3", name: "Automated Data Connector", sku: "SKU-103", category: "Integration", sales: 210, revenue: 18900, margin: 65, stockLevel: 999, status: "Stable" },
  { id: "p4", name: "Dedicated Hardware Node", sku: "SKU-402", category: "Hardware", sales: 45, revenue: 13500, margin: 24, stockLevel: 4, status: "Low Stock", reorderSuggestion: 25 },
  { id: "p5", name: "Legacy Reporting Tool", sku: "SKU-109", category: "Software", sales: 12, revenue: 1200, margin: 15, stockLevel: 0, status: "Dead Stock" }
];

export const mockAiInsights: AiInsight[] = [
  {
    id: "ins-1",
    type: "growth",
    title: "Enterprise Revenue Surge Detected",
    description: "Enterprise tier revenue expanded 24.2% month-over-month. Upgrades from Mid-Market plans accounted for 64% of total growth.",
    impactScore: 92,
    metricAffected: "Total Revenue (+ $24,500)",
    actionItem: "Assign dedicated Account Managers to the top 15 Mid-Market accounts to accelerate expansion.",
    category: "Revenue",
    createdAt: "2 hours ago"
  },
  {
    id: "ins-2",
    type: "risk",
    title: "Hardware SKU-402 Imminent Stockout",
    description: "Dedicated Hardware Node inventory dropped to 4 units with a average burn rate of 1.2 units/day.",
    impactScore: 85,
    metricAffected: "Fulfillment SLA & Revenue At Risk",
    actionItem: "Trigger supplier reorder of 25 units immediately to prevent fulfillment delays by Friday.",
    category: "Inventory",
    createdAt: "4 hours ago"
  },
  {
    id: "ins-3",
    type: "opportunity",
    title: "Starter Plan Churn Reduction Window",
    description: "Customers who use the AI Chat Assistant at least 3x in week 1 have an 89% lower 30-day churn rate.",
    impactScore: 78,
    metricAffected: "Starter Retention (+ 14%)",
    actionItem: "Automate onboarding email series guiding new users to perform their first natural language query.",
    category: "Customer",
    createdAt: "Yesterday"
  }
];

export const mockCleaningIssues: CleaningIssue[] = [
  {
    id: "issue-1",
    rowNumber: 42,
    column: "revenue",
    issueType: "Currency Mismatch",
    severity: "high",
    originalValue: "€1,200.00",
    suggestedFix: "$1,308.00 (Converted EUR -> USD @ 1.09 rate)",
    applied: false
  },
  {
    id: "issue-2",
    rowNumber: 108,
    column: "transaction_date",
    issueType: "Wrong Date Format",
    severity: "medium",
    originalValue: "02/31/2026",
    suggestedFix: "2026-02-28 (Adjusted invalid date overflow)",
    applied: false
  },
  {
    id: "issue-3",
    rowNumber: 154,
    column: "customer_email",
    issueType: "Missing Value",
    severity: "low",
    originalValue: "NULL",
    suggestedFix: "guest_checkout_154@anonymous.com",
    applied: false
  },
  {
    id: "issue-4",
    rowNumber: 210,
    column: "order_id",
    issueType: "Duplicate Row",
    severity: "high",
    originalValue: "ORD-9982 (Duplicate of Row 48)",
    suggestedFix: "Deduplicate & merge transaction details",
    applied: false
  }
];

export const defaultChatHistory: ChatMessage[] = [
  {
    id: "msg-1",
    sender: "assistant",
    timestamp: "10:00 AM",
    content: "Welcome back! I am your AI Business Intelligence Assistant. Ask me anything about your revenue, customer churn, inventory forecasts, or product margins."
  }
];
