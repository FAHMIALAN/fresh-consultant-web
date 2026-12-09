import { RegistrationStatus, RegistrationType } from "@prisma/client";
import {
  createRegistration,
  findAllRegistrations,
  findRegistrationByTicketCode,
  RegistrationModelError,
  updateRegistrationStatus,
} from "@/models/registration.model";
import {
  mapZodFieldErrors,
  multiStepRegistrationSchema,
  quickRegistrationSchema,
} from "@/validators/registration.schema";
import {
  formatTanggalIndonesia,
  generateTicketCodeCandidate,
} from "@/lib/utils";

export interface RegistrationSummaryData {
  id: string;
  ticketCode: string;
  courseName: string;
  fullName: string;
  companyName: string;
  email: string;
  phoneWhatsapp: string;
  participantCount: number;
  scheduleLabel?: string | null;
  preferredMethod?: string | null;
  createdAtLabel: string;
}

export interface RegistrationControllerResponse {
  success: boolean;
  message: string;
  ticketCode?: string;
  data?: RegistrationSummaryData;
  errors?: Record<string, string[]>;
}

async function generateUniqueTicketCode(): Promise<string> {
  const maxAttempts = 10;

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const candidate = generateTicketCodeCandidate();
    const existing = await findRegistrationByTicketCode(candidate);
    if (!existing) {
      return candidate;
    }
  }

  // Fallback jika semua percobaan 4 digit bentrok
  const timestampTail = String(Date.now()).slice(-4);
  return `FGM-2026-${timestampTail}`;
}

/**
 * Controller untuk memproses Pendaftaran Cepat dari Halaman Detail Pelatihan.
 */
export async function submitQuickRegistration(
  rawInput: unknown
): Promise<RegistrationControllerResponse> {
  const parsed = quickRegistrationSchema.safeParse(rawInput);

  if (!parsed.success) {
    return {
      success: false,
      message: "Mohon periksa kembali data formulir pendaftaran Anda.",
      errors: mapZodFieldErrors(parsed.error),
    };
  }

  const data = parsed.data;

  try {
    const ticketCode = await generateUniqueTicketCode();

    const created = await createRegistration({
      ticketCode,
      registrationType: RegistrationType.INDIVIDUAL_QUICK,
      courseId: data.courseId || null,
      scheduleId: data.scheduleId || null,
      fullName: data.fullName,
      companyName: data.companyName,
      email: data.email,
      phoneWhatsapp: data.phoneWhatsapp,
      participantCount: data.participantCount,
      notes: data.notes || null,
    });

    return {
      success: true,
      message:
        "Pendaftaran berhasil dikirim! Tim FRESH Consultant akan segera menghubungi Anda.",
      ticketCode: created.ticketCode,
      data: {
        id: created.id,
        ticketCode: created.ticketCode,
        courseName:
          created.course?.fullTitle ??
          created.customCourseName ??
          "Program Pelatihan FRESH Consultant",
        fullName: created.fullName,
        companyName: created.companyName,
        email: created.email,
        phoneWhatsapp: created.phoneWhatsapp,
        participantCount: created.participantCount,
        scheduleLabel: created.schedule?.dateLabel ?? null,
        preferredMethod: created.preferredMethod,
        createdAtLabel: formatTanggalIndonesia(created.createdAt),
      },
    };
  } catch (error) {
    if (error instanceof RegistrationModelError) {
      return {
        success: false,
        message: error.message,
        errors:
          error.code === "INSUFFICIENT_SEATS"
            ? { participantCount: [error.message] }
            : { scheduleId: [error.message] },
      };
    }

    console.error("[RegistrationController.submitQuickRegistration]", error);
    return {
      success: false,
      message:
        "Terjadi kesalahan pada server saat memproses pendaftaran. Silakan coba kembali.",
    };
  }
}

/**
 * Controller untuk memproses Pendaftaran Bertahap 3 Langkah / Korporat.
 */
export async function submitMultiStepRegistration(
  rawInput: unknown
): Promise<RegistrationControllerResponse> {
  const parsed = multiStepRegistrationSchema.safeParse(rawInput);

  if (!parsed.success) {
    return {
      success: false,
      message: "Beberapa data pendaftaran belum lengkap atau belum valid.",
      errors: mapZodFieldErrors(parsed.error),
    };
  }

  const data = parsed.data;

  try {
    const ticketCode = await generateUniqueTicketCode();

    const combinedNotes = [
      data.estimatedDate ? `Estimasi Tanggal: ${data.estimatedDate}` : null,
      data.preferredLocation
        ? `Lokasi Pilihan: ${data.preferredLocation}`
        : null,
      data.notes ? data.notes : null,
    ]
      .filter(Boolean)
      .join(" | ");

    const created = await createRegistration({
      ticketCode,
      registrationType: RegistrationType.CORPORATE_WIZARD,
      courseId: data.courseId || null,
      customCourseName: data.courseTitle,
      fullName: data.picName,
      jobTitle: data.jobTitle || null,
      companyName: data.companyName,
      email: data.email,
      phoneWhatsapp: data.phoneWhatsapp,
      participantCount: data.participantCount,
      preferredMethod: data.preferredMethod,
      notes: combinedNotes || null,
    });

    return {
      success: true,
      message:
        "Pengajuan pelatihan berhasil diterima! Simpan nomor tiket Anda sebagai bukti pendaftaran.",
      ticketCode: created.ticketCode,
      data: {
        id: created.id,
        ticketCode: created.ticketCode,
        courseName:
          created.course?.fullTitle ??
          created.customCourseName ??
          data.courseTitle,
        fullName: created.fullName,
        companyName: created.companyName,
        email: created.email,
        phoneWhatsapp: created.phoneWhatsapp,
        participantCount: created.participantCount,
        scheduleLabel: created.schedule?.dateLabel ?? null,
        preferredMethod: created.preferredMethod,
        createdAtLabel: formatTanggalIndonesia(created.createdAt),
      },
    };
  } catch (error) {
    if (error instanceof RegistrationModelError) {
      return {
        success: false,
        message: error.message,
      };
    }

    console.error(
      "[RegistrationController.submitMultiStepRegistration]",
      error
    );
    return {
      success: false,
      message:
        "Terjadi kesalahan pada server saat menyimpan pengajuan. Silakan coba kembali.",
    };
  }
}

/**
 * Mengambil seluruh tiket pendaftaran masuk untuk Dashboard Admin.
 */
export async function getAdminRegistrations(params?: {
  q?: string;
  status?: RegistrationStatus;
  page?: number;
  limit?: number;
}) {
  const result = await findAllRegistrations(params);

  return {
    items: result.items.map((item) => ({
      ...item,
      courseDisplayName:
        item.course?.title ??
        item.customCourseName ??
        "Pelatihan Korporat / Umum",
      formattedCreatedAt: formatTanggalIndonesia(item.createdAt),
    })),
    summary: result.summary,
    pagination: result.pagination,
  };
}

/**
 * Memperbarui status tiket pendaftaran dari Dashboard Admin.
 */
export async function changeRegistrationStatus(
  id: string,
  status: RegistrationStatus
) {
  try {
    const updated = await updateRegistrationStatus(id, status);
    return {
      success: true,
      message: `Status tiket ${updated.ticketCode} berhasil diperbarui menjadi ${status}.`,
      ticketCode: updated.ticketCode,
    };
  } catch (error) {
    console.error("[RegistrationController.changeRegistrationStatus]", error);
    return {
      success: false,
      message: "Gagal memperbarui status tiket pendaftaran.",
    };
  }
}
