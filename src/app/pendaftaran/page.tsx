import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getAllCourseOptions } from "@/controllers/course.controller";
import {
  MultiStepRegistrationWizard,
  RegistrationWizardSkeleton,
} from "@/components/registration";

export const metadata: Metadata = {
  title: "Pendaftaran Pelatihan Bertahap | FRESH Consultant",
  description:
    "Daftarkan kebutuhan pelatihan K3 dan In-House Training perusahaan Anda secara bertahap bersama PT FRESH GALANG MANDIRI.",
};

type RawSearchParams = Record<string, string | string[] | undefined>;

async function RegistrationWizardLoader({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<RawSearchParams>;
}) {
  const [searchParams, courseOptions] = await Promise.all([
    searchParamsPromise,
    getAllCourseOptions(),
  ]);

  const rawCourse = searchParams.course;
  const courseParam = (Array.isArray(rawCourse) ? rawCourse[0] : rawCourse)
    ?.trim();

  let initialCourseId = "";
  let initialCourseTitle = "";

  if (courseParam) {
    const matched = courseOptions.find(
      (opt) =>
        opt.slug.toLowerCase() === courseParam.toLowerCase() ||
        opt.title.toLowerCase() === courseParam.toLowerCase() ||
        opt.fullTitle.toLowerCase() === courseParam.toLowerCase()
    );

    if (matched) {
      initialCourseId = matched.id;
      initialCourseTitle = matched.fullTitle;
    } else {
      initialCourseTitle = courseParam;
    }
  }

  return (
    <MultiStepRegistrationWizard
      courseOptions={courseOptions}
      initialCourseId={initialCourseId}
      initialCourseTitle={initialCourseTitle}
    />
  );
}

export default function PendaftaranPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  return (
    <section className="min-h-[calc(100vh-5rem)] bg-brand-surface px-4 py-4 sm:px-6 lg:px-8">
      <Suspense fallback={<RegistrationWizardSkeleton />}>
        <RegistrationWizardLoader searchParamsPromise={searchParams} />
      </Suspense>
    </section>
  );
}
