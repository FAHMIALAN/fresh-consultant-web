"use server";

import { revalidatePath } from "next/cache";
import { RegistrationStatus } from "@prisma/client";
import {
  changeRegistrationStatus,
  submitMultiStepRegistration,
  submitQuickRegistration,
  type RegistrationControllerResponse,
} from "@/controllers/registration.controller";

/**
 * Server Action untuk Form Pendaftaran Cepat pada halaman Detail Pelatihan.
 */
export async function submitQuickRegistrationAction(
  payload: unknown
): Promise<RegistrationControllerResponse> {
  const result = await submitQuickRegistration(payload);

  if (result.success) {
    revalidatePath("/");
    revalidatePath("/pelatihan/[slug]", "page");
    revalidatePath("/admin/registrations");
  }

  return result;
}

/**
 * Server Action untuk Wizard Pendaftaran Bertahap 3 Langkah (/pendaftaran).
 */
export async function submitMultiStepRegistrationAction(
  payload: unknown
): Promise<RegistrationControllerResponse> {
  const result = await submitMultiStepRegistration(payload);

  if (result.success) {
    revalidatePath("/admin/registrations");
  }

  return result;
}

/**
 * Server Action untuk memperbarui status pendaftaran di Dashboard Admin.
 */
export async function updateRegistrationStatusAction(
  id: string,
  status: RegistrationStatus
) {
  const result = await changeRegistrationStatus(id, status);

  if (result.success) {
    revalidatePath("/admin/registrations");
  }

  return result;
}
