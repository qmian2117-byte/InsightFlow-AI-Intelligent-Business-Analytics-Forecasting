export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Manager' | 'Analyst' | 'Viewer' | 'User';
  organization: string;
  organizationId?: string;
  plan: 'Free' | 'Starter' | 'Business' | 'Enterprise' | 'Free Trial' | 'Pro';
  creditsLeft: number;
  maxCredits: number;
  phone?: string;
  avatarUrl?: string;
  timezone?: string;
  country?: string;
  language?: string;
  currency?: string;
  dateFormat?: string;
  twoFactorEnabled?: boolean;
}

export interface WorkspaceMember {
  id: string;
  userId: string;
  email: string;
  name: string;
  role: 'Owner' | 'Admin' | 'Manager' | 'Analyst' | 'Viewer';
  status: 'Active' | 'Pending';
  invitedAt: string;
}

export interface UsageQuota {
  aiQueriesUsed: number;
  aiQueriesLimit: number;
  rowsProcessed: number;
  rowsLimit: number;
  storageBytes: number;
  dataSourcesCount: number;
  reportsGenerated: number;
  teamMembersCount: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'alert';
  isRead: boolean;
  link?: string;
  createdAt: string;
}

export interface ApiKeyItem {
  id: string;
  name: string;
  keyPrefix: string;
  permissions: 'read' | 'write' | 'admin';
  expiresAt: string;
  lastUsedAt?: string;
  createdAt: string;
}

export interface AuditLogItem {
  id: string;
  userId?: string;
  userEmail?: string;
  action: string;
  targetResource: string;
  ipAddress?: string;
  createdAt: string;
}

export interface KpiMetric {
  id: string;
  title: string;
  value: string | number;
  change: number;
  changeType: 'increase' | 'decrease' | 'neutral';
  timeframe: string;
  description: string;
}

export interface RevenueDataPoint {
  date: string;
  revenue: number;
  profit: number;
  expenses: number;
  forecast?: number;
  confidenceLower?: number;
  confidenceUpper?: number;
}

export interface CustomerSegment {
  segment: string;
  count: number;
  avgLtv: number;
  churnRisk: 'Low' | 'Medium' | 'High';
  growth: number;
}

export interface ProductPerformance {
  id: string;
  name: string;
  sku: string;
  category: string;
  sales: number;
  revenue: number;
  margin: number;
  stockLevel: number;
  status: 'Top Seller' | 'Stable' | 'Low Stock' | 'Dead Stock';
  reorderSuggestion?: number;
}

export interface AiInsight {
  id: string;
  type: 'growth' | 'risk' | 'opportunity' | 'anomaly';
  title: string;
  description: string;
  impactScore: number; // 1-100
  metricAffected: string;
  actionItem: string;
  category: 'Revenue' | 'Inventory' | 'Customer' | 'Profit';
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  content: string;
  chartData?: {
    type: 'bar' | 'line' | 'pie';
    title: string;
    data: any[];
    dataKeyX: string;
    dataKeyY: string[];
  };
  tableData?: {
    headers: string[];
    rows: (string | number)[][];
  };
  recommendations?: string[];
}

export interface CleaningIssue {
  id: string;
  rowNumber: number;
  column: string;
  issueType: 'Missing Value' | 'Duplicate Row' | 'Wrong Date Format' | 'Currency Mismatch' | 'Outlier';
  severity: 'high' | 'medium' | 'low';
  originalValue: string;
  suggestedFix: string;
  applied: boolean;
}

