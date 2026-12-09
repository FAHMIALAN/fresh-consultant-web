"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  ClipboardList,
  Loader2,
  MapPin,
  Menu,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { FreshLogo } from "./FreshLogo";
import { quickSearchCoursesAction } from "@/actions/course.actions";
import type { FormattedCourseCard } from "@/controllers/course.controller";
import { cn } from "@/lib/utils";

const PELATIHAN_MENU = [
  {
    label: "Katalog Program Pelatihan",
    description: "Telusuri seluruh pelatihan Sertifikasi Kemnaker, BNSP & Non-Sertifikasi",
    href: "/pelatihan",
    icon: BookOpen,
  },
  {
    label: "Pembinaan TKBT Tingkat 2",
    description: "Program unggulan Tenaga Kerja Bangunan Tinggi resmi Kemnaker RI",
    href: "/pelatihan/pembinaan-sertifikasi-tkbt-tingkat-2",
    icon: ShieldCheck,
  },
  {
    label: "Pendaftaran Bertahap (3 Langkah)",
    description: "Formulir pengajuan In-House Training & pendaftaran delegasi korporat",
    href: "/pendaftaran",
    icon: ClipboardList,
  },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobilePelatihanOpen, setMobilePelatihanOpen] = useState(true);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<FormattedCourseCard[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Tutup dropdown saat klik di luar
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Shortcut Escape & kunci scroll saat modal pencarian atau drawer mobile terbuka
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      document.body.style.overflow = "hidden";
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    } else if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [searchOpen, mobileMenuOpen]);

  // Pencarian langsung dengan jeda di modal pencarian cepat melalui Server Action
  useEffect(() => {
    if (!searchOpen) return;

    let cancelled = false;

    const timer = window.setTimeout(async () => {
      if (cancelled) return;
      setIsSearching(true);
      try {
        const results = await quickSearchCoursesAction(searchQuery);
        if (!cancelled) {
          setSearchResults(results);
        }
      } finally {
        if (!cancelled) {
          setIsSearching(false);
        }
      }
    }, 220);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [searchQuery, searchOpen]);

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    router.push(
      trimmed ? `/pelatihan?q=${encodeURIComponent(trimmed)}` : "/pelatihan"
    );
  };

  const isBerandaActive = pathname === "/" || pathname === "/pelatihan";
  const isPelatihanActive =
    pathname.startsWith("/pelatihan") || pathname.startsWith("/pendaftaran");

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Kiri: Logo + Navigasi Desktop */}
          <div className="flex items-center gap-8 lg:gap-10">
            <Link
              href="/"
              className="shrink-0 transition-opacity hover:opacity-90"
              aria-label="Beranda FRESH Consultant"
            >
              <FreshLogo variant="color" />
            </Link>

            <nav
              aria-label="Navigasi Utama"
              className="hidden items-center gap-6 lg:flex xl:gap-7"
            >
              <Link
                href="/pelatihan"
                className={cn(
                  "text-sm font-medium transition-colors hover:text-brand-primary",
                  isBerandaActive
                    ? "font-semibold text-brand-primary"
                    : "text-slate-800"
                )}
              >
                Beranda
              </Link>

              <Link
                href="/tentang-kami"
                className={cn(
                  "text-sm font-medium transition-colors hover:text-brand-primary",
                  pathname === "/tentang-kami"
                    ? "font-semibold text-brand-primary"
                    : "text-slate-800"
                )}
              >
                Tentang Kami
              </Link>

              {/* Dropdown Pelatihan */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <div className="inline-flex items-center gap-0.5 py-2">
                  <Link
                    href="/pelatihan"
                    onClick={() => setDropdownOpen(false)}
                    className={cn(
                      "text-sm font-medium transition-colors hover:text-brand-primary",
                      isPelatihanActive
                        ? "font-semibold text-brand-primary"
                        : "text-slate-800"
                    )}
                  >
                    Pelatihan
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    aria-label="Buka submenu Pelatihan"
                    className={cn(
                      "rounded p-0.5 transition-colors hover:text-brand-primary",
                      isPelatihanActive ? "text-brand-primary" : "text-slate-600"
                    )}
                  >
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        dropdownOpen && "rotate-180"
                      )}
                    />
                  </button>
                </div>

                {dropdownOpen ? (
                  <div
                    role="menu"
                    className="animate-dropdown-in absolute top-full left-0 z-50 w-80 pt-2"
                  >
                    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 shadow-xl shadow-slate-900/10">
                      {PELATIHAN_MENU.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            role="menuitem"
                            onClick={() => setDropdownOpen(false)}
                            className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-brand-soft/80"
                          >
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-slate-900 group-hover:text-brand-primary">
                                {item.label}
                              </p>
                              <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                                {item.description}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>

              <Link
                href="/artikel"
                className={cn(
                  "text-sm font-medium transition-colors hover:text-brand-primary",
                  pathname === "/artikel"
                    ? "font-semibold text-brand-primary"
                    : "text-slate-800"
                )}
              >
                Artikel
              </Link>

              <Link
                href="/aktivitas"
                className={cn(
                  "text-sm font-medium transition-colors hover:text-brand-primary",
                  pathname === "/aktivitas"
                    ? "font-semibold text-brand-primary"
                    : "text-slate-800"
                )}
              >
                Aktivitas
              </Link>

              <Link
                href="/kontak"
                className={cn(
                  "text-sm font-medium transition-colors hover:text-brand-primary",
                  pathname === "/kontak"
                    ? "font-semibold text-brand-primary"
                    : "text-slate-800"
                )}
              >
                Kontak
              </Link>
            </nav>
          </div>

          {/* Kanan: Tombol Search + CTA Hubungi Kami + Hamburger Mobile */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cari program pelatihan"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-all hover:border-brand-primary hover:bg-brand-soft/60 hover:text-brand-primary"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              href="/pendaftaran"
              className="hidden items-center justify-center rounded-full bg-brand-primary px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-primary-hover hover:shadow-md active:translate-y-0 sm:inline-flex"
            >
              Hubungi Kami
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu navigasi"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-brand-primary hover:text-brand-primary lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Menu Samping Navigasi Mobile */}
      {mobileMenuOpen ? (
        <div
          className="fixed inset-0 z-[70] bg-slate-950/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="animate-drawer-in ml-auto flex h-full w-full max-w-xs flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="FRESH Consultant"
              >
                <FreshLogo variant="color" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Tutup menu"
                className="rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-5">
              <Link
                href="/pelatihan"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block rounded-xl px-3.5 py-2.5 text-sm font-semibold hover:bg-brand-soft hover:text-brand-primary",
                  isBerandaActive
                    ? "bg-brand-soft text-brand-primary"
                    : "text-slate-800"
                )}
              >
                Beranda
              </Link>

              <Link
                href="/tentang-kami"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block rounded-xl px-3.5 py-2.5 text-sm font-medium hover:bg-brand-soft hover:text-brand-primary",
                  pathname === "/tentang-kami"
                    ? "bg-brand-soft font-semibold text-brand-primary"
                    : "text-slate-700"
                )}
              >
                Tentang Kami
              </Link>

              {/* Accordion Pelatihan */}
              <div className="rounded-xl bg-slate-50/70">
                <button
                  type="button"
                  onClick={() => setMobilePelatihanOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-brand-primary"
                >
                  Pelatihan
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      mobilePelatihanOpen && "rotate-180"
                    )}
                  />
                </button>
                {mobilePelatihanOpen ? (
                  <div className="space-y-1 px-2 pb-2.5">
                    {PELATIHAN_MENU.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-white hover:text-brand-primary"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>

              <Link
                href="/artikel"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block rounded-xl px-3.5 py-2.5 text-sm font-medium hover:bg-brand-soft hover:text-brand-primary",
                  pathname === "/artikel"
                    ? "bg-brand-soft font-semibold text-brand-primary"
                    : "text-slate-700"
                )}
              >
                Artikel
              </Link>

              <Link
                href="/aktivitas"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block rounded-xl px-3.5 py-2.5 text-sm font-medium hover:bg-brand-soft hover:text-brand-primary",
                  pathname === "/aktivitas"
                    ? "bg-brand-soft font-semibold text-brand-primary"
                    : "text-slate-700"
                )}
              >
                Aktivitas
              </Link>

              <Link
                href="/kontak"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block rounded-xl px-3.5 py-2.5 text-sm font-medium hover:bg-brand-soft hover:text-brand-primary",
                  pathname === "/kontak"
                    ? "bg-brand-soft font-semibold text-brand-primary"
                    : "text-slate-700"
                )}
              >
                Kontak
              </Link>
            </nav>

            <div className="border-t border-slate-100 p-4">
              <Link
                href="/pendaftaran"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-brand-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-hover"
              >
                Hubungi Kami
              </Link>
            </div>
          </aside>
        </div>
      ) : null}

      {/* Modal Pencarian Cepat */}
      {searchOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pencarian Cepat Pelatihan"
          className="fixed inset-0 z-[80] flex items-start justify-center bg-slate-950/60 px-4 pt-16 backdrop-blur-sm sm:pt-24"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="animate-modal-in w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-3 border-b border-slate-100 px-5 py-4"
            >
              <Search className="h-5 w-5 shrink-0 text-brand-primary" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari pelatihan K3, sertifikasi Kemnaker, TKBT, Forklift, ISO..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                  aria-label="Hapus kata kunci"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-500 hover:bg-slate-50"
              >
                ESC
              </button>
            </form>

            <div className="max-h-[60vh] overflow-y-auto p-4">
              <div className="mb-3 flex items-center justify-between px-1">
                <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  {searchQuery.trim()
                    ? `Hasil Pencarian "${searchQuery.trim()}"`
                    : "Program Pelatihan Populer"}
                </p>
                {isSearching ? (
                  <span className="inline-flex items-center gap-1.5 text-xs text-brand-primary">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Mencari...
                  </span>
                ) : null}
              </div>

              {!isSearching && searchResults.length === 0 ? (
                <div className="rounded-2xl bg-slate-50 px-6 py-10 text-center">
                  <p className="text-sm font-semibold text-slate-800">
                    Program pelatihan tidak ditemukan
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Coba kata kunci lain atau ajukan kebutuhan pelatihan khusus
                    melalui form pendaftaran bertahap.
                  </p>
                  <Link
                    href="/pendaftaran"
                    onClick={() => setSearchOpen(false)}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-5 py-2 text-xs font-semibold text-white hover:bg-brand-primary-hover"
                  >
                    Ajukan In-House Training
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-2">
                  {searchResults.map((course) => (
                    <Link
                      key={course.id}
                      href={`/pelatihan/${course.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-transparent p-3 transition-all hover:border-blue-100 hover:bg-brand-soft/60"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex rounded-full bg-brand-primary px-2.5 py-0.5 text-[10px] font-semibold text-white">
                            {course.methodLabel}
                          </span>
                          <span className="text-[11px] font-medium text-slate-500">
                            {course.category}
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                            <MapPin className="h-3 w-3" />
                            {course.location}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-sm font-semibold text-slate-900 group-hover:text-brand-primary">
                          {course.title}
                        </p>
                        <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-500">
                          <Calendar className="h-3 w-3" />
                          Jadwal terdekat: {course.nextScheduleDate}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-primary" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-5 py-3">
              <span className="text-xs text-slate-500">
                Tekan <kbd className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] ring-1 ring-slate-200">Enter</kbd> untuk melihat hasil lengkap di katalog
              </span>
              <button
                type="button"
                onClick={handleSearchSubmit}
                className="text-xs font-semibold text-brand-primary hover:text-brand-primary-hover"
              >
                Lihat Semua di Katalog →
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
