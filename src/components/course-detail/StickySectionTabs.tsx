"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const DETAIL_TABS = [
  { id: "deskripsi", label: "Deskripsi" },
  { id: "kurikulum", label: "Kurikulum" },
  { id: "persyaratan", label: "Persyaratan" },
  { id: "fasilitas", label: "Fasilitas" },
  { id: "jadwal", label: "Tempat & Jadwal" },
  { id: "review", label: "Review" },
] as const;

export type DetailTabId = (typeof DETAIL_TABS)[number]["id"];

export function StickySectionTabs() {
  const [activeTab, setActiveTab] = useState<DetailTabId>("deskripsi");

  useEffect(() => {
    const handleScroll = () => {
      const scrollAnchor = window.scrollY + 185;
      let current: DetailTabId = "deskripsi";

      for (const tab of DETAIL_TABS) {
        const section = document.getElementById(tab.id);
        if (section && section.offsetTop <= scrollAnchor) {
          current = tab.id;
        }
      }

      setActiveTab(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleTabClick = (tabId: DetailTabId) => {
    setActiveTab(tabId);
    const target = document.getElementById(tabId);
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 148;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  return (
    <div className="sticky top-20 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Navigasi Bagian Detail Pelatihan"
          className="-mb-px flex items-center gap-6 overflow-x-auto no-scrollbar sm:gap-8"
        >
          {DETAIL_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabClick(tab.id)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative shrink-0 border-b-2 py-4 text-sm font-semibold whitespace-nowrap transition-colors",
                  isActive
                    ? "border-brand-primary text-brand-primary"
                    : "border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
