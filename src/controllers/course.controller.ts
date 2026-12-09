import { ProgramType, TrainingMethod } from "@prisma/client";
import {
  findCourses,
  findCourseBySlug,
  findRelatedCourses,
  findCourseOptions,
  findCourseFilterMetadata,
  type CourseCardItem,
  type CourseSortOption,
} from "@/models/course.model";

export type { CourseSortOption };
import {
  formatRentangTanggalIndonesia,
  formatTanggalIndonesia,
} from "@/lib/utils";

export interface CatalogQueryParams {
  q?: string;
  type?: ProgramType;
  category?: string;
  method?: TrainingMethod;
  certType?: string;
  location?: string;
  sort?: CourseSortOption;
  page?: number;
  limit?: number;
}

export interface FormattedCourseCard {
  id: string;
  slug: string;
  title: string;
  fullTitle: string;
  type: ProgramType;
  category: string;
  method: TrainingMethod;
  methodLabel: string;
  methodDetail: string;
  certType: string;
  location: string;
  badgeText: string;
  imageUrl: string;
  popularityScore: number;
  nextScheduleId: string | null;
  nextScheduleDate: string;
  nextScheduleRange: string;
  nextScheduleQuotaRemaining: number | null;
}

export interface PaginationMetadata {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface CatalogCoursesResponse {
  items: FormattedCourseCard[];
  pagination: PaginationMetadata;
}

export interface FormattedCourseSchedule {
  id: string;
  startDateIso: string;
  endDateIso: string;
  formattedDate: string;
  formattedDateRange: string;
  locationDetail: string;
  quotaTotal: number;
  quotaRemaining: number;
}

export interface FormattedCurriculumGroup {
  code: "DASAR" | "INTI" | "PENUNJANG";
  label: string;
  items: string[];
}

export interface FormattedCourseDetail {
  id: string;
  slug: string;
  title: string;
  fullTitle: string;
  type: ProgramType;
  category: string;
  method: TrainingMethod;
  methodLabel: string;
  methodDetail: string;
  certType: string;
  location: string;
  badgeText: string;
  description: string;
  imageUrl: string;
  popularityScore: number;
  durationLabel: string;
  nearestScheduleDate: string;
  nearestScheduleRange: string;
  curriculum: FormattedCurriculumGroup[];
  requirements: string[];
  facilities: string[];
  trainingMethods: string[];
  schedules: FormattedCourseSchedule[];
  testimonials: {
    id: string;
    alumniName: string;
    roleCompany: string;
    rating: number;
    comment: string;
    formattedDate: string;
  }[];
  relatedCourses: FormattedCourseCard[];
}

function formatMethodLabel(method: TrainingMethod): string {
  switch (method) {
    case "ONLINE":
      return "Online";
    case "OFFLINE":
      return "Offline";
    case "HYBRID":
      return "Hybrid";
  }
}

function formatCourseCard(item: CourseCardItem): FormattedCourseCard {
  const nearestSchedule = item.schedules[0] ?? null;

  return {
    id: item.id,
    slug: item.slug,
    title: item.title,
    fullTitle: item.fullTitle,
    type: item.type,
    category: item.category,
    method: item.method,
    methodLabel: formatMethodLabel(item.method),
    methodDetail: item.methodDetail,
    certType: item.certType,
    location: item.location,
    badgeText: item.badgeText,
    imageUrl: item.imageUrl,
    popularityScore: item.popularityScore,
    nextScheduleId: nearestSchedule?.id ?? null,
    nextScheduleDate: nearestSchedule
      ? formatTanggalIndonesia(nearestSchedule.startDate)
      : "Jadwal Menyusul",
    nextScheduleRange: nearestSchedule
      ? formatRentangTanggalIndonesia(
          nearestSchedule.startDate,
          nearestSchedule.endDate
        )
      : "Jadwal Menyusul",
    nextScheduleQuotaRemaining: nearestSchedule?.quotaRemaining ?? null,
  };
}

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

function groupCourseModules(
  courseModules: { group: string; title: string; order: number }[],
  fallbackModulesJson: unknown
): FormattedCurriculumGroup[] {
  const labels: Record<"DASAR" | "INTI" | "PENUNJANG", string> = {
    DASAR: "Kelompok Dasar",
    INTI: "Kelompok Inti",
    PENUNJANG: "Kelompok Penunjang",
  };

  if (courseModules.length > 0) {
    const grouped: Record<"DASAR" | "INTI" | "PENUNJANG", string[]> = {
      DASAR: [],
      INTI: [],
      PENUNJANG: [],
    };

    for (const mod of courseModules) {
      const upper = mod.group.toUpperCase();
      if (upper === "DASAR" || upper === "INTI" || upper === "PENUNJANG") {
        grouped[upper].push(mod.title);
      } else {
        grouped.INTI.push(mod.title);
      }
    }

    return (["DASAR", "INTI", "PENUNJANG"] as const)
      .filter((code) => grouped[code].length > 0)
      .map((code) => ({
        code,
        label: labels[code],
        items: grouped[code],
      }));
  }

  if (Array.isArray(fallbackModulesJson)) {
    return fallbackModulesJson
      .map((entry) => {
        if (typeof entry !== "object" || entry === null) return null;
        const record = entry as Record<string, unknown>;
        const rawCode = String(record.code ?? "INTI").toUpperCase();
        const code: "DASAR" | "INTI" | "PENUNJANG" =
          rawCode === "DASAR" || rawCode === "PENUNJANG" ? rawCode : "INTI";
        const label =
          typeof record.group === "string" ? record.group : labels[code];
        const items = toStringArray(record.items);
        if (items.length === 0) return null;
        return { code, label, items };
      })
      .filter((g): g is FormattedCurriculumGroup => g !== null);
  }

  return [];
}

/**
 * Mengambil daftar pelatihan untuk katalog beserta tanggal terformat Indonesia
 * dan pagination metadata (`totalItems`, `totalPages`, `currentPage`).
 */
export async function getCatalogCourses(
  params: CatalogQueryParams = {}
): Promise<CatalogCoursesResponse> {
  const result = await findCourses(params);

  return {
    items: result.items.map(formatCourseCard),
    pagination: {
      totalItems: result.pagination.total,
      totalPages: result.pagination.totalPages,
      currentPage: result.pagination.page,
      pageSize: result.pagination.limit,
      hasNextPage: result.pagination.hasNextPage,
      hasPrevPage: result.pagination.hasPrevPage,
    },
  };
}

function computeDurationLabel(
  startDate?: Date,
  endDate?: Date
): string {
  if (!startDate || !endDate) {
    return "2 Hari Pelatihan";
  }
  const msPerDay = 1000 * 60 * 60 * 24;
  const startDay = Date.UTC(
    startDate.getUTCFullYear(),
    startDate.getUTCMonth(),
    startDate.getUTCDate()
  );
  const endDay = Date.UTC(
    endDate.getUTCFullYear(),
    endDate.getUTCMonth(),
    endDate.getUTCDate()
  );
  const diffDays = Math.max(1, Math.round((endDay - startDay) / msPerDay) + 1);
  return `${diffDays} Hari Pelatihan`;
}

/**
 * Mengambil detail lengkap pelatihan berdasarkan slug beserta 3 rekomendasi terkait.
 */
export async function getCourseDetailBySlug(
  slug: string
): Promise<FormattedCourseDetail | null> {
  const course = await findCourseBySlug(slug);
  if (!course) {
    return null;
  }

  const relatedRaw = await findRelatedCourses({
    courseId: course.id,
    category: course.category,
    type: course.type,
    limit: 3,
  });

  const schedules: FormattedCourseSchedule[] = course.schedules.map((sch) => ({
    id: sch.id,
    startDateIso: sch.startDate.toISOString(),
    endDateIso: sch.endDate.toISOString(),
    formattedDate: formatTanggalIndonesia(sch.startDate),
    formattedDateRange: formatRentangTanggalIndonesia(
      sch.startDate,
      sch.endDate
    ),
    locationDetail: sch.locationDetail,
    quotaTotal: sch.quotaTotal,
    quotaRemaining: sch.quotaRemaining,
  }));

  const nearest = schedules[0] ?? null;
  const firstRawSchedule = course.schedules[0];

  return {
    id: course.id,
    slug: course.slug,
    title: course.title,
    fullTitle: course.fullTitle,
    type: course.type,
    category: course.category,
    method: course.method,
    methodLabel: formatMethodLabel(course.method),
    methodDetail: course.methodDetail,
    certType: course.certType,
    location: course.location,
    badgeText: course.badgeText,
    description: course.description,
    imageUrl: course.imageUrl,
    popularityScore: course.popularityScore,
    durationLabel: computeDurationLabel(
      firstRawSchedule?.startDate,
      firstRawSchedule?.endDate
    ),
    nearestScheduleDate: nearest?.formattedDate ?? "Jadwal Menyusul",
    nearestScheduleRange: nearest?.formattedDateRange ?? "Jadwal Menyusul",
    curriculum: groupCourseModules(course.courseModules, course.modules),
    requirements: toStringArray(course.requirements),
    facilities: toStringArray(course.facilities),
    trainingMethods: toStringArray(course.trainingMethods),
    schedules,
    testimonials: course.testimonials.map((t) => ({
      id: t.id,
      alumniName: t.alumniName,
      roleCompany: t.roleCompany,
      rating: t.rating,
      comment: t.comment,
      formattedDate: formatTanggalIndonesia(t.createdAt),
    })),
    relatedCourses: relatedRaw.map(formatCourseCard),
  };
}

/**
 * Pencarian cepat untuk Quick Search Modal pada Navbar (maksimal 6 hasil).
 */
export async function searchQuickCourses(
  query: string
): Promise<FormattedCourseCard[]> {
  const result = await findCourses({
    q: query.trim() || undefined,
    sort: "popular",
    page: 1,
    limit: 6,
  });

  return result.items.map(formatCourseCard);
}

export interface CourseOptionSummary {
  id: string;
  slug: string;
  title: string;
  fullTitle: string;
  category: string;
  location: string;
}

/**
 * Mengambil opsi ringkas seluruh program untuk autocomplete Wizard Pendaftaran.
 */
export async function getAllCourseOptions(): Promise<CourseOptionSummary[]> {
  const rows = await findCourseOptions();
  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    fullTitle: row.fullTitle,
    category: row.category,
    location: row.location,
  }));
}

/**
 * Mengambil daftar kategori, lokasi, dan jenis sertifikasi unik dari database.
 */
export async function getCourseFilters() {
  return findCourseFilterMetadata();
}
