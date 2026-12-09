import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Award,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui";

export const metadata: Metadata = {
  title: "Tentang Kami | PT FRESH GALANG MANDIRI (FRESH Consultant)",
  description:
    "Profil PT FRESH GALANG MANDIRI (FRESH Consultant), Perusahaan Jasa K3 (PJK3) resmi Kemnaker RI, anggota ALPK3 Indonesia, dan tersertifikasi ISO 9001 & ISO 45001.",
};

const STATS = [
  { label: "Program Pelatihan K3", value: "30+" },
  { label: "Alumni Tersertifikasi", value: "5.000+" },
  { label: "Perusahaan Mitra", value: "150+" },
  { label: "Standar Akreditasi", value: "ISO & Kemnaker" },
];

const CREDENTIALS = [
  "Perusahaan Jasa Keselamatan dan Kesehatan Kerja (PJK3) resmi ditunjuk oleh Kementerian Ketenagakerjaan RI.",
  "Terdaftar resmi sebagai anggota Asosiasi Lembaga Pelatihan K3 (ALPK3) Indonesia.",
  "Tersertifikasi Sistem Manajemen Mutu ISO 9001:2015 dan Sistem Manajemen K3 ISO 45001:2018.",
  "Didukung instruktur praktisi senior, pengawas ketenagakerjaan, serta asesor kompetensi BNSP berpengalaman.",
];

export default function TentangKamiPage() {
  return (
    <div className="bg-white">
      {/* Bagian Hero */}
      <section className="relative overflow-hidden bg-brand-navy py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="animate-hero-fade lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-blue-300 uppercase">
              Tentang Kami
            </p>
            <h1 className="mt-3 border-l-4 border-brand-accent pl-4 text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">
              Mitra Strategis Pembinaan &amp; Sertifikasi K3 Nasional
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              <strong className="text-white">PT FRESH GALANG MANDIRI</strong>{" "}
              (FRESH Consultant) adalah Perusahaan Jasa K3 (PJK3) resmi yang
              berkomitmen membantu perusahaan dan profesional di Indonesia
              membangun budaya kerja aman, patuh regulasi, dan berstandar
              internasional.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/pelatihan"
                className="rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-hover"
              >
                Jelajahi Katalog Pelatihan
              </Link>
              <Link
                href="/pendaftaran"
                className="rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                Ajukan In-House Training
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
                alt="Tim Konsultan dan Instruktur K3 PT FRESH GALANG MANDIRI"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Statistik */}
      <section className="border-b border-slate-100 bg-brand-soft/70 py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((item, idx) => (
            <ScrollReveal key={item.label} delayMs={idx * 75} variant="fade-up">
              <div className="rounded-2xl border border-blue-100 bg-white p-5 text-center shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <p className="text-2xl font-extrabold text-brand-primary sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">
                  {item.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Visi, Misi & Legalitas */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200/80 bg-[#F8FAFC] p-7 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-primary text-white">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-slate-900">
                Visi &amp; Misi Kami
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Menjadi lembaga pembinaan, sertifikasi, dan konsultansi K3
                terpercaya di Indonesia yang mencetak SDM kompeten, tangguh, dan
                mendorong terciptanya <em>Zero Accident</em> di seluruh sektor
                industri.
              </p>
              <ul className="mt-5 space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                  Menyelenggarakan pelatihan berbasis kurikulum resmi Kemnaker RI
                  dan SKKNI BNSP dengan praktik lapangan aplikatif.
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                  Memberikan layanan konsultansi SMK3, ISO 45001, dan ISO 9001
                  yang efektif dan terukur bagi perusahaan mitra.
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                  Menjamin transparansi administrasi sertifikasi dan pendampingan
                  pasca pelatihan.
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand-primary">
                <Award className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-slate-900">
                Legalitas &amp; Akreditasi Resmi
              </h2>
              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-700">
                {CREDENTIALS.map((cred, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{cred}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 grid grid-cols-1 gap-3 border-t border-slate-100 pt-6 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl bg-brand-soft/70 p-3.5">
                  <Building2 className="h-5 w-5 text-brand-primary" />
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      Kantor Pusat Yogyakarta
                    </p>
                    <p className="text-[11px] text-slate-600">
                      Umbulharjo, DIY 55162
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-brand-soft/70 p-3.5">
                  <Users className="h-5 w-5 text-brand-primary" />
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      Jangkauan Nasional
                    </p>
                    <p className="text-[11px] text-slate-600">
                      Public, Online &amp; In-House
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
