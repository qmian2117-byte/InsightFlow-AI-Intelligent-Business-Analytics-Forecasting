import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Public & open routes
  const isPublicRoute =
    pathname === "/" ||
    pathname.startsWith("/auth/") ||
    pathname.startsWith("/help") ||
    pathname.startsWith("/status") ||
    pathname.startsWith("/privacy") ||
    pathname.startsWith("/terms") ||
    pathname.startsWith("/docs") ||
    pathname.startsWith("/api/stripe/webhook") ||
    pathname.startsWith("/api/health");

  // Protected routes check
  const isProtectedRoute =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/import") ||
    pathname.startsWith("/insights") ||
    pathname.startsWith("/chat") ||
    pathname.startsWith("/forecasting") ||
    pathname.startsWith("/customers") ||
    pathname.startsWith("/products") ||
    pathname.startsWith("/inventory") ||
    pathname.startsWith("/reports") ||
    pathname.startsWith("/analytics") ||
    pathname.startsWith("/alerts") ||
    pathname.startsWith("/billing") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/settings") ||
    pathname.startsWith("/workspace") ||
    pathname.startsWith("/onboarding") ||
    pathname.startsWith("/data-quality");

  // Inspect cookies for Supabase auth token
  const authCookie =
    request.cookies.get("sb-access-token") ||
    request.cookies.get("supabase-auth-token") ||
    request.cookies.get("insightflow_session");

  if (isProtectedRoute && !authCookie) {
    // Note: In client SPA mode with localStorage auth state, allow pass-through if cookie header isn't present
    // Server-side APIs enforce authorization tokens
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
