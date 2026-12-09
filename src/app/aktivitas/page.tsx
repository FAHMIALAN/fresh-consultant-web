import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";
import { ScrollReveal } from "@/components/ui";

export const metadata: Metadata = {
  title: "Aktivitas & Dokumentasi Pelatihan | FRESH Consultant",
  description:
    "Galeri aktivitas pembinaan K3, praktik lapangan TKBT, simulasi Fire Fighting, dan In-House Training korporat bersama PT FRESH GALANG MANDIRI.",
};

const ACTIVITIES = [
  {
    id: "act-tkbt-jogja",
    title: "Praktik Lapangan Pembinaan TKBT Tingkat 2 Kemnaker RI",
    location: "Yogyakarta (Tower Training FGM)",
    date: "November 2026",
    participants: "24 Peserta Konstruksi & Telekomunikasi",
    imageUrl:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80",
    slug: "pembinaan-sertifikasi-tkbt-tingkat-2",
  },
  {
    id: "act-fire-fighting",
    title: "Live Fire Drill & Emergency Response In-House Training",
    location: "Balikpapan (Fire Ground Kariangau)",
    date: "Oktober 2026",
    participants: "35 Anggota Tim ERT Korporat",
    imageUrl:
      "https://images.unsplash.com/photo-1599708153386-62bf3f035c78?auto=format&fit=crop&w=1000&q=80",
    slug: "basic-fire-fighting-emergency-response",
  },
  {
    id: "act-forklift-surabaya",
    title: "Uji Praktik Operator Forklift Kelas II (SIO Kemnaker RI)",
    location: "Surabaya (Industrial Yard Rungkut)",
    date: "Oktober 2026",
    participants: "20 Operator Gudang & Manufaktur",
    imageUrl:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80",
    slug: "sertifikasi-operator-forklift-kelas-2",
  },
  {
    id: "act-k3-listrik",
    title: "Riksa Uji Panel & Pembumian Teknisi K3 Listrik",
    location: "Yogyakarta (Training Center FGM)",
    date: "September 2026",
    participants: "18 Teknisi Maintenance Gedung & Pabrik",
    imageUrl:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80",
    slug: "sertifikasi-teknisi-k3-listrik-kemnaker",
  },
  {
    id: "act-ak3u-batch",
    title: "Seminar Laporan PKL Calon Ahli K3 Umum Batch 46",
    location: "Online Live Interactive via Zoom",
    date: "September 2026",
    participants: "30 Profesional HSE Se-Indonesia",
    imageUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80",
    slug: "pelatihan-ahli-k3-umum-kemnaker-ri",
  },
  {
    id: "act-first-aid-jakarta",
    title: "Simulasi CPR & Penanganan Gawat Darurat Petugas P3K",
    location: "Jakarta Selatan (Training Center Kuningan)",
    date: "Agustus 2026",
    participants: "25 Karyawan & Tim Tanggap Darurat",
    imageUrl:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80",
    slug: "pembinaan-petugas-p3k-di-tempat-kerja",
  },
];

export default function AktivitasPage() {
  return (
    <div className="bg-brand-surface py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="animate-hero-fade flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-brand-primary uppercase">
              Aktivitas &amp; Galeri
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Dokumentasi Pembinaan &amp; Praktik Lapangan K3
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Potret pelaksanaan kelas publik, uji praktik lapangan, serta
              In-House Training bersama perusahaan mitra di seluruh Indonesia.
            </p>
          </div>

          <Link
            href="/pendaftaran"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-hover"
          >
            Jadwalkan In-House Training
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ACTIVITIES.map((item, idx) => (
            <ScrollReveal
              key={item.id}
              delayMs={(idx % 3) * 80}
              variant="fade-up"
              className="h-full"
            >
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-primary/30 hover:shadow-lg hover:shadow-brand-primary/10">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <h2 className="text-base font-bold leading-snug text-slate-900 group-hover:text-brand-primary">
                  {item.title}
                </h2>

                <div className="mt-3.5 space-y-1.5 text-xs text-slate-600">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-primary" />
                    <span>{item.location}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-brand-primary" />
                    <span>{item.date}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Users className="h-3.5 w-3.5 shrink-0 text-brand-primary" />
                    <span>{item.participants}</span>
                  </p>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3.5">
                  <Link
                    href={`/pelatihan/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary hover:text-brand-primary-hover"
                  >
                    Lihat Detail Program
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
