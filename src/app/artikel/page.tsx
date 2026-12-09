import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { ScrollReveal } from "@/components/ui";

export const metadata: Metadata = {
  title: "Artikel & Wawasan K3 | FRESH Consultant",
  description:
    "Artikel edukasi Keselamatan dan Kesehatan Kerja (K3), regulasi Kemnaker RI, tips sertifikasi TKBT, HIRADC, dan panduan audit SMK3 dari PT FRESH GALANG MANDIRI.",
};

const ARTICLES = [
  {
    id: "regulasi-tkbt-permenaker-9-2016",
    category: "K3 Konstruksi",
    date: "4 Desember 2026",
    readTime: "5 menit baca",
    title:
      "Panduan Lengkap Permenaker No. 9/2016: Syarat Wajib Sertifikasi TKBT Tingkat 2",
    excerpt:
      "Pekerjaan pada ketinggian memiliki risiko fatalitas tertinggi di proyek konstruksi. Simak kewajiban lisensi TKBT, inspeksi full body harness, dan sistem fall arrest.",
    imageUrl:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80",
    relatedCourseSlug: "pembinaan-sertifikasi-tkbt-tingkat-2",
  },
  {
    id: "perbedaan-kemnaker-dan-bnsp",
    category: "Regulasi & Sertifikasi",
    date: "27 November 2026",
    readTime: "4 menit baca",
    title:
      "Sertifikasi Kemnaker RI vs BNSP: Mana yang Dibutuhkan Perusahaan Anda?",
    excerpt:
      "Pahami perbedaan legalitas SKP & Kartu Kewenangan Kemnaker RI dibandingkan sertifikat kompetensi BNSP agar strategi pelatihan HRD lebih tepat sasaran.",
    imageUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80",
    relatedCourseSlug: "pelatihan-ahli-k3-umum-kemnaker-ri",
  },
  {
    id: "cara-menyusun-jsa-dan-hiradc",
    category: "Manajemen Risiko",
    date: "18 November 2026",
    readTime: "6 menit baca",
    title:
      "5 Kesalahan Umum Saat Menyusun Job Safety Analysis (JSA) & HIRADC di Lapangan",
    excerpt:
      "Dokumen JSA sering hanya menjadi formalitas administratif. Pelajari langkah praktis memecah tahapan kerja dan menerapkan hierarki pengendalian bahaya secara nyata.",
    imageUrl:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=80",
    relatedCourseSlug: "training-manajemen-risiko-k3-jsa",
  },
  {
    id: "keselamatan-loto-energi-berbahaya",
    category: "K3 Listrik & Industri",
    date: "10 November 2026",
    readTime: "5 menit baca",
    title:
      "Menerapkan 7 Langkah Lock Out Tag Out (LOTO) untuk Mencegah Kecelakaan Maintenance",
    excerpt:
      "Isolasi energi listrik, pneumatik, dan hidrolik secara konsisten terbukti menekan angka insiden penyalaan mesin tak terduga selama jadwal pemeliharaan pabrik.",
    imageUrl:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80",
    relatedCourseSlug: "lock-out-tag-out-loto-safety",
  },
  {
    id: "kesiapan-audit-smk3-pp-50-2012",
    category: "SMK3 & ISO",
    date: "2 November 2026",
    readTime: "7 menit baca",
    title:
      "Checklist Persiapan Audit SMK3 PP No. 50 Tahun 2012 untuk Mencapai Bendera Emas",
    excerpt:
      "Rangkuman 12 elemen dan bukti objektif utama yang wajib disiapkan tim P2K3 sebelum menghadapi audit eksternal SMK3 tingkat lanjutan.",
    imageUrl:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1000&q=80",
    relatedCourseSlug: "pelatihan-auditor-smk3-kemnaker-ri",
  },
  {
    id: "inspeksi-p2h-forklift-gudang",
    category: "Pesawat Angkat Angkut",
    date: "24 Oktober 2026",
    readTime: "4 menit baca",
    title:
      "Pentingnya Inspeksi P2H Harian & SIO Operator Forklift Sesuai Permenaker 8/2020",
    excerpt:
      "Kelebihan beban dan titik buta gudang menjadi pemicu utama insiden forklift. Ketahui daftar cek harian wajib sebelum operator menyalakan unit.",
    imageUrl:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80",
    relatedCourseSlug: "sertifikasi-operator-forklift-kelas-2",
  },
];

export default function ArtikelPage() {
  return (
    <div className="bg-brand-surface py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="animate-hero-fade max-w-2xl">
          <p className="text-xs font-bold tracking-wider text-brand-primary uppercase">
            Artikel &amp; Edukasi K3
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Wawasan Regulasi &amp; Praktik Terbaik Keselamatan Kerja
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Kumpulan artikel teknis, pembaruan regulasi Kemnaker RI, dan panduan
            implementasi sistem manajemen K3 dari tim konsultan FRESH Consultant.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((article, idx) => (
            <ScrollReveal
              key={article.id}
              delayMs={(idx % 3) * 80}
              variant="fade-up"
              className="h-full"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-primary/30 hover:shadow-lg hover:shadow-brand-primary/10">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-brand-primary px-3 py-1 text-[11px] font-semibold text-white shadow-xs">
                  {article.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {article.date}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readTime}
                  </span>
                </div>

                <h2 className="mt-3 line-clamp-2 text-base font-bold leading-snug text-slate-900 group-hover:text-brand-primary">
                  {article.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {article.excerpt}
                </p>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <Link
                    href={`/pelatihan/${article.relatedCourseSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary hover:text-brand-primary-hover"
                  >
                    Lihat Pelatihan Terkait
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
