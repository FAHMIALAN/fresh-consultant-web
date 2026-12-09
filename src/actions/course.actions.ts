"use server";

import {
  searchQuickCourses,
  type FormattedCourseCard,
} from "@/controllers/course.controller";

/**
 * Server Action pencarian cepat pelatihan untuk Quick Search Modal di Navbar.
 */
export async function quickSearchCoursesAction(
  query: string
): Promise<FormattedCourseCard[]> {
  try {
    return await searchQuickCourses(query);
  } catch (error) {
    console.error("[quickSearchCoursesAction]", error);
    return [];
  }
}
