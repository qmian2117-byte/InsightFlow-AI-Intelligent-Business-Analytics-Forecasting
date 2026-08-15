# InsightFlow AI — Intelligent Business Intelligence & Predictive Analytics Platform

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ecf8e?style=flat&logo=supabase)](https://supabase.com/)
[![Stripe](https://img.shields.io/badge/Stripe-Billing-635bff?style=flat&logo=stripe)](https://stripe.com/)
[![Vitest](https://img.shields.io/badge/Vitest-Passing-729B1B?style=flat&logo=vitest)](https://vitest.dev/)

**InsightFlow AI** is a full-stack, multi-tenant AI Business Intelligence (BI) SaaS platform engineered for modern organizations and SMBs. It transforms unstructured business data into interactive dashboards, natural language insights, automated data quality scoring, and predictive forecasting.

---

## 🌟 Key Features

### 1. 📊 Executive Dashboard & Analytics
- Real-time revenue, gross margin, ARR/MRR metrics, customer acquisition costs, and conversion funnel analytics.
- Interactive time-series filtering (7D, 30D, 90D, 1Y) with Recharts visualizations.

### 2. 🤖 AI Chat & Conversational BI
- Natural language query interface powered by LLM orchestration.
- Context-aware answers with verified figures, trend analysis, and action recommendations.
- Server-side usage credit metering per query.

### 3. 🧹 Automated Data Pipelines & Quality Center
- High-performance CSV & tabular dataset import with automated type inference.
- Anomaly scoring, duplicate detection, and missing value cleaning workflows.
- Audit history logging for all dataset imports.

### 4. 🏢 Multi-Tenant Workspaces & RBAC
- Enterprise organization switching and team collaboration.
- Role-Based Access Control (Owner, Admin, Manager, Analyst, Viewer).
- Secure email invitations and member management.

### 5. 💳 Stripe Billing & Tier Quotas
- Subscription management via Stripe Checkout and Customer Portal.
- Real-time webhook listener (`/api/stripe/webhook`) for automatic entitlement provisioning.
- Server-enforced tier quotas (Free, Pro, Enterprise).

### 6. 🔒 Enterprise Security & Governance
- Supabase PostgreSQL Row Level Security (RLS) policies.
- Audit logging for administrative events.
- Developer REST API and API Key management (`/docs/api`).
- Self-service data export and GDPR-compliant account deletion workflows.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend** | Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion |
| **Icons & Charts** | Lucide React, Recharts |
| **Backend / API** | Next.js Edge & Node API Routes, Python FastAPI (`/backend`) |
| **Database & Auth** | Supabase (PostgreSQL with RLS), Supabase Auth |
| **Payments** | Stripe API, Stripe Webhooks |
| **Testing** | Vitest, React Testing Library, JSDOM |

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js `18.18.0` or higher
- npm or pnpm
- (Optional) Python `3.10+` for running the standalone Python analytics service

### 2. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/your-org/insightflow-ai.git
cd insightflow-ai
npm install
```

### 3. Environment Configuration
Copy the `.env.example` file to `.env.local` and populate your credentials:
```bash
cp .env.example .env.local
```

Key environment variables:
```env
DATABASE_URL="postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres"
NEXT_PUBLIC_SUPABASE_URL="https://[PROJECT-REF].supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="[YOUR-ANON-KEY]"
AI_API_KEY="[YOUR-AI-API-KEY]"
STRIPE_SECRET_KEY="sk_test_[YOUR-KEY]"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_[YOUR-KEY]"
```

### 4. Database Setup
Execute the SQL schema in your Supabase SQL Editor:
- Navigate to [`database/schema.sql`](file:///f:/Ai-intelligent-/database/schema.sql)
- Run the queries to create all tables, indexes, and RLS security policies.

### 5. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

---

## 🧪 Testing

Run the automated Vitest unit & integration test suite:
```bash
npm test
```

Build and validate the production bundle:
```bash
npm run build
```

---

## 🚢 Deployment Guide

### Deploying to Vercel (Recommended for Next.js)
1. Push your code to GitHub / GitLab.
2. Import the project into [Vercel](https://vercel.com).
3. Set the Framework Preset to **Next.js**.
4. Configure all environment variables in Vercel Project Settings (from `.env.example`).
5. Click **Deploy**.

### Stripe Webhook Configuration for Production
In the [Stripe Dashboard](https://dashboard.stripe.com/webhooks):
1. Add an endpoint pointing to `https://your-domain.com/api/stripe/webhook`.
2. Subscribe to events:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
3. Copy the Webhook Signing Secret (`whsec_...`) and add it to your environment variables as `STRIPE_WEBHOOK_SECRET`.

---

## 📁 Project Structure

```
insightflow-ai/
├── backend/               # Optional Python FastAPI analytics engine
│   ├── analytics_engine.py
│   ├── main.py
│   └── requirements.txt
├── database/              # Supabase PostgreSQL schema & RLS policies
│   └── schema.sql
├── docs/                  # Architecture & feature audit documents
│   └── audits/
├── src/
│   ├── app/               # Next.js App Router (39 pages & API routes)
│   │   ├── (auth)/        # Login, Signup, Forgot/Reset Password
│   │   ├── admin/         # Super Admin Governance
│   │   ├── analytics/     # In-depth Analytics & Funnels
│   │   ├── api/           # Chat, Stripe, Workspace, User APIs
│   │   ├── billing/       # Subscription & Invoices
│   │   ├── chat/          # Conversational BI Assistant
│   │   ├── dashboard/     # Executive Overview
│   │   ├── data-quality/  # Anomaly & Quality Scores
│   │   ├── docs/api/      # Developer API Documentation
│   │   ├── forecasting/   # Predictive Modeling
│   │   ├── import/        # CSV Pipeline & History
│   │   ├── onboarding/    # Multi-step Configuration Wizard
│   │   ├── reports/       # Report Builder & Scheduler
│   │   ├── settings/      # Profile, Security, API Keys, Audit Logs
│   │   └── workspace/     # Organization Switching & RBAC
│   ├── components/        # Reusable UI & Layout Components
│   ├── context/           # React Context (Auth, Theme, Workspace)
│   ├── lib/               # Utility functions & quota enforcement
│   └── types/             # TypeScript definitions
├── tests/                 # Unit & integration test suites
├── .env.example           # Environment template
├── .gitignore             # Git ignore patterns
└── package.json           # Dependencies and scripts
```

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).
