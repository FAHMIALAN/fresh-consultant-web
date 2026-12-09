import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SearchX } from "lucide-react";
import {
  getCatalogCourses,
  getCourseFilters,
  type CourseSortOption,
} from "@/controllers/course.controller";
import {
  CatalogSkeleton,
  CourseCard,
  FilterBar,
  HeroCatalog,
  Pagination,
} from "@/components/catalog";
import { ScrollReveal } from "@/components/ui";

export const metadata: Metadata = {
  title: "Program Pelatihan & Sertifikasi K3 | FRESH Consultant",
  description:
    "Katalog lengkap pelatihan dan sertifikasi K3 resmi Kemnaker RI, BNSP, serta pelatihan non-sertifikasi korporat PT FRESH GALANG MANDIRI.",
};

type RawSearchParams = Record<string, string | string[] | undefined>;

function readParam(params: RawSearchParams, key: string): string | undefined {
  const value = params[key];
  if (Array.isArray(value)) return value[0];
  return value;
}

function parsePositiveInt(value: string | undefined, fallback = 1): number {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function parseMethod(value: string | undefined) {
  if (value === "ONLINE" || value === "OFFLINE" || value === "HYBRID") {
    return value;
  }
  return undefined;
}

function parseSort(value: string | undefined): CourseSortOption {
  if (value === "newest" || value === "popular" || value === "az" || value === "nearest") {
    return value;
  }
  return "popular";
}

async function CatalogDynamicContent({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<RawSearchParams>;
}) {
  const searchParams = await searchParamsPromise;

  const q = readParam(searchParams, "q")?.trim() || undefined;
  const category = readParam(searchParams, "category") || undefined;
  const method = parseMethod(readParam(searchParams, "method"));
  const certFilter = readParam(searchParams, "cert") || "";
  const location = readParam(searchParams, "location") || undefined;
  const sort = parseSort(readParam(searchParams, "sort"));

  const certPage = parsePositiveInt(readParam(searchParams, "certPage"), 1);
  const nonCertPage = parsePositiveInt(readParam(searchParams, "nonCertPage"), 1);

  const showCertSection =
    certFilter === "" || certFilter === "SERTIFIKASI";
  const showNonCertSection =
    certFilter === "" || certFilter === "NON_SERTIFIKASI";

  const [filterMeta, certData, nonCertData] = await Promise.all([
    getCourseFilters(),
    showCertSection
      ? getCatalogCourses({
          q,
          type: "SERTIFIKASI",
          category,
          method,
          location,
          sort,
          page: certPage,
          limit: 12,
        })
      : Promise.resolve(null),
    showNonCertSection
      ? getCatalogCourses({
          q,
          type: "NON_SERTIFIKASI",
          category,
          method,
          location,
          sort,
          page: nonCertPage,
          limit: 12,
        })
      : Promise.resolve(null),
  ]);

  const totalVisibleCourses =
    (certData?.pagination.totalItems ?? 0) +
    (nonCertData?.pagination.totalItems ?? 0);

  return (
    <>
      <FilterBar
        categories={filterMeta.categories}
        locations={filterMeta.locations}
      />

      {totalVisibleCourses === 0 ? (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-xl px-4 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-soft text-brand-primary">
              <SearchX className="h-8 w-8" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-slate-900">
              Program Pelatihan Tidak Ditemukan
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Kami tidak menemukan pelatihan yang sesuai dengan kata kunci atau
              kombinasi filter Anda. Silakan reset filter atau ajukan kebutuhan
              pelatihan khusus perusahaan Anda.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/pelatihan"
                className="rounded-full bg-brand-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-hover"
              >
                Reset Filter
              </Link>
              <Link
                href="/pendaftaran"
                className="rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-primary hover:text-brand-primary"
              >
                Ajukan In-House Training
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <>
          {/* Seksi 1: Sertifikasi (Latar Putih) */}
          {showCertSection && certData ? (
            <section
              id="sertifikasi"
              aria-labelledby="heading-sertifikasi"
              className="bg-white pt-4 pb-16 sm:pb-20"
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-7 flex flex-wrap items-baseline justify-between gap-2">
                  <h2
                    id="heading-sertifikasi"
                    className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]"
                  >
                    Sertifikasi
                  </h2>
                  <p className="text-xs font-medium text-slate-500 sm:text-sm">
                    Menampilkan {certData.items.length} dari{" "}
                    {certData.pagination.totalItems} program sertifikasi
                  </p>
                </div>

                {certData.items.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-10 text-center text-sm text-slate-500">
                    Tidak ada program Sertifikasi yang cocok dengan filter saat
                    ini.
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {certData.items.map((course, idx) => (
                        <ScrollReveal
                          key={course.id}
                          delayMs={(idx % 6) * 45}
                          variant="fade-up"
                        >
                          <CourseCard course={course} />
                        </ScrollReveal>
                      ))}
                    </div>

                    <Pagination
                      currentPage={certData.pagination.currentPage}
                      totalPages={certData.pagination.totalPages}
                      paramKey="certPage"
                      sectionId="sertifikasi"
                    />
                  </>
                )}
              </div>
            </section>
          ) : null}

          {/* Seksi 2: Non Sertifikasi (Latar Soft Blue #EEF3F9 + Ornamen Gelombang Halus) */}
          {showNonCertSection && nonCertData ? (
            <section
              id="non-sertifikasi"
              aria-labelledby="heading-non-sertifikasi"
              className="relative overflow-hidden bg-brand-soft py-16 sm:py-20"
            >
              {/* Ornamen Cincin Gelombang Halus di Sudut Kanan Bawah */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 260"
                fill="none"
                className="animate-float-slow pointer-events-none absolute right-0 bottom-0 h-56 w-auto text-blue-200/55 sm:h-72"
              >
                <circle
                  cx="320"
                  cy="240"
                  r="130"
                  stroke="currentColor"
                  strokeWidth="18"
                />
                <circle
                  cx="320"
                  cy="240"
                  r="195"
                  stroke="currentColor"
                  strokeWidth="14"
                />
                <circle
                  cx="320"
                  cy="240"
                  r="255"
                  stroke="currentColor"
                  strokeWidth="10"
                />
              </svg>

              <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-7 flex flex-wrap items-baseline justify-between gap-2">
                  <h2
                    id="heading-non-sertifikasi"
                    className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]"
                  >
                    Non Sertifikasi
                  </h2>
                  <p className="text-xs font-medium text-slate-600 sm:text-sm">
                    Menampilkan {nonCertData.items.length} dari{" "}
                    {nonCertData.pagination.totalItems} program non-sertifikasi
                  </p>
                </div>

                {nonCertData.items.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-blue-200 bg-white/70 px-6 py-10 text-center text-sm text-slate-500">
                    Tidak ada program Non Sertifikasi yang cocok dengan filter
                    saat ini.
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {nonCertData.items.map((course, idx) => (
                        <ScrollReveal
                          key={course.id}
                          delayMs={(idx % 6) * 45}
                          variant="fade-up"
                        >
                          <CourseCard course={course} />
                        </ScrollReveal>
                      ))}
                    </div>

                    <Pagination
                      currentPage={nonCertData.pagination.currentPage}
                      totalPages={nonCertData.pagination.totalPages}
                      paramKey="nonCertPage"
                      sectionId="non-sertifikasi"
                    />
                  </>
                )}
              </div>
            </section>
          ) : null}
        </>
      )}
    </>
  );
}

export default function PelatihanCatalogPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  return (
    <div className="min-h-screen bg-white">
      <HeroCatalog />
      <Suspense fallback={<CatalogSkeleton />}>
        <CatalogDynamicContent searchParamsPromise={searchParams} />
      </Suspense>
    </div>
  );
}
