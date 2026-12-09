import React from "react";
import Link from "next/link";
import { ArrowLeft, FileSearch } from "lucide-react";

export default function CourseNotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-brand-surface px-4 py-20">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-soft text-brand-primary">
          <FileSearch className="h-8 w-8" />
        </div>

        <p className="mt-5 text-xs font-bold tracking-widest text-brand-primary uppercase">
          404 • Program Tidak Ditemukan
        </p>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900">
          Pelatihan Tidak Tersedia
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Maaf, program pelatihan yang Anda cari tidak ditemukan atau sudah
          tidak aktif di katalog PT FRESH GALANG MANDIRI.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/pelatihan"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-hover"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Katalog
          </Link>
          <Link
            href="/pendaftaran"
            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-primary hover:text-brand-primary"
          >
            Ajukan Pelatihan Khusus
          </Link>
        </div>
      </div>
    </section>
  );
}
