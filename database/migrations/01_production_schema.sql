-- =========================================================
-- INSIGHTFLOW AI — PRODUCTION SCHEMA MIGRATION (01_production_schema.sql)
-- =========================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. USER PROFILES
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name VARCHAR(255),
    avatar_url TEXT,
    phone VARCHAR(50),
    timezone VARCHAR(100) DEFAULT 'UTC',
    country VARCHAR(100) DEFAULT 'United States',
    language VARCHAR(10) DEFAULT 'en',
    currency VARCHAR(10) DEFAULT 'USD',
    date_format VARCHAR(20) DEFAULT 'YYYY-MM-DD',
    two_factor_enabled BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. ONBOARDING STATUS
CREATE TABLE IF NOT EXISTS public.onboarding (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
    step INT DEFAULT 1,
    company_name VARCHAR(255),
    business_type VARCHAR(100),
    company_size VARCHAR(50),
    currency VARCHAR(10) DEFAULT 'USD',
    data_source_connected BOOLEAN DEFAULT FALSE,
    sample_data_imported BOOLEAN DEFAULT FALSE,
    first_dashboard_generated BOOLEAN DEFAULT FALSE,
    first_insight_generated BOOLEAN DEFAULT FALSE,
    completed BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. SUBSCRIPTIONS & STRIPE CUSTOMERS
CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID UNIQUE REFERENCES public.organizations(id) ON DELETE CASCADE,
    stripe_customer_id VARCHAR(255),
    stripe_subscription_id VARCHAR(255),
    plan VARCHAR(50) DEFAULT 'Free', -- Free, Starter, Business, Enterprise
    status VARCHAR(50) DEFAULT 'active', -- active, past_due, canceled, trialing, paused
    current_period_start TIMESTAMP WITH TIME ZONE,
    current_period_end TIMESTAMP WITH TIME ZONE,
    cancel_at_period_end BOOLEAN DEFAULT FALSE,
    payment_method_last4 VARCHAR(4),
    payment_method_brand VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. USAGE RECORDS (PER TENANT)
CREATE TABLE IF NOT EXISTS public.usage_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
    ai_queries_used INT DEFAULT 0,
    ai_queries_limit INT DEFAULT 100,
    rows_processed INT DEFAULT 0,
    rows_limit INT DEFAULT 50000,
    storage_bytes BIGINT DEFAULT 0,
    data_sources_count INT DEFAULT 0,
    reports_generated INT DEFAULT 0,
    team_members_count INT DEFAULT 1,
    period_start TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. DATA SOURCES / INTEGRATIONS
CREATE TABLE IF NOT EXISTS public.data_sources (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL, -- CSV, Excel, Google Sheets, PostgreSQL, MySQL, Shopify, WooCommerce, Stripe, REST API, Webhook
    status VARCHAR(50) DEFAULT 'connected', -- connected, syncing, error, disconnected
    config JSONB DEFAULT '{}'::jsonb,
    sync_schedule VARCHAR(50) DEFAULT 'daily',
    last_sync_at TIMESTAMP WITH TIME ZONE,
    last_error TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. IMPORT HISTORY
CREATE TABLE IF NOT EXISTS public.import_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    file_name VARCHAR(255) NOT NULL,
    source VARCHAR(50) DEFAULT 'CSV',
    row_count INT DEFAULT 0,
    status VARCHAR(50) DEFAULT 'success', -- success, warning, failed
    duration_ms INT DEFAULT 0,
    error_summary TEXT,
    warning_count INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. DATA QUALITY LOGS
CREATE TABLE IF NOT EXISTS public.data_quality_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
    quality_score INT DEFAULT 100,
    missing_values_count INT DEFAULT 0,
    duplicates_count INT DEFAULT 0,
    invalid_dates_count INT DEFAULT 0,
    outliers_count INT DEFAULT 0,
    anomalies_detected JSONB DEFAULT '[]'::jsonb,
    reviewed_at TIMESTAMP WITH TIME ZONE,
    reviewed_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. NOTIFICATIONS
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) DEFAULT 'info', -- info, success, warning, alert
    is_read BOOLEAN DEFAULT FALSE,
    link TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 9. API KEYS
CREATE TABLE IF NOT EXISTS public.api_keys (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    key_prefix VARCHAR(20) NOT NULL,
    hashed_key TEXT NOT NULL,
    permissions VARCHAR(50) DEFAULT 'read', -- read, write, admin
    expires_at TIMESTAMP WITH TIME ZONE,
    last_used_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 10. SAVED & SCHEDULED REPORTS
CREATE TABLE IF NOT EXISTS public.saved_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    chart_type VARCHAR(50) DEFAULT 'bar',
    query_config JSONB DEFAULT '{}'::jsonb,
    is_shared BOOLEAN DEFAULT FALSE,
    share_token VARCHAR(255),
    schedule VARCHAR(50) DEFAULT 'none', -- none, daily, weekly, monthly
    recipients TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 11. AUDIT LOGS
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    user_email VARCHAR(255),
    action VARCHAR(100) NOT NULL,
    target_resource VARCHAR(255),
    ip_address VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 12. FEATURE FLAGS
CREATE TABLE IF NOT EXISTS public.feature_flags (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    enabled BOOLEAN DEFAULT TRUE,
    target_plans TEXT[] DEFAULT ARRAY['Free', 'Starter', 'Business', 'Enterprise'],
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 13. SUPPORT TICKETS
CREATE TABLE IF NOT EXISTS public.support_tickets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    organization_id UUID REFERENCES public.organizations(id) ON DELETE SET NULL,
    subject VARCHAR(255) NOT NULL,
    category VARCHAR(100) DEFAULT 'General',
    priority VARCHAR(50) DEFAULT 'normal', -- low, normal, high, urgent
    status VARCHAR(50) DEFAULT 'open', -- open, in_progress, resolved, closed
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 14. SYSTEM STATUS SERVICES
CREATE TABLE IF NOT EXISTS public.system_status (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    service_name VARCHAR(100) UNIQUE NOT NULL,
    status VARCHAR(50) DEFAULT 'operational', -- operational, degraded, outage
    response_time_ms INT DEFAULT 45,
    last_check TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- =========================================================
-- ROW LEVEL SECURITY (RLS) ACTIVATION
-- =========================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onboarding ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usage_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.data_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.import_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.data_quality_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.api_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.support_tickets ENABLE ROW LEVEL SECURITY;

-- Tenant Isolation RLS Helpers & Policies
CREATE POLICY "Users can access their own profile" ON public.profiles
    FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users can access their onboarding" ON public.onboarding
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can access their notifications" ON public.notifications
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Tenant Isolation for Subscriptions" ON public.subscriptions
    FOR ALL USING (organization_id IN (SELECT organization_id FROM public.workspace_members WHERE user_id = auth.uid()));

CREATE POLICY "Tenant Isolation for Usage Records" ON public.usage_records
    FOR ALL USING (organization_id IN (SELECT organization_id FROM public.workspace_members WHERE user_id = auth.uid()));

CREATE POLICY "Tenant Isolation for Data Sources" ON public.data_sources
    FOR ALL USING (organization_id IN (SELECT organization_id FROM public.workspace_members WHERE user_id = auth.uid()));

CREATE POLICY "Tenant Isolation for Import History" ON public.import_history
    FOR ALL USING (organization_id IN (SELECT organization_id FROM public.workspace_members WHERE user_id = auth.uid()));

CREATE POLICY "Tenant Isolation for Data Quality" ON public.data_quality_logs
    FOR ALL USING (organization_id IN (SELECT organization_id FROM public.workspace_members WHERE user_id = auth.uid()));

CREATE POLICY "Tenant Isolation for Saved Reports" ON public.saved_reports
    FOR ALL USING (organization_id IN (SELECT organization_id FROM public.workspace_members WHERE user_id = auth.uid()));

CREATE POLICY "Tenant Isolation for Audit Logs" ON public.audit_logs
    FOR ALL USING (organization_id IN (SELECT organization_id FROM public.workspace_members WHERE user_id = auth.uid()));
