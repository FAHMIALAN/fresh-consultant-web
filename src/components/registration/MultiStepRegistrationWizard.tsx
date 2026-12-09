"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Edit3,
  Loader2,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import type { CourseOptionSummary } from "@/controllers/course.controller";
import {
  mapZodFieldErrors,
  multiStepRegistrationSchema,
  PREFERRED_METHOD_OPTIONS,
  wizardStep1Schema,
  wizardStep2Schema,
  wizardStep3Schema,
} from "@/validators/registration.schema";
import { submitMultiStepRegistrationAction } from "@/actions/registration.actions";
import {
  SuccessTicketModal,
  useToast,
  type SuccessTicketSummary,
} from "@/components/ui";
import { cn } from "@/lib/utils";

const WIZARD_SIDE_IMAGE =
  "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=960&q=85";

const STEP_META = [
  {
    step: 1 as const,
    stageName: "Kebutuhan Pelatihan",
    sectionHeading: "Informasi Pelatihan",
  },
  {
    step: 2 as const,
    stageName: "Data Perusahaan & PIC",
    sectionHeading: "Data PIC & Preferensi Pelaksanaan",
  },
  {
    step: 3 as const,
    stageName: "Konfirmasi Data",
    sectionHeading: "Ringkasan & Konfirmasi Pendaftaran",
  },
];

interface MultiStepRegistrationWizardProps {
  courseOptions: CourseOptionSummary[];
  initialCourseId?: string;
  initialCourseTitle?: string;
}

interface WizardFormState {
  courseId: string;
  courseTitle: string;
  participantCount: string;
  companyName: string;
  picName: string;
  jobTitle: string;
  email: string;
  phoneWhatsapp: string;
  preferredMethod: (typeof PREFERRED_METHOD_OPTIONS)[number];
  estimatedDate: string;
  notes: string;
  agreeTerms: boolean;
}

