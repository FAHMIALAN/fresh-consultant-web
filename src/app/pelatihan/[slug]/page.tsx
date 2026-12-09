import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCourseDetailBySlug } from "@/controllers/course.controller";
import {
  CourseDetailSkeleton,
  CourseDetailView,
} from "@/components/course-detail";

interface CourseDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CourseDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseDetailBySlug(slug);

  if (!course) {
    return {
      title: "Pelatihan Tidak Ditemukan | FRESH Consultant",
    };
  }

  return {
    title: `${course.fullTitle} | FRESH Consultant`,
    description: course.description.slice(0, 160),
  };
}

async function CourseDetailLoader({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  const course = await getCourseDetailBySlug(slug);

  if (!course) {
    notFound();
  }

  return <CourseDetailView course={course} />;
}

export default function CourseDetailPage({ params }: CourseDetailPageProps) {
  return (
    <Suspense fallback={<CourseDetailSkeleton />}>
      <CourseDetailLoader paramsPromise={params} />
    </Suspense>
  );
}
