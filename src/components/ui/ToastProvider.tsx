"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastVariant = "success" | "error" | "info";

interface ToastItem {
  id: string;
  variant: ToastVariant;
  title: string;
  description?: string;
  durationMs: number;
}

interface ToastContextValue {
  showToast: (params: {
    variant: ToastVariant;
    title: string;
    description?: string;
    durationMs?: number;
  }) => void;
  success: (title: string, description?: string) => void;
  error: (title: string, description?: string) => void;
  info: (title: string, description?: string) => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    ({
      variant,
      title,
      description,
      durationMs = 4500,
    }: {
      variant: ToastVariant;
      title: string;
      description?: string;
      durationMs?: number;
    }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      setToasts((prev) => [
        ...prev.slice(-3),
        { id, variant, title, description, durationMs },
      ]);

      if (durationMs > 0) {
        window.setTimeout(() => {
          setToasts((prev) => prev.filter((item) => item.id !== id));
        }, durationMs);
      }
    },
    []
  );

  const value = useMemo<ToastContextValue>(
    () => ({
      showToast,
      dismiss,
      success: (title, description) =>
        showToast({ variant: "success", title, description }),
      error: (title, description) =>
        showToast({ variant: "error", title, description }),
      info: (title, description) =>
        showToast({ variant: "info", title, description }),
    }),
    [dismiss, showToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}

      {/* Wadah Daftar Notifikasi - Pojok Kanan Atas */}
      <div
        aria-live="polite"
        aria-label="Notifikasi"
        className="pointer-events-none fixed top-5 right-5 z-[100] flex w-[calc(100vw-2.5rem)] max-w-sm flex-col gap-3"
      >
        {toasts.map((item) => {
          const isSuccess = item.variant === "success";
          const isError = item.variant === "error";

          return (
            <div
              key={item.id}
              role="status"
              className={cn(
                "animate-toast-in pointer-events-auto relative overflow-hidden rounded-2xl border bg-white/95 shadow-xl shadow-slate-900/10 backdrop-blur-md",
                isSuccess && "border-emerald-200",
                isError && "border-rose-200",
                !isSuccess && !isError && "border-blue-200"
              )}
            >
              <div className="flex items-start gap-3 p-4">
                <div
                  className={cn(
                    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                    isSuccess && "bg-emerald-50 text-emerald-600",
                    isError && "bg-rose-50 text-rose-600",
                    !isSuccess && !isError && "bg-blue-50 text-brand-primary"
                  )}
                >
                  {isSuccess ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : isError ? (
                    <AlertCircle className="h-5 w-5" />
                  ) : (
                    <Info className="h-5 w-5" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "text-sm font-semibold leading-snug",
                      isSuccess && "text-emerald-950",
                      isError && "text-rose-950",
                      !isSuccess && !isError && "text-slate-900"
                    )}
                  >
                    {item.title}
                  </p>
                  {item.description ? (
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={() => dismiss(item.id)}
                  aria-label="Tutup notifikasi"
                  className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Bilah progres hitung mundur notifikasi */}
              {item.durationMs > 0 ? (
                <div className="h-1 w-full bg-slate-100">
                  <div
                    style={{ animationDuration: `${item.durationMs}ms` }}
                    className={cn(
                      "animate-toast-progress h-full w-full",
                      isSuccess && "bg-emerald-500",
                      isError && "bg-rose-500",
                      !isSuccess && !isError && "bg-brand-primary"
                    )}
                  />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast harus digunakan di dalam ToastProvider.");
  }
  return ctx;
}
