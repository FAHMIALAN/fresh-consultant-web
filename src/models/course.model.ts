import {
  Prisma,
  ProgramType,
  TrainingMethod,
} from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type CourseSortOption = "newest" | "popular" | "nearest" | "az";

export interface CourseFilterParams {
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

const courseCardSelect = Prisma.validator<Prisma.CourseSelect>()({
  id: true,
  slug: true,
  title: true,
  fullTitle: true,
  type: true,
  category: true,
  method: true,
  methodDetail: true,
  certType: true,
  location: true,
  badgeText: true,
  imageUrl: true,
  popularityScore: true,
  createdAt: true,
  schedules: {
    orderBy: { startDate: "asc" },
    take: 1,
    select: {
      id: true,
      startDate: true,
      endDate: true,
      dateLabel: true,
      shortDateLabel: true,
      locationDetail: true,
      quotaTotal: true,
      quotaRemaining: true,
    },
  },
});

export type CourseCardItem = Prisma.CourseGetPayload<{
  select: typeof courseCardSelect;
}>;

export interface PaginatedCoursesResult {
  items: CourseCardItem[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

const courseDetailSelect = Prisma.validator<Prisma.CourseSelect>()({
  id: true,
  slug: true,
  title: true,
  fullTitle: true,
  type: true,
  category: true,
  method: true,
  methodDetail: true,
  certType: true,
  location: true,
  badgeText: true,
  description: true,
  imageUrl: true,
  popularityScore: true,
  modules: true,
  requirements: true,
  facilities: true,
  trainingMethods: true,
  isPublished: true,
  createdAt: true,
  updatedAt: true,
  courseModules: {
    orderBy: { order: "asc" },
    select: {
      id: true,
      group: true,
      title: true,
      order: true,
    },
  },
  schedules: {
    orderBy: { startDate: "asc" },
    select: {
      id: true,
      startDate: true,
      endDate: true,
      dateLabel: true,
      shortDateLabel: true,
      locationDetail: true,
      quotaTotal: true,
      quotaRemaining: true,
    },
  },
  testimonials: {
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      alumniName: true,
      roleCompany: true,
      rating: true,
      comment: true,
      createdAt: true,
    },
  },
});

export type CourseDetailItem = Prisma.CourseGetPayload<{
  select: typeof courseDetailSelect;
}>;

const courseOptionSelect = Prisma.validator<Prisma.CourseSelect>()({
  id: true,
  slug: true,
  title: true,
  fullTitle: true,
  type: true,
  category: true,
  method: true,
  location: true,
});

export type CourseOptionItem = Prisma.CourseGetPayload<{
  select: typeof courseOptionSelect;
}>;

function buildCourseWhere(params: CourseFilterParams): Prisma.CourseWhereInput {
  const where: Prisma.CourseWhereInput = {
    isPublished: true,
  };

  if (params.type) {
    where.type = params.type;
  }

  if (params.category && params.category !== "Semua") {
    where.category = {
      equals: params.category,
      mode: "insensitive",
    };
  }

  if (params.method) {
    where.method = params.method;
  }

  if (params.certType && params.certType !== "Semua") {
    where.certType = {
      equals: params.certType,
      mode: "insensitive",
    };
  }

  if (params.location && params.location !== "Semua") {
    where.location = {
      contains: params.location,
      mode: "insensitive",
    };
  }

  const keyword = params.q?.trim();
  if (keyword) {
    where.OR = [
      { title: { contains: keyword, mode: "insensitive" } },
      { fullTitle: { contains: keyword, mode: "insensitive" } },
      { description: { contains: keyword, mode: "insensitive" } },
      { category: { contains: keyword, mode: "insensitive" } },
      { location: { contains: keyword, mode: "insensitive" } },
    ];
  }

  return where;
}

/**
 * Mengambil daftar pelatihan dengan filter dinamis, pengurutan, dan pagination.
 */
export async function findCourses(
  params: CourseFilterParams = {}
): Promise<PaginatedCoursesResult> {
  const page = Math.max(1, Math.floor(params.page ?? 1));
  const limit = Math.min(50, Math.max(1, Math.floor(params.limit ?? 12)));
  const skip = (page - 1) * limit;
  const sort: CourseSortOption = params.sort ?? "popular";
  const where = buildCourseWhere(params);

  if (sort === "nearest") {
    const candidates = await prisma.course.findMany({
      where,
      select: {
        id: true,
        popularityScore: true,
        schedules: {
          orderBy: { startDate: "asc" },
          take: 1,
          select: { startDate: true },
        },
      },
    });

    candidates.sort((a, b) => {
      const timeA = a.schedules[0]?.startDate.getTime() ?? Number.MAX_SAFE_INTEGER;
      const timeB = b.schedules[0]?.startDate.getTime() ?? Number.MAX_SAFE_INTEGER;
      if (timeA !== timeB) return timeA - timeB;
      return b.popularityScore - a.popularityScore;
    });

    const total = candidates.length;
    const pageIds = candidates.slice(skip, skip + limit).map((c) => c.id);

    const unorderedItems =
      pageIds.length > 0
        ? await prisma.course.findMany({
            where: { id: { in: pageIds } },
            select: courseCardSelect,
          })
        : [];

    const itemMap = new Map(unorderedItems.map((item) => [item.id, item]));
    const items = pageIds
      .map((id) => itemMap.get(id))
      .filter((item): item is CourseCardItem => Boolean(item));

    const totalPages = Math.max(1, Math.ceil(total / limit));

    return {
      items,
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };
  }

  const orderBy: Prisma.CourseOrderByWithRelationInput[] =
    sort === "newest"
      ? [{ createdAt: "desc" }, { popularityScore: "desc" }]
      : sort === "az"
        ? [{ title: "asc" }, { popularityScore: "desc" }]
        : [{ popularityScore: "desc" }, { createdAt: "desc" }];

  const [total, items] = await prisma.$transaction([
    prisma.course.count({ where }),
    prisma.course.findMany({
      where,
      select: courseCardSelect,
      orderBy,
      skip,
      take: limit,
    }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return {
    items,
    pagination: {
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  };
}

/**
 * Mengambil detail lengkap pelatihan berdasarkan slug beserta modul, jadwal, dan review alumni.
 */
export async function findCourseBySlug(
  slug: string
): Promise<CourseDetailItem | null> {
  return prisma.course.findFirst({
    where: {
      slug,
      isPublished: true,
    },
    select: courseDetailSelect,
  });
}

/**
 * Mengambil maksimal N (default 3) rekomendasi pelatihan terkait.
 * Memprioritaskan kategori & tipe program yang sama, lalu melengkapi dari program populer lain.
 */
export async function findRelatedCourses(params: {
  courseId: string;
  category: string;
  type: ProgramType;
  limit?: number;
}): Promise<CourseCardItem[]> {
  const limit = params.limit ?? 3;

  const primaryMatches = await prisma.course.findMany({
    where: {
      isPublished: true,
      id: { not: params.courseId },
      category: params.category,
      type: params.type,
    },
    select: courseCardSelect,
    orderBy: [{ popularityScore: "desc" }, { createdAt: "desc" }],
    take: limit,
  });

  if (primaryMatches.length >= limit) {
    return primaryMatches;
  }

  const excludedIds = [params.courseId, ...primaryMatches.map((c) => c.id)];
  const remaining = limit - primaryMatches.length;

  const fallbackMatches = await prisma.course.findMany({
    where: {
      isPublished: true,
      id: { notIn: excludedIds },
      OR: [{ type: params.type }, { category: params.category }],
    },
    select: courseCardSelect,
    orderBy: [{ popularityScore: "desc" }, { createdAt: "desc" }],
    take: remaining,
  });

  const combined = [...primaryMatches, ...fallbackMatches];
  if (combined.length >= limit) {
    return combined;
  }

  const finalExcluded = [params.courseId, ...combined.map((c) => c.id)];
  const generalFallback = await prisma.course.findMany({
    where: {
      isPublished: true,
      id: { notIn: finalExcluded },
    },
    select: courseCardSelect,
    orderBy: [{ popularityScore: "desc" }, { createdAt: "desc" }],
    take: limit - combined.length,
  });

  return [...combined, ...generalFallback];
}

/**
 * Mengambil daftar ringkas seluruh pelatihan aktif untuk autocomplete Wizard & Quick Search.
 */
export async function findCourseOptions(): Promise<CourseOptionItem[]> {
  return prisma.course.findMany({
    where: { isPublished: true },
    select: courseOptionSelect,
    orderBy: [{ popularityScore: "desc" }, { title: "asc" }],
  });
}

/**
 * Mengambil daftar filter unik yang tersedia di database.
 */
export async function findCourseFilterMetadata() {
  const [categories, locations, certTypes] = await prisma.$transaction([
    prisma.course.findMany({
      where: { isPublished: true },
      distinct: ["category"],
      select: { category: true },
      orderBy: { category: "asc" },
    }),
    prisma.course.findMany({
      where: { isPublished: true },
      distinct: ["location"],
      select: { location: true },
      orderBy: { location: "asc" },
    }),
    prisma.course.findMany({
      where: { isPublished: true },
      distinct: ["certType"],
      select: { certType: true },
      orderBy: { certType: "asc" },
    }),
  ]);

  return {
    categories: categories.map((item) => item.category),
    locations: locations.map((item) => item.location),
    certTypes: certTypes.map((item) => item.certType),
  };
}
