"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { DataProvider } from "@/context/DataContext";
import { usePathname, useRouter } from "next/navigation";

function RouteGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const isPublic =
      pathname === "/" ||
      pathname?.startsWith("/auth/") ||
      pathname?.startsWith("/help") ||
      pathname?.startsWith("/status") ||
      pathname?.startsWith("/privacy") ||
      pathname?.startsWith("/terms") ||
      pathname?.startsWith("/docs");

    if (!isAuthenticated && !isPublic) {
      router.push("/auth/login");
    } else if (isAuthenticated && pathname?.startsWith("/auth/")) {
      router.push("/dashboard");
    } else {
      setCheckingAuth(false);
    }
  }, [isAuthenticated, pathname, router]);

  if (checkingAuth) {
    const isPublic =
      pathname === "/" ||
      pathname?.startsWith("/auth/") ||
      pathname?.startsWith("/help") ||
      pathname?.startsWith("/status") ||
      pathname?.startsWith("/privacy") ||
      pathname?.startsWith("/terms") ||
      pathname?.startsWith("/docs");

    if (!isAuthenticated && !isPublic) {
      return (
        <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-400">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent mb-4"></div>
          <span className="text-xs font-semibold tracking-wide">Verifying secure session...</span>
        </div>
      );
    }
  }

  return <>{children}</>;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const isLandingPage = pathname === "/";
  const isAuthPage = pathname ? pathname.startsWith("/auth") : false;

  // Close mobile sidebar on route changes
  useEffect(() => {
    setMobileSidebarOpen(false);
  }, [pathname]);

  return (
    <AuthProvider>
      <DataProvider>
        <RouteGuard>
          {isLandingPage || isAuthPage ? (
            <main className="min-h-screen">
              {children}
            </main>
          ) : (
            <div className="min-h-screen flex flex-col">
              <Navbar 
                onOpenCommandPalette={() => setCommandPaletteOpen(true)} 
                onToggleMobileNav={() => setMobileSidebarOpen(!mobileSidebarOpen)}
                mobileNavOpen={mobileSidebarOpen}
              />
              <div className="flex flex-1 relative">
                <Sidebar 
                  mobileOpen={mobileSidebarOpen} 
                  onCloseMobile={() => setMobileSidebarOpen(false)} 
                />
                <main className="flex-1 p-3 sm:p-4 md:p-8 max-w-7xl mx-auto w-full overflow-x-hidden min-w-0">
                  {children}
                </main>
              </div>
              <CommandPalette
                isOpen={commandPaletteOpen}
                onClose={() => setCommandPaletteOpen(false)}
              />
            </div>
          )}
        </RouteGuard>
      </DataProvider>
    </AuthProvider>
  );
}
