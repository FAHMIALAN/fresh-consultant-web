import {
  Prisma,
  RegistrationStatus,
  RegistrationType,
} from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type RegistrationModelErrorCode =
  | "SCHEDULE_NOT_FOUND"
  | "INSUFFICIENT_SEATS";

export class RegistrationModelError extends Error {
  public readonly code: RegistrationModelErrorCode;
  public readonly availableSeats?: number;

  constructor(
    code: RegistrationModelErrorCode,
    message: string,
    availableSeats?: number
  ) {
    super(message);
    this.name = "RegistrationModelError";
    this.code = code;
    this.availableSeats = availableSeats;
  }
}

export interface CreateRegistrationInput {
  ticketCode: string;
  registrationType: RegistrationType;
  courseId?: string | null;
  customCourseName?: string | null;
  scheduleId?: string | null;
  fullName: string;
  jobTitle?: string | null;
  companyName: string;
  email: string;
  phoneWhatsapp: string;
  participantCount: number;
  preferredMethod?: string | null;
  notes?: string | null;
}

const registrationRecordSelect = Prisma.validator<Prisma.RegistrationSelect>()({
  id: true,
  ticketCode: true,
  registrationType: true,
  courseId: true,
  customCourseName: true,
  scheduleId: true,
  fullName: true,
  jobTitle: true,
  companyName: true,
  email: true,
  phoneWhatsapp: true,
  participantCount: true,
  preferredMethod: true,
  notes: true,
  status: true,
  createdAt: true,
  updatedAt: true,
  course: {
    select: {
      id: true,
      slug: true,
      title: true,
      fullTitle: true,
      type: true,
    },
  },
  schedule: {
    select: {
      id: true,
      dateLabel: true,
      shortDateLabel: true,
      locationDetail: true,
      quotaTotal: true,
      quotaRemaining: true,
    },
  },
});

export type RegistrationRecord = Prisma.RegistrationGetPayload<{
  select: typeof registrationRecordSelect;
}>;

/**
 * Menyimpan pendaftaran baru ke tabel Registration secara atomik.
 * Jika scheduleId dipilih, secara otomatis memverifikasi dan mengurangi sisa kuota kursi
 * (`quotaRemaining` / sisa kursi tersedia) pada CourseSchedule dalam satu transaksi database.
 */
export async function createRegistration(
  input: CreateRegistrationInput
): Promise<RegistrationRecord> {
  return prisma.$transaction(async (tx) => {
    let resolvedCourseId = input.courseId ?? null;

    if (input.scheduleId) {
      const schedule = await tx.courseSchedule.findUnique({
        where: { id: input.scheduleId },
        select: {
          id: true,
          courseId: true,
          quotaRemaining: true,
        },
      });

      if (!schedule) {
        throw new RegistrationModelError(
          "SCHEDULE_NOT_FOUND",
          "Jadwal pelatihan yang dipilih tidak ditemukan."
        );
      }

      if (!resolvedCourseId) {
        resolvedCourseId = schedule.courseId;
      }

      const seatUpdate = await tx.courseSchedule.updateMany({
        where: {
          id: input.scheduleId,
          quotaRemaining: {
            gte: input.participantCount,
          },
        },
        data: {
          quotaRemaining: {
            decrement: input.participantCount,
          },
        },
      });

      if (seatUpdate.count === 0) {
        throw new RegistrationModelError(
          "INSUFFICIENT_SEATS",
          `Sisa kuota kursi tidak mencukupi (tersedia ${schedule.quotaRemaining} kursi).`,
          schedule.quotaRemaining
        );
      }
    }

    return tx.registration.create({
      data: {
        ticketCode: input.ticketCode,
        registrationType: input.registrationType,
        courseId: resolvedCourseId,
        customCourseName: input.customCourseName ?? null,
        scheduleId: input.scheduleId ?? null,
        fullName: input.fullName,
        jobTitle: input.jobTitle ?? null,
        companyName: input.companyName,
        email: input.email,
        phoneWhatsapp: input.phoneWhatsapp,
        participantCount: input.participantCount,
        preferredMethod: input.preferredMethod ?? null,
        notes: input.notes ?? null,
      },
      select: registrationRecordSelect,
    });
  });
}

/**
 * Mencari pendaftaran berdasarkan kode tiket unik (FGM-2026-XXXX).
 */
export async function findRegistrationByTicketCode(
  ticketCode: string
): Promise<RegistrationRecord | null> {
  return prisma.registration.findUnique({
    where: { ticketCode },
    select: registrationRecordSelect,
  });
}

/**
 * Mengambil daftar seluruh tiket pendaftaran beserta ringkasan status (untuk Admin Dashboard).
 */
export async function findAllRegistrations(params: {
  q?: string;
  status?: RegistrationStatus;
  page?: number;
  limit?: number;
} = {}) {
  const page = Math.max(1, Math.floor(params.page ?? 1));
  const limit = Math.min(100, Math.max(1, Math.floor(params.limit ?? 20)));
  const skip = (page - 1) * limit;

  const where: Prisma.RegistrationWhereInput = {};

  if (params.status) {
    where.status = params.status;
  }

  const keyword = params.q?.trim();
  if (keyword) {
    where.OR = [
      { ticketCode: { contains: keyword, mode: "insensitive" } },
      { companyName: { contains: keyword, mode: "insensitive" } },
      { fullName: { contains: keyword, mode: "insensitive" } },
      { email: { contains: keyword, mode: "insensitive" } },
      { customCourseName: { contains: keyword, mode: "insensitive" } },
    ];
  }

  const [total, items, groupedStats] = await prisma.$transaction([
    prisma.registration.count({ where }),
    prisma.registration.findMany({
      where,
      select: registrationRecordSelect,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.registration.groupBy({
      by: ["status"],
      orderBy: { status: "asc" },
      _count: { _all: true },
    }),
  ]);

  const statusCounts: Record<RegistrationStatus, number> = {
    PENDING: 0,
    CONTACTED: 0,
    CONFIRMED: 0,
    CANCELLED: 0,
  };

  for (const row of groupedStats) {
    const countValue =
      typeof row._count === "object" && row._count !== null
        ? row._count._all ?? 0
        : 0;
    statusCounts[row.status] = countValue;
  }

  const totalAll =
    statusCounts.PENDING +
    statusCounts.CONTACTED +
    statusCounts.CONFIRMED +
    statusCounts.CANCELLED;

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return {
    items,
    summary: {
      totalAll,
      ...statusCounts,
    },
    pagination: {
      total,
      page,
      limit,
      totalPages,
    },
  };
}

/**
 * Memperbarui status tiket pendaftaran (PENDING -> CONTACTED -> CONFIRMED / CANCELLED).
 */
export async function updateRegistrationStatus(
  id: string,
  status: RegistrationStatus
): Promise<RegistrationRecord> {
  return prisma.registration.update({
    where: { id },
    data: { status },
    select: registrationRecordSelect,
  });
}
