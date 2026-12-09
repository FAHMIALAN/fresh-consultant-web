import React from "react";

export function RegistrationWizardSkeleton() {
  return (
    <div className="mx-auto my-8 max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl sm:my-12">
      <div className="grid grid-cols-1 lg:min-h-[540px] lg:grid-cols-12">
        <div className="min-h-[200px] animate-pulse bg-brand-navy/90 lg:col-span-4" />
        <div className="space-y-6 p-8 lg:col-span-8">
          <div className="h-7 w-72 animate-pulse rounded-lg bg-slate-100" />
          <div className="grid grid-cols-3 gap-2.5">
            <div className="h-1.5 rounded-full bg-slate-200" />
            <div className="h-1.5 rounded-full bg-slate-200" />
            <div className="h-1.5 rounded-full bg-slate-200" />
          </div>
          <div className="grid grid-cols-1 gap-4 pt-6 sm:grid-cols-2">
            <div className="h-11 animate-pulse rounded-full bg-slate-100" />
            <div className="h-11 animate-pulse rounded-full bg-slate-100" />
          </div>
          <div className="h-11 animate-pulse rounded-full bg-slate-100" />
        </div>
      </div>
    </div>
  );
}
