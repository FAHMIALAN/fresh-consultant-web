import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import { Footer, Navbar } from "@/components/layout";
import { ToastProvider } from "@/components/ui";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FRESH Consultant | Pelatihan & Sertifikasi K3 Resmi Kemnaker RI",
  description:
    "Platform pelatihan dan sertifikasi K3 resmi PT FRESH GALANG MANDIRI (PJK3 Kemnaker RI, ALPK3 Indonesia, tersertifikasi ISO 9001 & ISO 45001).",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-brand-surface text-slate-900">
        <ToastProvider>
          <Suspense
            fallback={
              <header className="sticky top-0 z-50 h-20 border-b border-slate-100 bg-white/95 backdrop-blur-md" />
            }
          >
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
