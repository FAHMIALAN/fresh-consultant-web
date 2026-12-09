import React from "react";

export function CourseDetailSkeleton() {
  return (
    <div className="bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-4 w-56 animate-pulse rounded bg-slate-100" />
        <div className="mt-6 grid grid-cols-1 gap-8 rounded-3xl border border-slate-100 p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="h-8 w-5/6 animate-pulse rounded-lg bg-slate-100" />
            <div className="h-8 w-2/3 animate-pulse rounded-lg bg-slate-100" />
            <div className="h-11 w-full animate-pulse rounded-xl bg-slate-100" />
            <div className="h-11 w-52 animate-pulse rounded-full bg-slate-100" />
          </div>
          <div className="aspect-[4/3] w-full animate-pulse rounded-2xl bg-slate-100 lg:col-span-5" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="h-7 w-48 animate-pulse rounded bg-slate-100" />
            <div className="h-24 w-full animate-pulse rounded-xl bg-slate-100" />
            <div className="h-48 w-full animate-pulse rounded-2xl bg-slate-100" />
          </div>
          <div className="h-96 w-full animate-pulse rounded-2xl bg-slate-100 lg:col-span-4" />
        </div>
      </div>
    </div>
  );
}
