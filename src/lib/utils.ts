import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const BULAN_INDONESIA = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

/**
 * Memformat objek Date / ISO string menjadi format tanggal Indonesia.
 * Contoh: "12 September 2026"
 */
export function formatTanggalIndonesia(dateInput: Date | string): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) {
    return "-";
  }

  const day = date.getUTCDate();
  const month = BULAN_INDONESIA[date.getUTCMonth()];
  const year = date.getUTCFullYear();

  return `${day} ${month} ${year}`;
}

/**
 * Memformat rentang dua tanggal menjadi format Indonesia yang ringkas.
 * Contoh: "12 - 15 Januari 2027" atau "21 Januari 2027" jika hari sama.
 */
export function formatRentangTanggalIndonesia(
  startInput: Date | string,
  endInput: Date | string
): string {
  const start =
    typeof startInput === "string" ? new Date(startInput) : startInput;
  const end = typeof endInput === "string" ? new Date(endInput) : endInput;

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return "-";
  }

  const sDay = start.getUTCDate();
  const sMonth = start.getUTCMonth();
  const sYear = start.getUTCFullYear();

  const eDay = end.getUTCDate();
  const eMonth = end.getUTCMonth();
  const eYear = end.getUTCFullYear();

  if (sYear === eYear && sMonth === eMonth && sDay === eDay) {
    return `${sDay} ${BULAN_INDONESIA[sMonth]} ${sYear}`;
  }

  if (sYear === eYear && sMonth === eMonth) {
    return `${sDay} - ${eDay} ${BULAN_INDONESIA[sMonth]} ${sYear}`;
  }

  if (sYear === eYear) {
    return `${sDay} ${BULAN_INDONESIA[sMonth]} - ${eDay} ${BULAN_INDONESIA[eMonth]} ${sYear}`;
  }

  return `${sDay} ${BULAN_INDONESIA[sMonth]} ${sYear} - ${eDay} ${BULAN_INDONESIA[eMonth]} ${eYear}`;
}

/**
 * Menghasilkan kandidat kode tiket unik berformat FGM-2026-XXXX.
 */
export function generateTicketCodeCandidate(): string {
  const randomFourDigits = Math.floor(1000 + Math.random() * 9000);
  return `FGM-2026-${randomFourDigits}`;
}
