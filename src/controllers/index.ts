/**
 * Lapisan Controller (MVC) - FRESH Consultant
 * Berisi logika bisnis, validasi alur, pengecekan kuota, transaksi atomik,
 * serta orkestrasi pemanggilan Model Layer.
 */
export type ActionResponse<T = unknown> = {
  success: boolean;
  message: string;
  data?: T;
  fieldErrors?: Record<string, string[]>;
};

export * from "./course.controller";
export * from "./registration.controller";
