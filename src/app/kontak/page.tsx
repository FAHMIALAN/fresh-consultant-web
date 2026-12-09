import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui";

export const metadata: Metadata = {
  title: "Kontak Kami | PT FRESH GALANG MANDIRI (FRESH Consultant)",
  description:
    "Hubungi PT FRESH GALANG MANDIRI (FRESH Consultant) Yogyakarta untuk informasi jadwal pelatihan K3, sertifikasi Kemnaker RI/BNSP, dan penawaran In-House Training.",
};

export default function KontakPage() {
  return (
    <div className="bg-brand-surface py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Judul Halaman */}
        <div className="animate-hero-fade max-w-2xl">
          <p className="text-xs font-bold tracking-wider text-brand-primary uppercase">
            Hubungi Kami
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Konsultasikan Kebutuhan Pelatihan &amp; Sertifikasi K3 Anda
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Tim layanan pelanggan dan konsultan PJK3 PT FRESH GALANG MANDIRI siap
            membantu penyusunan jadwal publik, penawaran In-House Training, serta
            konsultasi perpanjangan lisensi K3.
          </p>
        </div>

        {/* Grid Kontak */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Info Kontak */}
          <ScrollReveal variant="slide-left" className="space-y-5 lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <Building2 className="h-5 w-5 text-brand-primary" />
                PT FRESH GALANG MANDIRI
              </h2>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-primary">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Alamat Kantor &amp; Training Center
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-600">
                      No. 41/B1, Perum Nitikan Jaya Residence Jl. Nitikan Baru,
                      Sorosutan, Kec. Umbulharjo, Kota Yogyakarta, Daerah
                      Istimewa Yogyakarta 55162
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-primary">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Telepon Kantor
                    </p>
                    <a
                      href="tel:+622744221986"
                      className="mt-1 inline-block font-semibold text-brand-primary hover:underline"
                    >
                      (0274) 422-1986
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-primary">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Email Resmi</p>
                    <a
                      href="mailto:fresh_consultant@yahoo.com"
                      className="mt-1 inline-block font-semibold text-brand-primary hover:underline"
                    >
                      fresh_consultant@yahoo.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-primary">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Jam Operasional Layanan
                    </p>
                    <p className="mt-1 text-slate-600">
                      Senin – Jumat: 08.00 – 17.00 WIB
                      <br />
                      Sabtu: 08.00 – 13.00 WIB (Khusus jadwal pembinaan)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Kartu Ajakan ke Pendaftaran Bertahap */}
          <ScrollReveal variant="slide-right" delayMs={100} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-brand-navy p-7 text-white shadow-xl sm:p-8">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Respon Cepat Tim PJK3
                </span>
                <h2 className="mt-4 text-2xl font-bold leading-snug">
                  Ingin Mendaftar atau Meminta Penawaran In-House?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Gunakan formulir pendaftaran bertahap 3 langkah kami untuk
                  mendapatkan nomor tiket registrasi otomatis{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-white">
                    FGM-2026-XXXX
                  </code>{" "}
                  dan estimasi biaya resmi dari tim konsultan kami.
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <Link
                  href="/pendaftaran"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-hover"
                >
                  Buka Form Pendaftaran 3 Langkah
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pelatihan"
                  className="flex w-full items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  Lihat Katalog Program Pelatihan
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
