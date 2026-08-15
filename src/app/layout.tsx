import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";
import CookieConsent from "@/components/ui/CookieConsent";

export const metadata: Metadata = {
  title: "InsightFlow AI | Business Intelligence SaaS Platform",
  description: "Production-grade AI Business Intelligence Assistant for SMBs with predictive analytics, natural language query, automated data cleaning, and forecasting.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="h-full font-sans antialiased bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-slate-100 selection:bg-blue-500/20">
        <AppShell>{children}</AppShell>
        <CookieConsent />
      </body>
    </html>
  );
}
