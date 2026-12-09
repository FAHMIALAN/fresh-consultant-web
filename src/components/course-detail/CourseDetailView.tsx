"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  Monitor,
  Star,
} from "lucide-react";
import type { FormattedCourseDetail } from "@/controllers/course.controller";
import { CourseCard } from "@/components/catalog";
import { ScrollReveal } from "@/components/ui";
import { StickySectionTabs } from "./StickySectionTabs";
import { ModuleAccordion } from "./ModuleAccordion";
import { ScheduleTable } from "./ScheduleTable";
import { QuickRegisterForm } from "./QuickRegisterForm";

interface CourseDetailViewProps {
  course: FormattedCourseDetail;
}

export function CourseDetailView({ course }: CourseDetailViewProps) {
  const [selectedScheduleId, setSelectedScheduleId] = useState<string>("");
  const [formHighlighted, setFormHighlighted] = useState(false);

  const fullNameInputRef = useRef<HTMLInputElement | null>(null);
  const highlightTimeoutRef = useRef<number | null>(null);

  const focusRegistrationForm = (scrollOnDesktop = false) => {
    setFormHighlighted(true);
    if (highlightTimeoutRef.current) {
      window.clearTimeout(highlightTimeoutRef.current);
    }
    highlightTimeoutRef.current = window.setTimeout(() => {
      setFormHighlighted(false);
    }, 1800);

    const cardEl = document.getElementById("quick-register-card");
    const isDesktop = window.innerWidth >= 1024;

    if (cardEl && (!isDesktop || scrollOnDesktop)) {
      const y = cardEl.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }

    window.setTimeout(() => {
      fullNameInputRef.current?.focus({ preventScroll: isDesktop });
    }, isDesktop ? 100 : 450);
  };

  const handleSelectSchedule = (scheduleId: string) => {
    setSelectedScheduleId(scheduleId);
    focusRegistrationForm(false);
  };

  return (
    <div className="bg-white">
      {/* 1. Kartu Hero Atas Pelatihan */}
      <section className="bg-white pt-6 pb-8 sm:pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500"
          >
            <Link href="/" className="hover:text-brand-primary">
              Beranda
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <Link href="/pelatihan" className="hover:text-brand-primary">
              Program Pelatihan
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="truncate font-semibold text-brand-primary">
              {course.title}
            </span>
          </nav>

          {/* Kontainer Kartu Putih Hero */}
          <div className="animate-hero-fade overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
            <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
              {/* Kolom Kiri */}
              <div className="lg:col-span-7">
                <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold text-brand-primary">
                  <span className="rounded-full bg-brand-soft px-3 py-1">
                    {course.category}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-slate-600">{course.certType}</span>
                </div>

                <h1 className="text-2xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-[34px] lg:leading-[1.22]">
                  {course.fullTitle}
                </h1>

                {/* Banner Akreditasi Pelatihan */}
                <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-blue-100 bg-brand-soft px-4 py-3 text-xs font-semibold text-brand-primary sm:text-sm">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-primary" />
                  <span>
                    {course.badgeText ||
                      "Terakreditasi dan bersertifikat KEMNAKER RI atau BNSP"}
                  </span>
                </div>

                {/* Tombol Aksi Utama */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => focusRegistrationForm(false)}
                    className="inline-flex items-center justify-center rounded-full bg-brand-primary px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-primary-hover"
                  >
                    Daftar Pelatihan Sekarang
                  </button>
                  <Link
                    href={`/pendaftaran?course=${encodeURIComponent(course.slug)}`}
                    className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-primary hover:text-brand-primary"
                  >
                    Ajukan In-House Training
                  </Link>
                </div>
              </div>

              {/* Kolom Kanan: Foto Pelatihan */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-md">
                  <Image
                    src={course.imageUrl}
                    alt={course.fullTitle}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Strip Informasi 3 Kolom di Bawah Header */}
            <div className="grid grid-cols-1 divide-y divide-slate-200/70 border-t border-slate-100 bg-[#F8FAFC] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="flex items-center gap-3.5 px-6 py-4 sm:justify-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-primary shadow-2xs ring-1 ring-slate-200/70">
                  <Monitor className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    Metode Pelatihan
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    {course.methodLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 px-6 py-4 sm:justify-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-primary shadow-2xs ring-1 ring-slate-200/70">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    Durasi Pelatihan
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    {course.durationLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 px-6 py-4 sm:justify-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-primary shadow-2xs ring-1 ring-slate-200/70">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    Lokasi Pelatihan
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    {course.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Bar Navigasi Tab Mengambang */}
      <StickySectionTabs />

      {/* 3. Konten Utama 2 Kolom (70% Kiri / 30% Kanan Sticky) */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Kolom Kiri (~70% / 8 dari 12 kolom) */}
            <div className="space-y-12 lg:col-span-8">
              {/* Deskripsi / Tentang Pelatihan */}
              <div id="deskripsi" className="scroll-mt-40">
                <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                  Tentang Pelatihan
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px] sm:leading-7">
                  {course.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-2.5 text-xs font-medium text-slate-600 ring-1 ring-slate-200/70">
                  <span className="font-semibold text-slate-800">
                    Format Pelaksanaan:
                  </span>
                  <span>{course.methodDetail}</span>
                </div>
              </div>

              {/* Kurikulum / Modul yang Dipelajari */}
              <div id="kurikulum" className="scroll-mt-40">
                <h2 className="mb-5 text-xl font-bold text-slate-900 sm:text-2xl">
                  Modul yang Dipelajari
                </h2>
                <ModuleAccordion curriculum={course.curriculum} />
              </div>

              {/* Persyaratan Peserta */}
              <div id="persyaratan" className="scroll-mt-40">
                <h2 className="mb-5 text-xl font-bold text-slate-900 sm:text-2xl">
                  Persyaratan Peserta
                </h2>
                <ul className="divide-y divide-slate-200/70 overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F8FAFC] px-5">
                  {course.requirements.map((req, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 py-3.5 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Fasilitas */}
              <div id="fasilitas" className="scroll-mt-40">
                <h2 className="mb-5 text-xl font-bold text-slate-900 sm:text-2xl">
                  Fasilitas
                </h2>
                <ul className="divide-y divide-slate-200/70 overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F8FAFC] px-5">
                  {course.facilities.map((facility, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 py-3.5 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                      <span>{facility}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Training Method */}
              <div>
                <h2 className="mb-5 text-xl font-bold text-slate-900 sm:text-2xl">
                  Training Method
                </h2>
                <ul className="divide-y divide-slate-200/70 overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F8FAFC] px-5">
                  {course.trainingMethods.map((methodItem, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 py-3.5 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                      <span>{methodItem}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Jadwal Pelatihan Tersedia */}
              <div id="jadwal" className="scroll-mt-40">
                <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                      Jadwal Pelatihan Tersedia
                    </h2>
                    <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                      Klik tombol &ldquo;Pilih Jadwal&rdquo; untuk mengisi
                      otomatis tanggal pada formulir pendaftaran di sebelah
                      kanan.
                    </p>
                  </div>
                </div>

                <ScheduleTable
                  schedules={course.schedules}
                  selectedScheduleId={selectedScheduleId}
                  onSelectSchedule={handleSelectSchedule}
                />
              </div>

              {/* Review Alumni */}
              <div id="review" className="scroll-mt-40">
                <h2 className="mb-5 text-xl font-bold text-slate-900 sm:text-2xl">
                  Review Alumni
                </h2>

                {course.testimonials.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-8 text-center">
                    <p className="text-sm font-semibold text-slate-700">
                      Jadilah Alumni Pertama yang Memberikan Ulasan
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Seluruh program PT FRESH GALANG MANDIRI dibawakan oleh
                      instruktur tersertifikasi dengan standar mutu ISO 9001 &amp;
                      ISO 45001.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {course.testimonials.map((review) => (
                      <article
                        key={review.id}
                        className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand-primary">
                              {review.alumniName.slice(0, 1).toUpperCase()}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-900">
                                {review.alumniName}
                              </p>
                              <p className="text-xs text-slate-500">
                                {review.roleCompany}
                              </p>
                            </div>
                          </div>

                          <div
                            className="flex items-center gap-0.5 text-amber-400"
                            aria-label={`Rating ${review.rating} dari 5`}
                          >
                            {Array.from({ length: 5 }).map((_, starIdx) => (
                              <Star
                                key={starIdx}
                                className={
                                  starIdx < review.rating
                                    ? "h-4 w-4 fill-amber-400 text-amber-400"
                                    : "h-4 w-4 text-slate-200"
                                }
                              />
                            ))}
                          </div>
                        </div>

                        <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
                          &ldquo;{review.comment}&rdquo;
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Kolom Kanan (~30% / 4 dari 12 kolom — Formulir Pendaftaran Cepat Mengambang) */}
            <aside className="lg:col-span-4">
              <QuickRegisterForm
                courseId={course.id}
                courseTitle={course.fullTitle}
                schedules={course.schedules}
                selectedScheduleId={selectedScheduleId}
                onChangeScheduleId={setSelectedScheduleId}
                highlighted={formHighlighted}
                fullNameInputRef={fullNameInputRef}
              />
            </aside>
          </div>
        </div>
      </section>

      {/* 4. Bagian Bawah: "Pelatihan yang Mungkin Anda Butuhkan" */}
      {course.relatedCourses.length > 0 ? (
        <section
          aria-labelledby="heading-related-courses"
          className="border-t border-slate-100 bg-brand-soft/75 py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <h2
                id="heading-related-courses"
                className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
              >
                Pelatihan yang Mungkin Anda Butuhkan
              </h2>
              <Link
                href="/pelatihan"
                className="text-sm font-semibold text-brand-primary hover:text-brand-primary-hover"
              >
                Lihat Semua Pelatihan →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {course.relatedCourses.map((related, idx) => (
                <ScrollReveal key={related.id} delayMs={idx * 70}>
                  <CourseCard course={related} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
