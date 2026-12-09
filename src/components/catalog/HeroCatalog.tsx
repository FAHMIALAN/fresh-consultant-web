import React from "react";
import Image from "next/image";
import { Award, ShieldCheck, Users } from "lucide-react";

const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1920&q=85";

export function HeroCatalog() {
  return (
    <section
      aria-label="Program Pelatihan FRESH Consultant"
      className="relative flex min-h-[360px] w-full items-center overflow-hidden bg-brand-navy sm:min-h-[410px] lg:min-h-[450px]"
    >
      {/* Foto Latar Belakang */}
      <Image
        src={HERO_IMAGE_URL}
        alt="Tim Inspektur dan Pekerja K3 PT FRESH GALANG MANDIRI"
        fill
        priority
        sizes="100vw"
        className="animate-hero-zoom object-cover object-center"
      />

      {/* Lapisan Gradien Gelap Korporat */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#07162B]/92 via-[#07162B]/75 to-[#07162B]/40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#07162B]/75 via-transparent to-[#07162B]/30"
      />

      {/* Konten Utama */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="animate-hero-fade max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-wider text-blue-200 uppercase sm:text-sm">
            Program Pelatihan
          </p>
          <h1 className="border-l-4 border-brand-accent pl-4 text-2xl leading-tight font-bold tracking-tight text-white sm:pl-5 sm:text-4xl lg:text-[42px] lg:leading-[1.18]">
            Kembangkan Kompetensi, Siapkan Diri untuk Tantangan Profesional
          </h1>
          <p className="mt-4 max-w-xl pl-5 text-sm leading-relaxed text-slate-200/90 sm:text-base">
            Program pembinaan &amp; sertifikasi K3 resmi Kemnaker RI, BNSP, dan
            pelatihan peningkatan kompetensi korporat bersama PT FRESH GALANG
            MANDIRI.
          </p>

          {/* Lencana Kepercayaan Korporat */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5 pl-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              PJK3 Resmi Kemnaker RI
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
              <Award className="h-3.5 w-3.5 text-blue-300" />
              ISO 9001 &amp; ISO 45001
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
              <Users className="h-3.5 w-3.5 text-amber-300" />
              5.000+ Alumni Tersertifikasi
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
