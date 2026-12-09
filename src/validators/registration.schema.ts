import { z } from "zod";

const phoneWhatsappSchema = z
  .string({ error: "Nomor HP / WhatsApp wajib diisi." })
  .trim()
  .min(1, "Nomor HP / WhatsApp wajib diisi.")
  .refine(
    (value) => {
      const digitsOnly = value.replace(/\D/g, "");
      return digitsOnly.length >= 10 && digitsOnly.length <= 15;
    },
    {
      message:
        "Nomor HP / WhatsApp harus terdiri dari minimal 10 hingga 15 digit angka.",
    }
  );

const emailSchema = z
  .string({ error: "Alamat email wajib diisi." })
  .trim()
  .min(1, "Alamat email wajib diisi.")
  .email("Format alamat email tidak valid. Contoh: nama@perusahaan.co.id");

const participantCountSchema = z.preprocess(
  (value) => {
    if (typeof value === "string") {
      const cleaned = value.trim();
      if (!cleaned) return undefined;
      const numericMatch = cleaned.match(/^\d+/);
      if (numericMatch) {
        return Number.parseInt(numericMatch[0], 10);
      }
      return Number.NaN;
    }
    return value;
  },
  z
    .number({ error: "Jumlah peserta wajib diisi dengan angka." })
    .int("Jumlah peserta harus berupa bilangan bulat.")
    .min(1, "Jumlah peserta minimal 1 orang.")
    .max(500, "Jumlah peserta maksimal 500 orang per pendaftaran.")
);

/**
 * Skema validasi Form Pendaftaran Cepat pada Halaman Detail Pelatihan.
 */
export const quickRegistrationSchema = z.object({
  courseId: z.string().trim().optional().or(z.literal("")),
  scheduleId: z.string().trim().optional().or(z.literal("")),
  fullName: z
    .string({ error: "Nama lengkap wajib diisi." })
    .trim()
    .min(2, "Nama lengkap minimal terdiri dari 2 karakter.")
    .max(120, "Nama lengkap maksimal 120 karakter."),
  companyName: z
    .string({ error: "Nama perusahaan wajib diisi." })
    .trim()
    .min(2, "Nama perusahaan minimal terdiri dari 2 karakter.")
    .max(150, "Nama perusahaan maksimal 150 karakter."),
  email: emailSchema,
  phoneWhatsapp: phoneWhatsappSchema,
  participantCount: participantCountSchema,
  notes: z
    .string()
    .trim()
    .max(1000, "Catatan maksimal 1000 karakter.")
    .optional()
    .or(z.literal("")),
});

export type QuickRegistrationInput = z.infer<typeof quickRegistrationSchema>;

/**
 * Skema validasi Wizard Pendaftaran Bertahap — Langkah 1: Kebutuhan Pelatihan.
 */
export const wizardStep1Schema = z.object({
  courseId: z.string().trim().optional().or(z.literal("")),
  courseTitle: z
    .string({ error: "Judul pelatihan wajib diisi." })
    .trim()
    .min(3, "Judul pelatihan wajib diisi (minimal 3 karakter).")
    .max(200, "Judul pelatihan maksimal 200 karakter."),
  participantCount: participantCountSchema,
  companyName: z
    .string({ error: "Nama perusahaan wajib diisi." })
    .trim()
    .min(2, "Nama perusahaan wajib diisi (minimal 2 karakter).")
    .max(150, "Nama perusahaan maksimal 150 karakter."),
});

export type WizardStep1Input = z.infer<typeof wizardStep1Schema>;

/**
 * Skema validasi Wizard Pendaftaran Bertahap — Langkah 2: Data Perusahaan & PIC.
 */
export const PREFERRED_METHOD_OPTIONS = [
  "In-House Training",
  "Public Online",
  "Public Offline",
] as const;

export const wizardStep2Schema = z.object({
  picName: z
    .string({ error: "Nama lengkap PIC wajib diisi." })
    .trim()
    .min(2, "Nama lengkap PIC minimal terdiri dari 2 karakter.")
    .max(120, "Nama lengkap PIC maksimal 120 karakter."),
  jobTitle: z
    .string()
    .trim()
    .max(100, "Jabatan / Divisi maksimal 100 karakter.")
    .optional()
    .or(z.literal("")),
  email: emailSchema,
  phoneWhatsapp: phoneWhatsappSchema,
  preferredMethod: z.enum(PREFERRED_METHOD_OPTIONS, {
    error: "Silakan pilih metode pelatihan yang diinginkan.",
  }),
  estimatedDate: z
    .string()
    .trim()
    .max(120, "Estimasi tanggal maksimal 120 karakter.")
    .optional()
    .or(z.literal("")),
  preferredLocation: z
    .string()
    .trim()
    .max(120, "Lokasi maksimal 120 karakter.")
    .optional()
    .or(z.literal("")),
  notes: z
    .string()
    .trim()
    .max(1000, "Catatan maksimal 1000 karakter.")
    .optional()
    .or(z.literal("")),
});

export type WizardStep2Input = z.infer<typeof wizardStep2Schema>;

/**
 * Skema validasi Wizard Pendaftaran Bertahap — Langkah 3: Konfirmasi & Persetujuan.
 */
export const wizardStep3Schema = z.object({
  agreeTerms: z.boolean().refine((val) => val === true, {
    message:
      "Anda wajib mencentang persetujuan syarat dan ketentuan pendaftaran.",
  }),
});

export type WizardStep3Input = z.infer<typeof wizardStep3Schema>;

/**
 * Skema validasi lengkap Wizard Pendaftaran 3 Langkah.
 */
export const multiStepRegistrationSchema = wizardStep1Schema
  .merge(wizardStep2Schema)
  .merge(wizardStep3Schema);

export type MultiStepRegistrationInput = z.infer<
  typeof multiStepRegistrationSchema
>;

/**
 * Mengubah ZodError menjadi peta field -> array pesan error Bahasa Indonesia.
 */
export function mapZodFieldErrors(
  error: z.ZodError
): Record<string, string[]> {
  const fieldErrors: Record<string, string[]> = {};

  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? String(issue.path[0]) : "_form";
    if (!fieldErrors[key]) {
      fieldErrors[key] = [];
    }
    if (!fieldErrors[key].includes(issue.message)) {
      fieldErrors[key].push(issue.message);
    }
  }

  return fieldErrors;
}
