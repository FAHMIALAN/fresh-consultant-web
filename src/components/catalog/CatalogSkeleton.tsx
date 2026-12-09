import React from "react";

export function CatalogSkeleton() {
  return (
    <div className="bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Placeholder Pencarian */}
        <div className="h-12 w-full animate-pulse rounded-full bg-slate-100" />
        <div className="mt-4 flex flex-wrap gap-2.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-9 w-32 animate-pulse rounded-full bg-slate-100"
            />
          ))}
        </div>

        {/* Placeholder Grid Kartu */}
        <div className="mt-10 h-8 w-44 animate-pulse rounded-lg bg-slate-100" />
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-3.5 rounded-xl border border-slate-100 bg-white p-3"
            >
              <div className="h-24 w-28 shrink-0 animate-pulse rounded-lg bg-slate-100" />
              <div className="flex-1 space-y-2.5">
                <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100" />
                <div className="h-3 w-2/3 animate-pulse rounded bg-slate-100" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
