# FRESH Consultant — Portal Pelatihan & Sertifikasi K3 (PT FRESH GALANG MANDIRI)

Aplikasi web terpadu untuk katalog program pelatihan, detail kurikulum & jadwal, serta sistem pendaftaran individu maupun korporat (*In-House Training*) milik **PT FRESH GALANG MANDIRI (FRESH Consultant)** — Perusahaan Jasa Keselamatan dan Kesehatan Kerja (PJK3) resmi Kemnaker RI, anggota ALPK3 Indonesia, dan tersertifikasi ISO 9001:2015 & ISO 45001:2018.

Dibangun menggunakan **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Prisma ORM**, **Zod**, dan **PostgreSQL (Supabase)** dengan pemisahan ketat arsitektur **MVC (Model-View-Controller)**.

> **Live Demo (Vercel):** *(Tambahkan URL deployment Vercel Anda di sini setelah deploy)*
> **Dibuat oleh:** [fahmialandevops@gmail.com](mailto:fahmialandevops@gmail.com)

---

## Fitur Utama

1. **Katalog Program Pelatihan (`/`, `/pelatihan`)**
   - Hero banner korporat dengan animasi transisi halus.
   - Pencarian real-time (*debounced*) dan 5 dropdown filter tersinkronisasi URL Query Params (`Kategori`, `Metode`, `Sertifikasi`, `Lokasi`, `Urutan`: Terpopuler / Terbaru / A–Z) + tombol `Reset Filter`.
   - Dua seksi terpisah dari database PostgreSQL: **Sertifikasi** (16 program, 12 kartu/halaman) dan **Non Sertifikasi** (14 program, 12 kartu/halaman) lengkap dengan pagination interaktif tanpa reload kasar.
2. **Halaman Detail Pelatihan & Form Pendaftaran Cepat (`/pelatihan/[slug]`)**
   - Top Hero Card 2 kolom dengan badge akreditasi, foto pelatihan, tombol CTA yang otomatis memfokuskan form pendaftaran, serta strip informasi 3 kolom (**Metode**, **Durasi**, **Lokasi**).
   - Sticky Tab Navigation Bar (`Deskripsi`, `Kurikulum`, `Persyaratan`, `Fasilitas`, `Tempat & Jadwal`, `Review`) dengan indikator aktif otomatis mengikuti posisi scroll.
   - Accordion kurikulum interaktif (`Kelompok Dasar`, `Kelompok Inti`, `Kelompok Penunjang`), tabel jadwal berkepala Dark Navy (`#07162B`) dengan klik `"Pilih Jadwal"` yang langsung mengisi dropdown jadwal pada form kanan.
   - Sticky Quick Registration Form dengan validasi Zod real-time, pengurangan sisa kuota kursi secara atomik (`prisma.$transaction`), notifikasi toast, serta modal bukti tiket unik `FGM-2026-XXXX`.
   - Rekomendasi 3 pelatihan terkait di bagian bawah + halaman `not-found.tsx` untuk slug yang tidak ditemukan.
3. **Wizard Pendaftaran Bertahap 3 Langkah (`/pendaftaran`)**
   - Split-card layout responsif (panel kiri gradien `#07162B` $\rightarrow$ `#135296` + panel kanan wizard dengan progress bar 3 segmen hijau `#10B981`).
   - **Langkah 1:** Kebutuhan Pelatihan (autocomplete dari database + pre-fill otomatis via `?course=...`, jumlah peserta, nama perusahaan wajib).
   - **Langkah 2:** Data PIC & Preferensi Pelaksanaan (`In-House Training`, `Public Online`, `Public Offline`, estimasi tanggal, catatan).
   - **Langkah 3:** Ringkasan data dengan tombol `"Ubah"` per tahap, checkbox persetujuan, dan penyimpanan atomik menghasilkan nomor tiket `FGM-2026-XXXX`.
4. **Navigasi Global & Halaman Pendukung**
   - Sticky `Navbar` dengan dropdown `Pelatihan`, **Quick Search Modal** live ke database, dan mobile drawer responsif.
   - Halaman profil & informasi lengkap: `/tentang-kami`, `/artikel`, `/aktivitas`, dan `/kontak`.
   - `Footer` Dark Navy (`#07162B`) lengkap dengan alamat Yogyakarta, badge **ALPK3 Indonesia**, **ISO 9001:2015**, **ISO 45001:2018**, kontak, dan media sosial.

---

## Arsitektur MVC pada Next.js App Router

Proyek ini memisahkan tanggung jawab setiap lapisan secara ketat (*Separation of Concerns*):

| Lapisan | Direktori | Tanggung Jawab |
| :--- | :--- | :--- |
| **Model** | `prisma/schema.prisma`, `src/lib/prisma.ts`, `src/models/` | Definisi skema PostgreSQL, singleton Prisma Client, query katalog/filter/detail, serta transaksi atomik pendaftaran & pengurangan kuota kursi. |
| **Validator** | `src/validators/` | Skema validasi Zod berbahasa Indonesia (`quickRegistrationSchema`, `wizardStep1-3Schema`, `multiStepRegistrationSchema`) yang dipakai bersama oleh Frontend dan Controller. |
| **Controller & Actions** | `src/controllers/`, `src/actions/` | Orkestrasi logika bisnis, format tanggal Indonesia, metadata pagination, generator kode tiket unik `FGM-2026-XXXX`, dan Next.js Server Actions (`"use server"`). |
| **View** | `src/app/`, `src/components/` | Rendering UI SSR/CSR dengan Tailwind CSS v4, state interaktif, toast, dan modal. **Nol import Prisma maupun Model langsung di lapisan View.** |

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components / PPR)
- **Bahasa:** TypeScript 5
- **Styling & Ikon:** Tailwind CSS v4, `lucide-react`, `clsx`, `tailwind-merge`
- **Database & ORM:** PostgreSQL (Supabase) + Prisma ORM v6
- **Validasi:** Zod v4
- **Font:** Google Fonts (`Plus Jakarta Sans` & `Playfair Display`)

