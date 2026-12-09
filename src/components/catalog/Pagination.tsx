"use client";

import React, { useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  paramKey: "certPage" | "nonCertPage";
  sectionId: string;
}

export function Pagination({
  currentPage,
  totalPages,
  paramKey,
  sectionId,
}: PaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  if (totalPages <= 1) {
    return null;
  }

  const goToPage = (targetPage: number) => {
    if (targetPage < 1 || targetPage > totalPages || targetPage === currentPage) {
      return;
    }

    const params = new URLSearchParams(searchParams.toString());
    if (targetPage === 1) {
      params.delete(paramKey);
    } else {
      params.set(paramKey, String(targetPage));
    }

    const qs = params.toString();
    startTransition(() => {
      router.push(qs ? `/pelatihan?${qs}` : "/pelatihan", { scroll: false });
    });

    const el = document.getElementById(sectionId);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label={`Navigasi halaman ${sectionId}`}
      className={cn(
        "mt-10 flex items-center justify-center gap-2 transition-opacity",
        isPending && "opacity-60"
      )}
    >
      <button
        type="button"
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage <= 1 || isPending}
        aria-label="Halaman sebelumnya"
        className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-white shadow-xs transition-colors hover:bg-brand-primary-hover disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {pages.map((pageNumber) => {
        const isActive = pageNumber === currentPage;
        return (
          <button
            key={pageNumber}
            type="button"
            onClick={() => goToPage(pageNumber)}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-all",
              isActive
                ? "bg-brand-primary text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-600 hover:border-brand-primary hover:text-brand-primary"
            )}
          >
            {pageNumber}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage >= totalPages || isPending}
        aria-label="Halaman berikutnya"
        className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-white shadow-xs transition-colors hover:bg-brand-primary-hover disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
