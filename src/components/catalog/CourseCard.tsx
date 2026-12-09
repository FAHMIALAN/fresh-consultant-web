import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, MapPin } from "lucide-react";
import type { FormattedCourseCard } from "@/controllers/course.controller";
import { cn } from "@/lib/utils";

interface CourseCardProps {
  course: FormattedCourseCard;
}

export function CourseCard({ course }: CourseCardProps) {
  const badgeColor =
    course.method === "ONLINE"
      ? "bg-brand-primary"
      : course.method === "HYBRID"
        ? "bg-brand-accent"
        : "bg-brand-primary-hover";

  return (
    <Link
      href={`/pelatihan/${course.slug}`}
      className="group flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-brand-primary/35 hover:shadow-lg hover:shadow-brand-primary/10 active:translate-y-0"
    >
      {/* Thumbnail Kiri dengan Pill Badge Metode */}
      <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-lg bg-slate-100 sm:w-32">
        <Image
          src={course.imageUrl}
          alt={course.title}
          fill
          sizes="(max-width: 640px) 112px, 128px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span
          className={cn(
            "absolute top-1.5 left-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white shadow-xs",
            badgeColor
          )}
        >
          {course.methodLabel}
        </span>
      </div>

      {/* Konten Kanan */}
      <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch py-0.5">
        <div>
          <h3 className="line-clamp-2 text-sm leading-snug font-bold text-slate-900 transition-colors group-hover:text-brand-primary">
            {course.title}
          </h3>
          <p className="mt-1 truncate text-[11px] font-medium text-slate-500">
            {course.category}
            <span className="mx-1.5 text-slate-300">|</span>
            {course.certType}
          </p>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
          <span className="inline-flex min-w-0 items-center gap-1 truncate">
            <MapPin className="h-3 w-3 shrink-0 text-slate-400" />
            <span className="truncate">{course.location}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1">
            <Calendar className="h-3 w-3 shrink-0 text-slate-400" />
            <span>{course.nextScheduleDate}</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
