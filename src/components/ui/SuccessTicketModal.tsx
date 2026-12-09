"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Phone,
  Ticket,
  User,
  Users,
  X,
} from "lucide-react";
import { useToast } from "./ToastProvider";

export interface SuccessTicketSummary {
  ticketCode: string;
  courseName: string;
  fullName: string;
  companyName: string;
  email: string;
  phoneWhatsapp: string;
  participantCount: number;
  scheduleLabel?: string | null;
  preferredMethod?: string | null;
}

interface SuccessTicketModalProps {
  open: boolean;
  onClose: () => void;
  summary: SuccessTicketSummary | null;
}

export function SuccessTicketModal({
  open,
  onClose,
  summary,
}: SuccessTicketModalProps) {
  const [copied, setCopied] = useState(false);
  const toast = useToast();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open || !summary) {
    return null;
  }

  const handleCopyTicket = async () => {
    try {
      await navigator.clipboard.writeText(summary.ticketCode);
      setCopied(true);
      toast.success(
        "Kode Tiket Disalin",
        `Kode ${summary.ticketCode} berhasil disalin ke clipboard.`
      );
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error(
        "Gagal Menyalin",
        "Silakan salin kode tiket secara manual dari layar."
      );
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-ticket-modal-title"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Bagian Header Modal */}
        <div className="relative bg-brand-navy px-6 pt-7 pb-6 text-white">
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="absolute top-4 right-4 rounded-full p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-400/40">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                Registrasi Terkonfirmasi
              </p>
              <h2
                id="success-ticket-modal-title"
                className="mt-0.5 text-xl font-bold text-white"
              >
                Pendaftaran Berhasil Dikirim
              </h2>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Terima kasih telah mendaftar di{" "}
            <span className="font-semibold text-white">FRESH Consultant</span>.
            Tim admin kami akan segera menghubungi Anda melalui WhatsApp atau
            Email.
          </p>
        </div>

        {/* Isi Modal */}
        <div className="space-y-5 p-6">
          {/* Kode Tiket Box */}
          <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-blue-100 bg-brand-soft/80 p-4 sm:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-primary text-white">
                <Ticket className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Nomor Tiket Pendaftaran
                </p>
                <p className="font-mono text-xl font-extrabold tracking-wider text-brand-primary">
                  {summary.ticketCode}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyTicket}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-brand-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-primary-hover sm:w-auto"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Tersalin
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Salin Kode Tiket
                </>
              )}
            </button>
          </div>

          {/* Ringkasan Data */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
            <p className="mb-3 text-xs font-bold tracking-wider text-slate-500 uppercase">
              Ringkasan Pendaftaran
            </p>
            <dl className="space-y-2.5 text-sm">
              <div className="flex items-start justify-between gap-4">
                <dt className="shrink-0 text-slate-500">Program</dt>
                <dd className="text-right font-semibold text-slate-900">
                  {summary.courseName}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="flex items-center gap-1.5 text-slate-500">
                  <User className="h-3.5 w-3.5 text-slate-400" />
                  Peserta / PIC
                </dt>
                <dd className="text-right font-medium text-slate-800">
                  {summary.fullName}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="flex items-center gap-1.5 text-slate-500">
                  <Building2 className="h-3.5 w-3.5 text-slate-400" />
                  Perusahaan
                </dt>
                <dd className="text-right font-medium text-slate-800">
                  {summary.companyName}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4">
                <dt className="flex items-center gap-1.5 text-slate-500">
                  <Users className="h-3.5 w-3.5 text-slate-400" />
                  Jumlah Peserta
                </dt>
                <dd className="text-right font-medium text-slate-800">
                  {summary.participantCount} Orang
                </dd>
              </div>

              {summary.scheduleLabel ? (
                <div className="flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-1.5 text-slate-500">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    Jadwal Pilihan
                  </dt>
                  <dd className="text-right font-medium text-slate-800">
                    {summary.scheduleLabel}
                  </dd>
                </div>
              ) : null}

              {summary.preferredMethod ? (
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Metode Pelatihan</dt>
                  <dd className="text-right font-medium text-slate-800">
                    {summary.preferredMethod}
                  </dd>
                </div>
              ) : null}

              <div className="flex items-center justify-between gap-4 border-t border-slate-200/70 pt-2.5 text-xs text-slate-600">
                <span className="flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5 text-slate-400" />
                  {summary.email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  {summary.phoneWhatsapp}
                </span>
              </div>
            </dl>
          </div>

          {/* Tombol Aksi */}
          <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            <Link
              href="/"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Kembali ke Katalog
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-full bg-brand-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-hover"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
