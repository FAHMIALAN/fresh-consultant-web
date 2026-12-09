"use client";

import React, { useState } from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";
import type { FormattedCurriculumGroup } from "@/controllers/course.controller";
import { cn } from "@/lib/utils";

interface ModuleAccordionProps {
  curriculum: FormattedCurriculumGroup[];
}

export function ModuleAccordion({ curriculum }: ModuleAccordionProps) {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const group of curriculum) {
      initial[group.code] = true;
    }
    return initial;
  });

  const toggleGroup = (code: string) => {
    setOpenGroups((prev) => ({
      ...prev,
      [code]: !prev[code],
    }));
  };

  if (curriculum.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-500">
        Silabus modul pelatihan akan disampaikan secara rinci pada sesi
        pembekalan.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {curriculum.map((group) => {
        const isOpen = openGroups[group.code] ?? true;

        return (
          <div
            key={group.code}
            className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F8FAFC] transition-colors"
          >
            <button
              type="button"
              onClick={() => toggleGroup(group.code)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 bg-slate-100/75 px-5 py-4 text-left transition-colors hover:bg-brand-soft/70"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-slate-900 sm:text-base">
                  {group.label}
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-brand-primary ring-1 ring-blue-100">
                  {group.items.length} Materi
                </span>
              </div>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 text-slate-600 transition-transform duration-200",
                  isOpen && "rotate-180 text-brand-primary"
                )}
              />
            </button>

            <div
              className={cn(
                "grid transition-all duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <ul className="divide-y divide-slate-200/70 bg-white/70 px-5 py-1">
                  {group.items.map((item, idx) => (
                    <li
                      key={`${group.code}-${idx}`}
                      className="flex items-start gap-3 py-3.5 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
