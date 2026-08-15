import { supabase } from "./supabaseClient";


export interface QuotaLimits {
  aiQueriesLimit: number;
  rowsLimit: number;
  reportsLimit: number;
}

export const PLAN_QUOTAS: Record<string, QuotaLimits> = {
  Free: { aiQueriesLimit: 25, rowsLimit: 5000, reportsLimit: 3 },
  Starter: { aiQueriesLimit: 250, rowsLimit: 50000, reportsLimit: 15 },
  Business: { aiQueriesLimit: 1500, rowsLimit: 250000, reportsLimit: 50 },
  Enterprise: { aiQueriesLimit: 999999, rowsLimit: 10000000, reportsLimit: 9999 },
  Pro: { aiQueriesLimit: 1500, rowsLimit: 250000, reportsLimit: 50 },
};

export async function checkAndDeductQuota(
  organizationId: string,
  metric: "aiQueries" | "rows" | "reports",
  amount: number = 1
): Promise<{ allowed: boolean; remaining: number; limit: number }> {
  try {
    // 1. Fetch organization subscription plan
    const { data: orgData } = await supabase
      .from("organizations")
      .select("plan")
      .eq("id", organizationId)
      .single();

    const plan = orgData?.plan || "Free";
    const limits = PLAN_QUOTAS[plan] || PLAN_QUOTAS.Free;

    // 2. Fetch current usage record
    const { data: usageData } = await supabase
      .from("usage_records")
      .select("*")
      .eq("organization_id", organizationId)
      .single();

    const currentUsed = usageData ? usageData[`${metric}_used`] || 0 : 0;
    const limit = metric === "aiQueries" ? limits.aiQueriesLimit : metric === "rows" ? limits.rowsLimit : limits.reportsLimit;

    if (currentUsed + amount > limit) {
      return { allowed: false, remaining: Math.max(0, limit - currentUsed), limit };
    }

    // 3. Update usage
    if (usageData) {
      await supabase
        .from("usage_records")
        .update({
          [`${metric}_used`]: currentUsed + amount,
          updated_at: new Date().toISOString(),
        })
        .eq("organization_id", organizationId);
    } else {
      await supabase.from("usage_records").insert({
        organization_id: organizationId,
        [`${metric}_used`]: amount,
        ai_queries_limit: limits.aiQueriesLimit,
        rows_limit: limits.rowsLimit,
      });
    }

    return { allowed: true, remaining: limit - (currentUsed + amount), limit };
  } catch (err) {
    // Fail open in dev mode
    return { allowed: true, remaining: 999, limit: 1000 };
  }
}
