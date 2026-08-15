# INSIGHTFLOW AI — BILLING IMPLEMENTATION REPORT

**Date:** August 10, 2026  
**Provider:** Stripe API + Supabase Subscriptions Synchronization

---

## 1. Subscription Tiers & Quota Specifications

| Plan | Price | Monthly AI Queries | Processed Rows Limit | Reports Limit | Features Included |
|---|---|---|---|---|---|
| **Free** | $0/mo | 25 | 5,000 | 3 | Standard Dashboard, Manual CSV Upload |
| **Starter** | $49/mo | 250 | 50,000 | 15 | Executive Dashboard, Standard AI Chat |
| **Business / Pro** | $149/mo | 1,500 | 250,000 | 50 | Predictive Sales Engine, AI Quality Center, LTV Scoring |
| **Enterprise** | $399/mo | Unlimited (999,999) | 10,000,000+ | Unlimited | Dedicated RLS, Multi-Tenant Workspaces, Priority Support |

---

## 2. API Endpoints
1. `/api/stripe/checkout` — Creates a Stripe Checkout Session for subscription upgrades.
2. `/api/stripe/portal` — Generates a Stripe Customer Portal link for managing cards and subscriptions.
3. `/api/stripe/webhook` — Listens for `checkout.session.completed`, `invoice.payment_failed`, and `customer.subscription.deleted`.
4. `src/lib/usage.ts` — Server-side quota check and deduction engine (`checkAndDeductQuota`).
