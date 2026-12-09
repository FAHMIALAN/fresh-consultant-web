"use client";

import React, { useEffect, useRef, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, Loader2, RotateCcw, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterBarProps {
  categories: string[];
  locations: string[];
}

const METHOD_OPTIONS = [
  { label: "Metode", value: "" },
  { label: "Online", value: "ONLINE" },
  { label: "Offline", value: "OFFLINE" },
  { label: "Hybrid", value: "HYBRID" },
];

const CERT_OPTIONS = [
  { label: "Sertifikasi", value: "" },
  { label: "Sertifikasi", value: "SERTIFIKASI" },
  { label: "Non Sertifikasi", value: "NON_SERTIFIKASI" },
];

const SORT_OPTIONS = [
  { label: "Urutkan: Terpopuler", value: "popular" },
  { label: "Urutkan: Terbaru", value: "newest" },
  { label: "Urutkan: A - Z", value: "az" },
];

export function FilterBar({ categories, locations }: FilterBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentQ = searchParams.get("q") ?? "";
  const currentCategory = searchParams.get("category") ?? "";
  const currentMethod = searchParams.get("method") ?? "";
  const currentCert = searchParams.get("cert") ?? "";
  const currentLocation = searchParams.get("location") ?? "";
  const currentSort = searchParams.get("sort") ?? "popular";

  const [searchText, setSearchText] = useState(currentQ);
  const debounceRef = useRef<number | null>(null);

  // Sync jika URL q berubah dari luar (misal Reset atau Quick Search Modal)
  const prevUrlQ = useRef(currentQ);
  useEffect(() => {
    if (prevUrlQ.current !== currentQ) {
      prevUrlQ.current = currentQ;
      const id = window.setTimeout(() => setSearchText(currentQ), 0);
      return () => window.clearTimeout(id);
    }
  }, [currentQ]);

  const updateParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    for (const [key, value] of Object.entries(updates)) {
      if (!value || value === "Semua") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }

    // Reset pagination saat filter/pencarian berubah
    params.delete("certPage");
    params.delete("nonCertPage");

    const qs = params.toString();
    startTransition(() => {
      router.push(qs ? `/pelatihan?${qs}` : "/pelatihan", { scroll: false });
    });
  };

  const handleSearchInputChange = (value: string) => {
    setSearchText(value);
    if (debounceRef.current) {
      window.clearTimeout(debounceRef.current);
    }
    debounceRef.current = window.setTimeout(() => {
      updateParams({ q: value.trim() || null });
    }, 350);
  };

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (debounceRef.current) {
      window.clearTimeout(debounceRef.current);
    }
    updateParams({ q: searchText.trim() || null });
  };

  const handleResetFilters = () => {
    if (debounceRef.current) {
      window.clearTimeout(debounceRef.current);
    }
    setSearchText("");
    startTransition(() => {
      router.push("/pelatihan", { scroll: false });
    });
  };

  const hasActiveFilters = Boolean(
    currentQ ||
      currentCategory ||
      currentMethod ||
      currentCert ||
      currentLocation ||
      (currentSort && currentSort !== "popular")
  );

  return (
    <section
      aria-label="Pencarian dan Filter Pelatihan"
      className="bg-white pt-8 pb-6 sm:pt-10 sm:pb-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Baris 1: Kolom Pencarian + Tombol Cari Pelatihan */}
        <form
          onSubmit={handleSearchSubmit}
          className="flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => handleSearchInputChange(e.target.value)}
              placeholder="Cari pelatihan atau kompetensi..."
              aria-label="Cari pelatihan atau kompetensi"
              className="w-full rounded-full border border-slate-200 bg-white py-3 pr-10 pl-11 text-sm text-slate-900 shadow-2xs transition-colors placeholder:text-slate-400 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15 focus:outline-none"
            />
            {searchText ? (
              <button
                type="button"
                onClick={() => {
                  setSearchText("");
                  updateParams({ q: null });
                }}
                aria-label="Hapus pencarian"
                className="absolute top-1/2 right-3.5 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-primary px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-primary-hover disabled:opacity-70"
          >
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : null}
            Cari Pelatihan
          </button>
        </form>

        {/* Baris 2: 5 Dropdown Filter + Tombol Reset Filter */}
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          {/* Kategori */}
          <div className="relative">
            <select
              aria-label="Filter Kategori"
              value={currentCategory}
              onChange={(e) => updateParams({ category: e.target.value })}
              className={cn(
                "appearance-none rounded-full border bg-white py-2 pr-9 pl-4 text-xs font-medium transition-colors focus:border-brand-primary focus:outline-none sm:text-sm",
                currentCategory
                  ? "border-brand-primary bg-brand-soft/60 text-brand-primary"
                  : "border-slate-200 text-slate-700 hover:border-slate-300"
              )}
            >
              <option value="">Kategori: Semua</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          </div>

          {/* Metode */}
          <div className="relative">
            <select
              aria-label="Filter Metode"
              value={currentMethod}
              onChange={(e) => updateParams({ method: e.target.value })}
              className={cn(
                "appearance-none rounded-full border bg-white py-2 pr-9 pl-4 text-xs font-medium transition-colors focus:border-brand-primary focus:outline-none sm:text-sm",
                currentMethod
                  ? "border-brand-primary bg-brand-soft/60 text-brand-primary"
                  : "border-slate-200 text-slate-700 hover:border-slate-300"
              )}
            >
              {METHOD_OPTIONS.map((opt) => (
                <option key={opt.value || "all"} value={opt.value}>
                  {opt.value ? opt.label : "Metode: Semua"}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          </div>

          {/* Sertifikasi */}
          <div className="relative">
            <select
              aria-label="Filter Sertifikasi"
              value={currentCert}
              onChange={(e) => updateParams({ cert: e.target.value })}
              className={cn(
                "appearance-none rounded-full border bg-white py-2 pr-9 pl-4 text-xs font-medium transition-colors focus:border-brand-primary focus:outline-none sm:text-sm",
                currentCert
                  ? "border-brand-primary bg-brand-soft/60 text-brand-primary"
                  : "border-slate-200 text-slate-700 hover:border-slate-300"
              )}
            >
              {CERT_OPTIONS.map((opt) => (
                <option key={opt.value || "all"} value={opt.value}>
                  {opt.value ? opt.label : "Sertifikasi: Semua"}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          </div>

          {/* Lokasi */}
          <div className="relative">
            <select
              aria-label="Filter Lokasi"
              value={currentLocation}
              onChange={(e) => updateParams({ location: e.target.value })}
              className={cn(
                "appearance-none rounded-full border bg-white py-2 pr-9 pl-4 text-xs font-medium transition-colors focus:border-brand-primary focus:outline-none sm:text-sm",
                currentLocation
                  ? "border-brand-primary bg-brand-soft/60 text-brand-primary"
                  : "border-slate-200 text-slate-700 hover:border-slate-300"
              )}
            >
              <option value="">Lokasi: Semua</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          </div>

          {/* Urutan */}
          <div className="relative">
            <select
              aria-label="Urutkan Pelatihan"
              value={currentSort}
              onChange={(e) => updateParams({ sort: e.target.value })}
              className={cn(
                "appearance-none rounded-full border bg-white py-2 pr-9 pl-4 text-xs font-medium transition-colors focus:border-brand-primary focus:outline-none sm:text-sm",
                currentSort !== "popular"
                  ? "border-brand-primary bg-brand-soft/60 text-brand-primary"
                  : "border-slate-200 text-slate-700 hover:border-slate-300"
              )}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          </div>

          {/* Tombol Reset Filter */}
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 sm:text-sm"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filter
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
