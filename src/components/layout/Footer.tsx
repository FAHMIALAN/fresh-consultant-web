import React from "react";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { FreshLogo } from "./FreshLogo";

const FOOTER_NAV_LINKS = [
  { label: "Beranda", href: "/pelatihan" },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Kontak", href: "/kontak" },
  { label: "Artikel", href: "/artikel" },
  { label: "Aktivitas", href: "/aktivitas" },
];

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        {/* Grid Utama Footer */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-10">
          {/* Kolom Kiri: Identitas, Alamat & Akreditasi */}
          <div className="md:col-span-6 lg:col-span-6">
            <Link
              href="/"
              className="inline-block transition-opacity hover:opacity-90"
              aria-label="FRESH Consultant"
            >
              <FreshLogo variant="white" />
            </Link>

            <h2 className="mt-6 text-sm font-bold tracking-wide text-white uppercase">
              PT FRESH GALANG MANDIRI
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-300">
              No. 41/B1, Perum Nitikan Jaya Residence Jl. Nitikan Baru,
              Sorosutan, Kec. Umbulharjo, Kota Yogyakarta, Daerah Istimewa
              Yogyakarta 55162
            </p>

            <div className="my-6 max-w-lg border-t border-white/10" />

            {/* Lencana Akreditasi ALPK3 & ISO */}
            <div className="flex flex-wrap items-start gap-8">
              <div>
                <p className="mb-2.5 text-xs font-medium text-slate-300">
                  Terdaftar di:
                </p>
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 shadow-sm">
                  {/* Emblem Roda Gigi & Daun ALPK3 */}
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="8"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeDasharray="3 2"
                      />
                      <path
                        d="M12 7v10M7 12h10"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <div className="leading-none">
                    <p className="text-[11px] font-extrabold tracking-tight text-red-600">
                      ALPK3
                    </p>
                    <p className="text-[9px] font-extrabold tracking-wide text-slate-900">
                      INDONESIA
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <p className="mb-2.5 text-xs font-medium text-slate-300">
                  Tersertifikasi:
                </p>
                <div className="flex items-center gap-2.5">
                  {/* Badge ISO 9001 */}
                  <div
                    className="flex h-11 w-11 flex-col items-center justify-center rounded-full bg-white text-center shadow-sm ring-2 ring-white/15"
                    title="Tersertifikasi ISO 9001:2015"
                  >
                    <span className="text-[6px] font-bold tracking-tight text-slate-500 uppercase">
                      CERTIFIED
                    </span>
                    <span className="text-[10px] leading-none font-black text-brand-navy">
                      ISO
                    </span>
                    <span className="text-[6px] font-bold text-slate-700">
                      9001:2015
                    </span>
                  </div>
                  {/* Badge ISO 45001 */}
                  <div
                    className="flex h-11 w-11 flex-col items-center justify-center rounded-full bg-white text-center shadow-sm ring-2 ring-white/15"
                    title="Tersertifikasi ISO 45001:2018"
                  >
                    <span className="text-[6px] font-bold tracking-tight text-slate-500 uppercase">
                      CERTIFIED
                    </span>
                    <span className="text-[10px] leading-none font-black text-brand-navy">
                      ISO
                    </span>
                    <span className="text-[6px] font-bold text-slate-700">
                      45001:2018
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Kolom Tengah: Navigasi */}
          <div className="md:col-span-3 lg:col-span-3 lg:pl-8">
            <h3 className="text-sm font-medium text-slate-400">Navigasi</h3>
            <ul className="mt-5 space-y-3.5">
              {FOOTER_NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-200 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom Kanan: Butuh Bantuan? */}
          <div className="md:col-span-3 lg:col-span-3">
            <h3 className="text-sm font-medium text-slate-400">
              Butuh bantuan?
            </h3>

            <div className="mt-5 space-y-4">
              <a
                href="tel:+622744221986"
                className="group flex items-start gap-3.5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1C5BA6] text-white transition-colors group-hover:bg-brand-accent">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-slate-300">Kontak</p>
                  <p className="mt-0.5 text-sm font-medium text-white group-hover:underline">
                    (0274) 422-1986
                  </p>
                </div>
              </a>

              <a
                href="mailto:fresh_consultant@yahoo.com"
                className="group flex items-start gap-3.5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1C5BA6] text-white transition-colors group-hover:bg-brand-accent">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-slate-300">Email</p>
                  <p className="mt-0.5 break-all text-sm font-medium text-white group-hover:underline">
                    fresh_consultant@yahoo.com
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Baris Hak Cipta & Ikon Media Sosial */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <div className="flex flex-col items-center gap-1 text-center text-xs text-slate-400 sm:items-start sm:text-left">
            <p>Copyright 2026. PT FRESH GALANG MANDIRI</p>
            <p>
              Dibuat oleh{" "}
              <a
                href="mailto:fahmialandevops@gmail.com"
                className="font-medium text-slate-300 transition-colors hover:text-white hover:underline"
              >
                fahmialandevops@gmail.com
              </a>
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn FRESH Consultant"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1C5BA6] text-white transition-all hover:-translate-y-0.5 hover:bg-brand-accent"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram FRESH Consultant"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1C5BA6] text-white transition-all hover:-translate-y-0.5 hover:bg-brand-accent"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook FRESH Consultant"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1C5BA6] text-white transition-all hover:-translate-y-0.5 hover:bg-brand-accent"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.17 2.1 15.94 2 14.64 2C11.93 2 10 3.66 10 6.7V9.5H7V13.5H10V22H14V13.5Z" />
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube FRESH Consultant"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1C5BA6] text-white transition-all hover:-translate-y-0.5 hover:bg-brand-accent"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15.02V8.98L15.2 12L10 15.02Z" />
              </svg>
            </a>

            {/* TikTok */}
            <a
              href="https://www.tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok FRESH Consultant"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1C5BA6] text-white transition-all hover:-translate-y-0.5 hover:bg-brand-accent"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M19.59 6.69A4.83 4.83 0 0 1 16 5.11V14.5A5.5 5.5 0 1 1 11.4 9.08V12.2A2.5 2.5 0 1 0 13 14.5V2H16A4.82 4.82 0 0 0 19.59 5.69V6.69Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