export function MultiStepRegistrationWizard({
  courseOptions,
  initialCourseId = "",
  initialCourseTitle = "",
}: MultiStepRegistrationWizardProps) {
  const toast = useToast();

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [stepDirection, setStepDirection] = useState<"forward" | "backward">(
    "forward"
  );
  const [isShaking, setIsShaking] = useState(false);

  const triggerShake = () => {
    setIsShaking(true);
    window.setTimeout(() => setIsShaking(false), 400);
  };

  const goToStep = (nextStep: 1 | 2 | 3) => {
    setStepDirection(nextStep >= currentStep ? "forward" : "backward");
    setFieldErrors({});
    setCurrentStep(nextStep);
  };
  const [formState, setFormState] = useState<WizardFormState>({
    courseId: initialCourseId,
    courseTitle: initialCourseTitle,
    participantCount: "",
    companyName: "",
    picName: "",
    jobTitle: "",
    email: "",
    phoneWhatsapp: "",
    preferredMethod: "In-House Training",
    estimatedDate: "",
    notes: "",
    agreeTerms: false,
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [ticketSummary, setTicketSummary] =
    useState<SuccessTicketSummary | null>(null);

  const suggestionBlurTimer = useRef<number | null>(null);

  const filteredSuggestions = useMemo(() => {
    const keyword = formState.courseTitle.trim().toLowerCase();
    if (!keyword) {
      return courseOptions.slice(0, 6);
    }
    return courseOptions
      .filter(
        (item) =>
          item.title.toLowerCase().includes(keyword) ||
          item.fullTitle.toLowerCase().includes(keyword) ||
          item.category.toLowerCase().includes(keyword)
      )
      .slice(0, 6);
  }, [courseOptions, formState.courseTitle]);

  const activeMeta = STEP_META[currentStep - 1];

  const clearFieldError = (field: string) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
  };

  const updateField = <K extends keyof WizardFormState>(
    field: K,
    value: WizardFormState[K]
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    clearFieldError(field);
  };

  const getFieldError = (field: string): string | undefined =>
    fieldErrors[field]?.[0];

  const handleNextFromStep1 = () => {
    const parsed = wizardStep1Schema.safeParse({
      courseId: formState.courseId,
      courseTitle: formState.courseTitle,
      participantCount: formState.participantCount,
      companyName: formState.companyName,
    });

    if (!parsed.success) {
      const errors = mapZodFieldErrors(parsed.error);
      setFieldErrors(errors);
      const firstMsg =
        Object.values(errors).flat()[0] ??
        "Mohon lengkapi informasi pelatihan sebelum melanjutkan.";
      triggerShake();
      toast.error("Langkah 1 Belum Lengkap", firstMsg);
      return;
    }

    goToStep(2);
  };

  const handleNextFromStep2 = () => {
    const parsed = wizardStep2Schema.safeParse({
      picName: formState.picName,
      jobTitle: formState.jobTitle,
      email: formState.email,
      phoneWhatsapp: formState.phoneWhatsapp,
      preferredMethod: formState.preferredMethod,
      estimatedDate: formState.estimatedDate,
      notes: formState.notes,
    });

    if (!parsed.success) {
      const errors = mapZodFieldErrors(parsed.error);
      setFieldErrors(errors);
      const firstMsg =
        Object.values(errors).flat()[0] ??
        "Mohon lengkapi data PIC dan preferensi pelaksanaan dengan benar.";
      triggerShake();
      toast.error("Langkah 2 Belum Lengkap", firstMsg);
      return;
    }

    goToStep(3);
  };

  const handleFinalSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const step3Check = wizardStep3Schema.safeParse({
      agreeTerms: formState.agreeTerms,
    });

    if (!step3Check.success) {
      const errors = mapZodFieldErrors(step3Check.error);
      setFieldErrors(errors);
      triggerShake();
      toast.error(
        "Persetujuan Diperlukan",
        errors.agreeTerms?.[0] ?? "Centang pernyataan persetujuan data terlebih dahulu."
      );
      return;
    }

    const fullCheck = multiStepRegistrationSchema.safeParse(formState);
    if (!fullCheck.success) {
      const errors = mapZodFieldErrors(fullCheck.error);
      setFieldErrors(errors);
      const firstMsg =
        Object.values(errors).flat()[0] ??
        "Beberapa data pendaftaran belum valid. Silakan periksa kembali.";
      toast.error("Validasi Pendaftaran Gagal", firstMsg);
      return;
    }

    setIsSubmitting(true);
    setFieldErrors({});

    try {
      const response = await submitMultiStepRegistrationAction(fullCheck.data);

      if (!response.success || !response.ticketCode) {
        if (response.errors) {
          setFieldErrors(response.errors);
        }
        toast.error("Pendaftaran Gagal", response.message);
        return;
      }

      setTicketSummary({
        ticketCode: response.ticketCode,
        courseName: response.data?.courseName ?? fullCheck.data.courseTitle,
        fullName: response.data?.fullName ?? fullCheck.data.picName,
        companyName: response.data?.companyName ?? fullCheck.data.companyName,
        email: response.data?.email ?? fullCheck.data.email,
        phoneWhatsapp:
          response.data?.phoneWhatsapp ?? fullCheck.data.phoneWhatsapp,
        participantCount:
          response.data?.participantCount ?? fullCheck.data.participantCount,
        preferredMethod:
          response.data?.preferredMethod ?? fullCheck.data.preferredMethod,
      });

      setModalOpen(true);
      toast.success(
        "Pendaftaran Berhasil Dikirim!",
        `Kode booking Anda: ${response.ticketCode}`
      );

      // Reset wizard untuk pendaftaran berikutnya
      setFormState({
        courseId: "",
        courseTitle: "",
        participantCount: "",
        companyName: "",
        picName: "",
        jobTitle: "",
        email: "",
        phoneWhatsapp: "",
        preferredMethod: "In-House Training",
        estimatedDate: "",
        notes: "",
        agreeTerms: false,
      });
      setCurrentStep(1);
    } catch {
      toast.error(
        "Gagal Terhubung ke Server",
        "Terjadi gangguan koneksi. Silakan coba kirim ulang pendaftaran."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const parsedParticipantDisplay = useMemo(() => {
    const match = formState.participantCount.trim().match(/^\d+/);
    return match ? `${match[0]} Peserta` : formState.participantCount || "-";
  }, [formState.participantCount]);

  return (
    <>
      <div
        className={cn(
          "animate-hero-fade mx-auto my-8 max-w-5xl overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl shadow-slate-900/10 sm:my-12",
          isShaking && "animate-shake"
        )}
      >
        <div className="grid grid-cols-1 lg:min-h-[560px] lg:grid-cols-12">
          {/* PANEL KIRI (~35% / 4 kolom di desktop, banner header di mobile) */}
          <div className="relative flex min-h-[210px] flex-col justify-between overflow-hidden bg-gradient-to-b from-[#07162B] via-[#0B2A52] to-[#135296] text-white lg:col-span-4 lg:min-h-full">
            {/* Foto Latar Belakang Teknisi K3 */}
            <Image
              src={WIZARD_SIDE_IMAGE}
              alt="Teknisi K3 PT FRESH GALANG MANDIRI berhelm putih memegang tablet"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 380px"
              className="object-cover object-center opacity-50 mix-blend-luminosity lg:object-[center_65%] lg:opacity-65"
            />

            {/* Lapisan Gradien Biru Tua ke Biru Utama */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#07162B]/95 via-[#07162B]/65 to-[#135296]/85"
            />

            {/* Ornamen Cincin Dekoratif Transparan */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 360"
              fill="none"
              className="animate-float-slow pointer-events-none absolute -right-12 -bottom-10 h-64 w-64 text-blue-300/20 lg:h-72 lg:w-72"
            >
              <circle
                cx="180"
                cy="180"
                r="105"
                stroke="currentColor"
                strokeWidth="22"
              />
              <circle
                cx="180"
                cy="180"
                r="155"
                stroke="currentColor"
                strokeWidth="14"
              />
            </svg>

            {/* Teks Judul di Bagian Atas Panel */}
            <div className="relative z-10 p-6 sm:p-8">
              <h1 className="text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
                Pendaftaran
                <br className="hidden lg:inline" /> Pelatihan
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-200/90">
                Lengkapi data secara bertahap
              </p>
            </div>

            {/* Lencana Kepercayaan di Bawah Panel (Desktop) */}
            <div className="relative z-10 hidden p-6 lg:block">
              <div className="rounded-xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md">
                <p className="flex items-center gap-2 text-xs font-semibold text-white">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  PJK3 Resmi Kemnaker RI &amp; ISO 9001/45001
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-200/90">
                  Dapatkan estimasi penawaran In-House maupun jadwal Public
                  Training secara cepat.
                </p>
              </div>
            </div>
          </div>

          {/* PANEL KANAN (~65% / 8 kolom di desktop) */}
          <div className="flex flex-col p-6 sm:p-8 lg:col-span-8 lg:p-10">
            {/* Judul Utama & Indikator Progres 3 Tahap */}
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Daftarkan kebutuhan pelatihan Anda
              </h2>

              {/* Bilah Progres 3 Tahap */}
              <div
                aria-label={`Progres pendaftaran: Langkah ${currentStep} dari 3`}
                className="mt-4 grid grid-cols-3 gap-2.5"
              >
                {[1, 2, 3].map((stepNum) => {
                  const isCompletedOrActive = stepNum <= currentStep;
                  return (
                    <div
                      key={stepNum}
                      className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
                    >
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-300",
                          isCompletedOrActive
                            ? "w-full bg-brand-success"
                            : "w-0 bg-brand-success"
                        )}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="mt-2 flex items-center justify-between text-xs font-medium text-slate-400">
                <span>Langkah {currentStep} dari 3</span>
                <span className="text-slate-500">{activeMeta.stageName}</span>
              </div>
            </div>

            {/* Sub-header Tahap Aktif */}
            <div className="mt-7 border-b border-slate-200 pb-3">
              <h3 className="text-sm font-bold text-brand-primary sm:text-base">
                {activeMeta.sectionHeading}
              </h3>
            </div>

            {/* Konten Form Per Langkah */}
            <form
              onSubmit={handleFinalSubmit}
              noValidate
              className="mt-6 flex flex-1 flex-col"
            >
              {/* ================= LANGKAH 1 ================= */}
              {currentStep === 1 ? (
                <div
                  key="step-1"
                  className={cn(
                    "flex flex-1 flex-col",
                    stepDirection === "forward"
                      ? "animate-step-forward"
                      : "animate-step-backward"
                  )}
                >
                  <div className="space-y-5">
                    {/* Baris 1: 2 Kolom (Judul Pelatihan + Jumlah Peserta) */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {/* Judul Pelatihan dengan Autocomplete */}
                      <div className="relative">
                        <label
                          htmlFor="wiz-courseTitle"
                          className="mb-1.5 block text-xs font-semibold text-slate-800 sm:text-sm"
                        >
                          Judul Pelatihan
                        </label>
                        <input
                          id="wiz-courseTitle"
                          type="text"
                          autoComplete="off"
                          value={formState.courseTitle}
                          onFocus={() => setShowSuggestions(true)}
                          onBlur={() => {
                            suggestionBlurTimer.current = window.setTimeout(
                              () => setShowSuggestions(false),
                              180
                            );
                          }}
                          onChange={(e) => {
                            updateField("courseTitle", e.target.value);
                            if (formState.courseId) {
                              updateField("courseId", "");
                            }
                            setShowSuggestions(true);
                          }}
                          placeholder="Masukan judul pelatihan"
                          className={cn(
                            "w-full rounded-full border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none",
                            getFieldError("courseTitle")
                              ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
                              : "border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                          )}
                        />

                        {/* Daftar Saran Pelatihan Otomatis */}
                        {showSuggestions && filteredSuggestions.length > 0 ? (
                          <div className="absolute top-full right-0 left-0 z-30 mt-1.5 max-h-60 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl">
                            <p className="flex items-center gap-1 px-2.5 py-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                              <Sparkles className="h-3 w-3 text-brand-primary" />
                              Saran Program Aktif
                            </p>
                            {filteredSuggestions.map((option) => (
                              <button
                                key={option.id}
                                type="button"
                                onMouseDown={(e) => {
                                  e.preventDefault();
                                  if (suggestionBlurTimer.current) {
                                    window.clearTimeout(
                                      suggestionBlurTimer.current
                                    );
                                  }
                                  updateField("courseId", option.id);
                                  updateField("courseTitle", option.fullTitle);
                                  setShowSuggestions(false);
                                }}
                                className="flex w-full flex-col rounded-xl px-3 py-2 text-left transition-colors hover:bg-brand-soft/80"
                              >
                                <span className="line-clamp-1 text-xs font-semibold text-slate-900">
                                  {option.title}
                                </span>
                                <span className="text-[11px] text-slate-500">
                                  {option.category} • {option.location}
                                </span>
                              </button>
                            ))}
                          </div>
                        ) : null}

                        {getFieldError("courseTitle") ? (
                          <p className="mt-1.5 pl-2 text-xs text-rose-600">
                            {getFieldError("courseTitle")}
                          </p>
                        ) : null}
                      </div>

                      {/* Jumlah Peserta */}
                      <div>
                        <label
                          htmlFor="wiz-participantCount"
                          className="mb-1.5 block text-xs font-semibold text-slate-800 sm:text-sm"
                        >
                          Jumlah Peserta
                        </label>
                        <input
                          id="wiz-participantCount"
                          type="text"
                          inputMode="numeric"
                          value={formState.participantCount}
                          onChange={(e) =>
                            updateField("participantCount", e.target.value)
                          }
                          placeholder="Contoh : 10 Peserta"
                          className={cn(
                            "w-full rounded-full border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none",
                            getFieldError("participantCount")
                              ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
                              : "border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                          )}
                        />
                        {getFieldError("participantCount") ? (
                          <p className="mt-1.5 pl-2 text-xs text-rose-600">
                            {getFieldError("participantCount")}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    {/* Baris 2: Lebar Penuh (Nama Perusahaan *) */}
                    <div>
                      <label
                        htmlFor="wiz-companyName"
                        className="mb-1.5 block text-xs font-semibold text-slate-800 sm:text-sm"
                      >
                        Nama Perusahaan <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="wiz-companyName"
                        type="text"
                        value={formState.companyName}
                        onChange={(e) =>
                          updateField("companyName", e.target.value)
                        }
                        placeholder="Masukan nama perusahaan"
                        className={cn(
                          "w-full rounded-full border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none",
                          getFieldError("companyName")
                            ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
                            : "border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                        )}
                      />
                      {getFieldError("companyName") ? (
                        <p className="mt-1.5 pl-2 text-xs text-rose-600">
                          {getFieldError("companyName")}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {/* Navigasi Bawah Langkah 1 */}
                  <div className="mt-auto flex justify-end pt-10">
                    <button
                      type="button"
                      onClick={handleNextFromStep1}
                      className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-7 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-primary-hover"
                    >
                      Selanjutnya
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : null}

              {/* ================= LANGKAH 2 ================= */}
              {currentStep === 2 ? (
                <div
                  key="step-2"
                  className={cn(
                    "flex flex-1 flex-col",
                    stepDirection === "forward"
                      ? "animate-step-forward"
                      : "animate-step-backward"
                  )}
                >
                  <div className="space-y-4">
                    {/* Baris 1: Nama PIC & Jabatan/Divisi */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="wiz-picName"
                          className="mb-1.5 block text-xs font-semibold text-slate-800 sm:text-sm"
                        >
                          Nama Lengkap PIC{" "}
                          <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="wiz-picName"
                          type="text"
                          value={formState.picName}
                          onChange={(e) =>
                            updateField("picName", e.target.value)
                          }
                          placeholder="Nama penanggung jawab"
                          className={cn(
                            "w-full rounded-full border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none",
                            getFieldError("picName")
                              ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
                              : "border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                          )}
                        />
                        {getFieldError("picName") ? (
                          <p className="mt-1 pl-2 text-xs text-rose-600">
                            {getFieldError("picName")}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="wiz-jobTitle"
                          className="mb-1.5 block text-xs font-semibold text-slate-800 sm:text-sm"
                        >
                          Jabatan / Divisi
                        </label>
                        <input
                          id="wiz-jobTitle"
                          type="text"
                          value={formState.jobTitle}
                          onChange={(e) =>
                            updateField("jobTitle", e.target.value)
                          }
                          placeholder="Contoh: HSE Manager / HRD"
                          className="w-full rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Baris 2: Email & WhatsApp */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="wiz-email"
                          className="mb-1.5 block text-xs font-semibold text-slate-800 sm:text-sm"
                        >
                          Email Perusahaan{" "}
                          <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="wiz-email"
                          type="email"
                          value={formState.email}
                          onChange={(e) => updateField("email", e.target.value)}
                          placeholder="hrd@perusahaan.co.id"
                          className={cn(
                            "w-full rounded-full border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none",
                            getFieldError("email")
                              ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
                              : "border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                          )}
                        />
                        {getFieldError("email") ? (
                          <p className="mt-1 pl-2 text-xs text-rose-600">
                            {getFieldError("email")}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="wiz-phoneWhatsapp"
                          className="mb-1.5 block text-xs font-semibold text-slate-800 sm:text-sm"
                        >
                          Nomor WhatsApp / Telepon{" "}
                          <span className="text-rose-500">*</span>
                        </label>
                        <input
                          id="wiz-phoneWhatsapp"
                          type="tel"
                          value={formState.phoneWhatsapp}
                          onChange={(e) =>
                            updateField("phoneWhatsapp", e.target.value)
                          }
                          placeholder="Contoh: 081234567890"
                          className={cn(
                            "w-full rounded-full border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none",
                            getFieldError("phoneWhatsapp")
                              ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
                              : "border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                          )}
                        />
                        {getFieldError("phoneWhatsapp") ? (
                          <p className="mt-1 pl-2 text-xs text-rose-600">
                            {getFieldError("phoneWhatsapp")}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    {/* Baris 3: Metode Pelatihan */}
                    <div>
                      <p className="mb-2 text-xs font-semibold text-slate-800 sm:text-sm">
                        Metode Pelatihan{" "}
                        <span className="text-rose-500">*</span>
                      </p>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {PREFERRED_METHOD_OPTIONS.map((option) => {
                          const isSelected =
                            formState.preferredMethod === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() =>
                                updateField("preferredMethod", option)
                              }
                              aria-pressed={isSelected}
                              className={cn(
                                "flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all sm:text-sm",
                                isSelected
                                  ? "border-brand-primary bg-brand-soft text-brand-primary shadow-2xs"
                                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                              )}
                            >
                              <span>{option}</span>
                              <span
                                className={cn(
                                  "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                                  isSelected
                                    ? "border-brand-primary bg-brand-primary text-white"
                                    : "border-slate-300 bg-white"
                                )}
                              >
                                {isSelected ? (
                                  <Check className="h-2.5 w-2.5" />
                                ) : null}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      {getFieldError("preferredMethod") ? (
                        <p className="mt-1 pl-2 text-xs text-rose-600">
                          {getFieldError("preferredMethod")}
                        </p>
                      ) : null}
                    </div>

                    {/* Baris 4: Estimasi Tanggal & Catatan Tambahan */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="wiz-estimatedDate"
                          className="mb-1.5 block text-xs font-semibold text-slate-800 sm:text-sm"
                        >
                          Estimasi Tanggal Pelaksanaan
                        </label>
                        <input
                          id="wiz-estimatedDate"
                          type="text"
                          value={formState.estimatedDate}
                          onChange={(e) =>
                            updateField("estimatedDate", e.target.value)
                          }
                          placeholder="Contoh: Februari 2027 / Fleksibel"
                          className="w-full rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="wiz-notes"
                          className="mb-1.5 block text-xs font-semibold text-slate-800 sm:text-sm"
                        >
                          Catatan Tambahan
                        </label>
                        <input
                          id="wiz-notes"
                          type="text"
                          value={formState.notes}
                          onChange={(e) => updateField("notes", e.target.value)}
                          placeholder="Lokasi site, permintaan proposal, dll."
                          className="w-full rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Navigasi Bawah Langkah 2 */}
                  <div className="mt-auto flex items-center justify-between pt-8">
                    <button
                      type="button"
                      onClick={() => goToStep(1)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-primary hover:text-brand-primary"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Sebelumnya
                    </button>

                    <button
                      type="button"
                      onClick={handleNextFromStep2}
                      className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-7 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-primary-hover"
                    >
                      Selanjutnya
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : null}

              {/* ================= LANGKAH 3 ================= */}
              {currentStep === 3 ? (
                <div
                  key="step-3"
                  className={cn(
                    "flex flex-1 flex-col",
                    stepDirection === "forward"
                      ? "animate-step-forward"
                      : "animate-step-backward"
                  )}
                >
                  <div className="space-y-4">
                    {/* Ringkasan Langkah 1 */}
                    <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4">
                      <div className="mb-3 flex items-center justify-between border-b border-slate-200/70 pb-2.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-brand-primary uppercase">
                          <Building2 className="h-3.5 w-3.5" />
                          Kebutuhan Pelatihan
                        </span>
                        <button
                          type="button"
                          onClick={() => goToStep(1)}
                          className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-primary ring-1 ring-slate-200 transition-colors hover:bg-brand-soft"
                        >
                          <Edit3 className="h-3 w-3" />
                          Ubah
                        </button>
                      </div>
                      <dl className="grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          <dt className="text-xs text-slate-500">
                            Judul Pelatihan
                          </dt>
                          <dd className="mt-0.5 font-semibold text-slate-900">
                            {formState.courseTitle}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500">
                            Nama Perusahaan
                          </dt>
                          <dd className="mt-0.5 font-semibold text-slate-900">
                            {formState.companyName}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500">
                            Jumlah Peserta
                          </dt>
                          <dd className="mt-0.5 font-semibold text-slate-900">
                            {parsedParticipantDisplay}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {/* Ringkasan Langkah 2 */}
                    <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4">
                      <div className="mb-3 flex items-center justify-between border-b border-slate-200/70 pb-2.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-brand-primary uppercase">
                          <User className="h-3.5 w-3.5" />
                          Data PIC &amp; Preferensi
                        </span>
                        <button
                          type="button"
                          onClick={() => goToStep(2)}
                          className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-primary ring-1 ring-slate-200 transition-colors hover:bg-brand-soft"
                        >
                          <Edit3 className="h-3 w-3" />
                          Ubah
                        </button>
                      </div>
                      <dl className="grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
                        <div>
                          <dt className="text-xs text-slate-500">
                            Nama Lengkap PIC
                          </dt>
                          <dd className="mt-0.5 font-semibold text-slate-900">
                            {formState.picName}
                            {formState.jobTitle
                              ? ` (${formState.jobTitle})`
                              : ""}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500">
                            Metode Pelatihan
                          </dt>
                          <dd className="mt-0.5 font-semibold text-brand-primary">
                            {formState.preferredMethod}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500">
                            Email Perusahaan
                          </dt>
                          <dd className="mt-0.5 font-medium text-slate-800">
                            {formState.email}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500">
                            Nomor WhatsApp / Telepon
                          </dt>
                          <dd className="mt-0.5 font-medium text-slate-800">
                            {formState.phoneWhatsapp}
                          </dd>
                        </div>
                        {formState.estimatedDate ? (
                          <div>
                            <dt className="text-xs text-slate-500">
                              Estimasi Tanggal
                            </dt>
                            <dd className="mt-0.5 font-medium text-slate-800">
                              {formState.estimatedDate}
                            </dd>
                          </div>
                        ) : null}
                        {formState.notes ? (
                          <div className="sm:col-span-2">
                            <dt className="text-xs text-slate-500">Catatan</dt>
                            <dd className="mt-0.5 font-medium text-slate-800">
                              {formState.notes}
                            </dd>
                          </div>
                        ) : null}
                      </dl>
                    </div>

                    {/* Checkbox Persetujuan */}
                    <div
                      className={cn(
                        "rounded-2xl border p-4 transition-colors",
                        getFieldError("agreeTerms")
                          ? "border-rose-300 bg-rose-50/50"
                          : "border-slate-200 bg-white"
                      )}
                    >
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          checked={formState.agreeTerms}
                          onChange={(e) =>
                            updateField("agreeTerms", e.target.checked)
                          }
                          className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-primary focus:ring-brand-primary"
                        />
                        <span className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                          Saya menyatakan bahwa seluruh data pendaftaran yang
                          diisikan adalah benar dan menyetujui untuk dihubungi
                          oleh tim resmi{" "}
                          <strong className="text-slate-900">
                            PT FRESH GALANG MANDIRI
                          </strong>{" "}
                          terkait jadwal dan penawaran pelatihan.
                        </span>
                      </label>
                      {getFieldError("agreeTerms") ? (
                        <p className="mt-2 pl-7 text-xs text-rose-600">
                          {getFieldError("agreeTerms")}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {/* Navigasi Bawah Langkah 3 */}
                  <div className="mt-auto flex flex-col-reverse gap-3 pt-8 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => goToStep(2)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-primary hover:text-brand-primary disabled:opacity-60"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Sebelumnya
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-primary px-7 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-primary-hover disabled:cursor-not-allowed disabled:opacity-75"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Mengirim Pendaftaran...
                        </>
                      ) : (
                        "Kirim Pendaftaran Sekarang"
                      )}
                    </button>
                  </div>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </div>

      <SuccessTicketModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        summary={ticketSummary}
      />
    </>
  );
}
