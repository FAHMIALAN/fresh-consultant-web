"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import {
  mapZodFieldErrors,
  quickRegistrationSchema,
} from "@/validators/registration.schema";
import { submitQuickRegistrationAction } from "@/actions/registration.actions";
import type { FormattedCourseSchedule } from "@/controllers/course.controller";
import {
  SuccessTicketModal,
  useToast,
  type SuccessTicketSummary,
} from "@/components/ui";
import { cn } from "@/lib/utils";

interface QuickRegisterFormProps {
  courseId: string;
  courseTitle: string;
  schedules: FormattedCourseSchedule[];
  selectedScheduleId: string;
  onChangeScheduleId: (scheduleId: string) => void;
  highlighted: boolean;
  fullNameInputRef: React.RefObject<HTMLInputElement | null>;
}

interface FormValues {
  fullName: string;
  companyName: string;
  email: string;
  phoneWhatsapp: string;
  participantCount: string;
  notes: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: "",
  companyName: "",
  email: "",
  phoneWhatsapp: "",
  participantCount: "1",
  notes: "",
};

export function QuickRegisterForm({
  courseId,
  courseTitle,
  schedules,
  selectedScheduleId,
  onChangeScheduleId,
  highlighted,
  fullNameInputRef,
}: QuickRegisterFormProps) {
  const router = useRouter();
  const toast = useToast();

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const triggerShake = () => {
    setIsShaking(true);
    window.setTimeout(() => setIsShaking(false), 400);
  };

  const [modalOpen, setModalOpen] = useState(false);
  const [ticketSummary, setTicketSummary] =
    useState<SuccessTicketSummary | null>(null);

  const buildPayload = (currentValues: FormValues, scheduleId: string) => ({
    courseId,
    scheduleId: scheduleId || "",
    fullName: currentValues.fullName,
    companyName: currentValues.companyName,
    email: currentValues.email,
    phoneWhatsapp: currentValues.phoneWhatsapp,
    participantCount: currentValues.participantCount,
    notes: currentValues.notes,
  });

  const validateSingleField = (
    fieldName: keyof FormValues,
    nextValues: FormValues
  ) => {
    const parsed = quickRegistrationSchema.safeParse(
      buildPayload(nextValues, selectedScheduleId)
    );
    if (parsed.success) {
      setFieldErrors((prev) => {
        if (!prev[fieldName]) return prev;
        const copy = { ...prev };
        delete copy[fieldName];
        return copy;
      });
      return;
    }

    const errorsMap = mapZodFieldErrors(parsed.error);
    setFieldErrors((prev) => ({
      ...prev,
      [fieldName]: errorsMap[fieldName] ?? [],
    }));
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (touched[field]) {
      validateSingleField(field, nextValues);
    }
  };

  const handleFieldBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateSingleField(field, values);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const payload = buildPayload(values, selectedScheduleId);
    const parsed = quickRegistrationSchema.safeParse(payload);

    if (!parsed.success) {
      const mapped = mapZodFieldErrors(parsed.error);
      setFieldErrors(mapped);
      setTouched({
        fullName: true,
        companyName: true,
        email: true,
        phoneWhatsapp: true,
        participantCount: true,
        notes: true,
      });

      const firstErrorMessage =
        Object.values(mapped).flat()[0] ??
        "Mohon lengkapi seluruh kolom wajib dengan benar.";
      triggerShake();
      toast.error("Validasi Pendaftaran Gagal", firstErrorMessage);
      return;
    }

    setIsSubmitting(true);
    setFieldErrors({});

    try {
      const response = await submitQuickRegistrationAction(parsed.data);

      if (!response.success || !response.ticketCode) {
        if (response.errors) {
          setFieldErrors(response.errors);
        }
        toast.error("Pendaftaran Gagal", response.message);
        return;
      }

      const selectedSchedule = schedules.find(
        (item) => item.id === selectedScheduleId
      );

      setTicketSummary({
        ticketCode: response.ticketCode,
        courseName: response.data?.courseName ?? courseTitle,
        fullName: response.data?.fullName ?? parsed.data.fullName,
        companyName: response.data?.companyName ?? parsed.data.companyName,
        email: response.data?.email ?? parsed.data.email,
        phoneWhatsapp:
          response.data?.phoneWhatsapp ?? parsed.data.phoneWhatsapp,
        participantCount:
          response.data?.participantCount ?? parsed.data.participantCount,
        scheduleLabel:
          response.data?.scheduleLabel ??
          selectedSchedule?.formattedDateRange ??
          null,
      });

      setModalOpen(true);
      toast.success(
        "Pendaftaran Berhasil!",
        `Nomor tiket Anda: ${response.ticketCode}`
      );

      setValues(INITIAL_VALUES);
      setTouched({});
      setFieldErrors({});
      router.refresh();
    } catch {
      toast.error(
        "Gagal Terhubung ke Server",
        "Terjadi kendala jaringan. Silakan coba beberapa saat lagi."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedSchedule = schedules.find((s) => s.id === selectedScheduleId);

  const getFieldError = (field: string): string | undefined =>
    fieldErrors[field]?.[0];

  const isFieldValid = (field: keyof FormValues): boolean =>
    Boolean(touched[field]) &&
    Boolean(values[field].trim()) &&
    !getFieldError(field);

  return (
    <>
      <div
        id="quick-register-card"
        className={cn(
          "sticky top-36 rounded-2xl border bg-white p-6 shadow-lg shadow-slate-900/5 transition-all duration-300",
          highlighted
            ? "border-brand-primary ring-4 ring-brand-primary/20"
            : "border-slate-200/90",
          isShaking && "animate-shake"
        )}
      >
        <div className="mb-5 border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold text-slate-900">
            Formulir Pendaftaran Cepat
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Lengkapi data singkat di bawah ini untuk mengamankan kursi pelatihan
            Anda.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Nama Lengkap */}
          <div>
            <label
              htmlFor="qr-fullName"
              className="mb-1.5 block text-xs font-semibold text-slate-800"
            >
              Nama Lengkap <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                ref={fullNameInputRef}
                id="qr-fullName"
                name="fullName"
                type="text"
                value={values.fullName}
                onChange={(e) => handleFieldChange("fullName", e.target.value)}
                onBlur={() => handleFieldBlur("fullName")}
                placeholder="Masukkan nama lengkap Anda"
                className={cn(
                  "w-full rounded-full border bg-white py-2.5 pr-10 pl-4 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none",
                  getFieldError("fullName")
                    ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
                    : isFieldValid("fullName")
                      ? "border-emerald-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15"
                      : "border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                )}
              />
              {isFieldValid("fullName") ? (
                <CheckCircle2 className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-emerald-500" />
              ) : getFieldError("fullName") ? (
                <AlertCircle className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-rose-500" />
              ) : null}
            </div>
            {getFieldError("fullName") ? (
              <p className="mt-1 pl-2 text-xs text-rose-600">
                {getFieldError("fullName")}
              </p>
            ) : null}
          </div>

          {/* Nama Perusahaan */}
          <div>
            <label
              htmlFor="qr-companyName"
              className="mb-1.5 block text-xs font-semibold text-slate-800"
            >
              Nama Perusahaan <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                id="qr-companyName"
                name="companyName"
                type="text"
                value={values.companyName}
                onChange={(e) =>
                  handleFieldChange("companyName", e.target.value)
                }
                onBlur={() => handleFieldBlur("companyName")}
                placeholder="Masukkan nama perusahaan / instansi"
                className={cn(
                  "w-full rounded-full border bg-white py-2.5 pr-10 pl-4 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none",
                  getFieldError("companyName")
                    ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
                    : isFieldValid("companyName")
                      ? "border-emerald-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15"
                      : "border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                )}
              />
              {isFieldValid("companyName") ? (
                <CheckCircle2 className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-emerald-500" />
              ) : getFieldError("companyName") ? (
                <AlertCircle className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-rose-500" />
              ) : null}
            </div>
            {getFieldError("companyName") ? (
              <p className="mt-1 pl-2 text-xs text-rose-600">
                {getFieldError("companyName")}
              </p>
            ) : null}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="qr-email"
              className="mb-1.5 block text-xs font-semibold text-slate-800"
            >
              Email <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                id="qr-email"
                name="email"
                type="email"
                value={values.email}
                onChange={(e) => handleFieldChange("email", e.target.value)}
                onBlur={() => handleFieldBlur("email")}
                placeholder="nama@perusahaan.co.id"
                className={cn(
                  "w-full rounded-full border bg-white py-2.5 pr-10 pl-4 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none",
                  getFieldError("email")
                    ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
                    : isFieldValid("email")
                      ? "border-emerald-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15"
                      : "border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                )}
              />
              {isFieldValid("email") ? (
                <CheckCircle2 className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-emerald-500" />
              ) : getFieldError("email") ? (
                <AlertCircle className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-rose-500" />
              ) : null}
            </div>
            {getFieldError("email") ? (
              <p className="mt-1 pl-2 text-xs text-rose-600">
                {getFieldError("email")}
              </p>
            ) : null}
          </div>

          {/* Nomor Telepon / WhatsApp */}
          <div>
            <label
              htmlFor="qr-phoneWhatsapp"
              className="mb-1.5 block text-xs font-semibold text-slate-800"
            >
              Nomor Telepon / WhatsApp <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <input
                id="qr-phoneWhatsapp"
                name="phoneWhatsapp"
                type="tel"
                value={values.phoneWhatsapp}
                onChange={(e) =>
                  handleFieldChange("phoneWhatsapp", e.target.value)
                }
                onBlur={() => handleFieldBlur("phoneWhatsapp")}
                placeholder="Contoh: 081234567890"
                className={cn(
                  "w-full rounded-full border bg-white py-2.5 pr-10 pl-4 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none",
                  getFieldError("phoneWhatsapp")
                    ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
                    : isFieldValid("phoneWhatsapp")
                      ? "border-emerald-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15"
                      : "border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                )}
              />
              {isFieldValid("phoneWhatsapp") ? (
                <CheckCircle2 className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-emerald-500" />
              ) : getFieldError("phoneWhatsapp") ? (
                <AlertCircle className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-rose-500" />
              ) : null}
            </div>
            {getFieldError("phoneWhatsapp") ? (
              <p className="mt-1 pl-2 text-xs text-rose-600">
                {getFieldError("phoneWhatsapp")}
              </p>
            ) : null}
          </div>

          {/* Jumlah Peserta */}
          <div>
            <label
              htmlFor="qr-participantCount"
              className="mb-1.5 block text-xs font-semibold text-slate-800"
            >
              Jumlah Peserta <span className="text-rose-500">*</span>
            </label>
            <input
              id="qr-participantCount"
              name="participantCount"
              type="number"
              min={1}
              max={500}
              value={values.participantCount}
              onChange={(e) =>
                handleFieldChange("participantCount", e.target.value)
              }
              onBlur={() => handleFieldBlur("participantCount")}
              placeholder="1"
              className={cn(
                "w-full rounded-full border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none",
                getFieldError("participantCount")
                  ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
                  : "border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
              )}
            />
            {getFieldError("participantCount") ? (
              <p className="mt-1 pl-2 text-xs text-rose-600">
                {getFieldError("participantCount")}
              </p>
            ) : null}
          </div>

          {/* Jadwal Pilihan */}
          <div>
            <label
              htmlFor="qr-scheduleId"
              className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-800"
            >
              <span>Jadwal Pilihan (Opsional)</span>
              {selectedSchedule ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                  <CheckCircle2 className="h-3 w-3" />
                  Terpilih
                </span>
              ) : null}
            </label>
            <div className="relative">
              <Calendar className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <select
                id="qr-scheduleId"
                name="scheduleId"
                value={selectedScheduleId}
                onChange={(e) => onChangeScheduleId(e.target.value)}
                className={cn(
                  "w-full appearance-none rounded-full border bg-white py-2.5 pr-4 pl-10 text-xs font-medium text-slate-800 transition-colors focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15 focus:outline-none sm:text-sm",
                  selectedScheduleId
                    ? "border-brand-primary bg-brand-soft/40 text-brand-primary"
                    : "border-slate-200"
                )}
              >
                <option value="">Fleksibel / Konsultasi Jadwal</option>
                {schedules.map((sch) => (
                  <option
                    key={sch.id}
                    value={sch.id}
                    disabled={sch.quotaRemaining <= 0}
                  >
                    {sch.formattedDateRange} ({sch.quotaRemaining} kursi)
                  </option>
                ))}
              </select>
            </div>
            {getFieldError("scheduleId") ? (
              <p className="mt-1 pl-2 text-xs text-rose-600">
                {getFieldError("scheduleId")}
              </p>
            ) : null}
          </div>

          {/* Catatan Tambahan */}
          <div>
            <label
              htmlFor="qr-notes"
              className="mb-1.5 block text-xs font-semibold text-slate-800"
            >
              Catatan Tambahan (Opsional)
            </label>
            <textarea
              id="qr-notes"
              name="notes"
              rows={3}
              value={values.notes}
              onChange={(e) => handleFieldChange("notes", e.target.value)}
              onBlur={() => handleFieldBlur("notes")}
              placeholder="Tulis pertanyaan, permintaan penawaran, atau kebutuhan khusus..."
              className="w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15 focus:outline-none"
            />
          </div>

          {/* Tombol Kirim Pendaftaran */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-primary-hover hover:shadow-md active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-75 disabled:hover:translate-y-0"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Memproses Pendaftaran...
              </>
            ) : (
              "Daftar Pelatihan Sekarang"
            )}
          </button>

          <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-[11px] text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-primary" />
            Data Anda aman &amp; ditangani langsung oleh tim resmi PJK3.
          </p>
        </form>
      </div>

      <SuccessTicketModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        summary={ticketSummary}
      />
    </>
  );
}
