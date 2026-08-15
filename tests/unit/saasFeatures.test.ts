import { describe, it, expect } from "vitest";
import { PLAN_QUOTAS } from "../../src/lib/usage";

describe("SaaS Quota Limits", () => {
  it("should define correct quota limits for Free plan", () => {
    expect(PLAN_QUOTAS.Free.aiQueriesLimit).toBe(25);
    expect(PLAN_QUOTAS.Free.rowsLimit).toBe(5000);
  });

  it("should define expanded quota limits for Business and Enterprise plans", () => {
    expect(PLAN_QUOTAS.Business.aiQueriesLimit).toBe(1500);
    expect(PLAN_QUOTAS.Enterprise.aiQueriesLimit).toBe(999999);
  });
});

describe("Password Strength Evaluator", () => {
  const evaluateStrength = (pass: string) => {
    if (!pass) return "Weak";
    let score = 0;
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;
    if (score <= 1) return "Weak";
    if (score === 2) return "Fair";
    if (score === 3) return "Good";
    return "Strong";
  };

  it("should rate simple passwords as Weak", () => {
    expect(evaluateStrength("123")).toBe("Weak");
  });

  it("should rate complex passwords as Strong", () => {
    expect(evaluateStrength("SecureP@ss2026!")).toBe("Strong");
  });
});