---

## Cara Menjalankan di Lokal

### 1. Clone Repository & Install Dependencies
```bash
git clone https://github.com/FAHMIALAN/fresh-consultant-web.git
cd fresh-consultant-web
npm install
```

### 2. Konfigurasi Environment Variables
Salin `.env.example` menjadi `.env`, lalu isi kredensial PostgreSQL Supabase Anda:
```bash
cp .env.example .env
```

Daftar variabel yang diperlukan di `.env`:
```env
# 1. Koneksi Transaction Pooler (Port 6543 + pgbouncer) untuk runtime aplikasi & Vercel Serverless
DATABASE_URL="postgresql://postgres.<PROJECT_REF>:<PASSWORD>@aws-0-<REGION>.pooler.supabase.com:6543/postgres?pgbouncer=true"

# 2. Koneksi Direct Database (Port 5432) khusus migrasi Prisma (db push / migrate)
DIRECT_URL="postgresql://postgres:<PASSWORD>@db.<PROJECT_REF>.supabase.co:5432/postgres"

# Kredensial Admin & Base URL Aplikasi
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="GantiDenganPasswordKuat!"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 3. Sinkronisasi Skema Database & Seeding Data Awal
```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```
Seeder akan mengisi database secara *idempotent* dengan **30 program pelatihan** (16 Sertifikasi & 14 Non-Sertifikasi), **217 modul kurikulum**, **61 jadwal aktif**, dan **7 review alumni**.

### 4. Jalankan Development Server / Production Build
```bash
# Mode Development
npm run dev

# Cek TypeScript, ESLint, dan Production Build
npx tsc --noEmit
npm run lint
npm run build
npm run start
```
Buka [http://localhost:3000](http://localhost:3000) di browser.

---

## Transparansi Penggunaan AI & Kontribusi Mandiri

Sesuai ketentuan teknis pengerjaan, berikut rincian bagian yang dibantu oleh AI dan bagian yang dianalisis, diarahkan, serta diperbaiki secara mandiri:

### Bagian yang Dibantu AI
- *Scaffolding* awal proyek Next.js App Router, konfigurasi token warna Tailwind CSS v4, dan pemetaan struktur folder MVC.
- Pembuatan draf awal skema `prisma/schema.prisma`, dataset seeder 30 program K3 Indonesia (`prisma/seed.ts`), serta *boilerplate* komponen UI sesuai 3 referensi desain (`Design 1.1`–`1.3`).
- Penulisan skema validasi Zod berbahasa Indonesia dan utilitas pemformatan tanggal Indonesia.

### Bagian yang Dianalisis, Diuji & Diperbaiki Secara Mandiri
1. **Desain Arsitektur & Penataan Repositori:** Menetapkan aturan ketat pemisahan MVC (memastikan nol import Prisma/Model di lapisan View), menata ulang aset non-project ke luar repositori, serta mengamankan kredensial `.env` melalui `.gitignore` dan `.env.example`.
2. **Integrasi Supabase & Prisma:** Menyiapkan koneksi Transaction Pooler (port `6543` dengan `pgbouncer=true`) untuk Vercel serverless serta Direct Connection (port `5432`) untuk migrasi skema, dan menambahkan `"postinstall": "prisma generate"` di `package.json`.
3. **Debugging & Perbaikan Bug dari Pengujian Langsung:**
   - **Perbaikan Navigasi Navbar & Footer:** Menemukan menu `Tentang Kami`, `Artikel`, `Aktivitas`, dan `Kontak` awalnya belum berpindah halaman karena mengarah ke anchor hash di root; diperbaiki dengan membangun halaman asli `/tentang-kami`, `/artikel`, `/aktivitas`, dan `/kontak` serta memperbarui status menu aktif.
   - **Perbaikan Error `NEXT_REDIRECT` Next.js 16:** Menemukan error validasi `instant` prerender saat `src/app/page.tsx` memanggil `redirect("/pelatihan")` dengan `cacheComponents` aktif; diperbaiki dengan merender halaman katalog secara langsung pada route `/`.
   - **Perbaikan Prerender `<Suspense>` pada `Navbar`:** Membungkus `<Navbar />` (pengguna `usePathname()`) dalam `<Suspense>` ber-fallback `h-20` di `src/app/layout.tsx` agar `npm run build` sukses tanpa *layout shift*.
   - **Perbaikan Aturan React 19 ESLint (`set-state-in-effect`):** Memindahkan update state pencarian di Quick Search Modal ke dalam callback async debounce.
4. **Quality Assurance End-to-End:** Memverifikasi langsung alur filter URL, pagination halaman 2, pengurangan kuota kursi atomik pada form pendaftaran cepat, validasi per langkah pada wizard 3 langkah, pengecekan data di Supabase, serta uji `npm run build` hingga bebas error dan warning.
