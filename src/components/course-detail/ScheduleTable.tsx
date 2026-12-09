"use client";

import React from "react";
import { Calendar, Check, MapPin, Users } from "lucide-react";
import type { FormattedCourseSchedule } from "@/controllers/course.controller";
import { cn } from "@/lib/utils";

interface ScheduleTableProps {
  schedules: FormattedCourseSchedule[];
  selectedScheduleId: string;
  onSelectSchedule: (scheduleId: string) => void;
}

export function ScheduleTable({
  schedules,
  selectedScheduleId,
  onSelectSchedule,
}: ScheduleTableProps) {
  if (schedules.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
        Jadwal reguler terbaru sedang dalam penjadwalan. Anda tetap dapat
        mendaftar melalui formulir di samping untuk mendapatkan prioritas batch
        berikutnya atau mengajukan In-House Training.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[540px] border-collapse text-left">
          <thead>
            <tr className="bg-brand-navy text-xs font-semibold tracking-wider text-white uppercase">
              <th className="px-5 py-4">Tanggal</th>
              <th className="px-5 py-4">Lokasi</th>
              <th className="px-5 py-4 text-right">Sisa Kuota / Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {schedules.map((sch) => {
              const isSelected = selectedScheduleId === sch.id;
              const isFull = sch.quotaRemaining <= 0;

              return (
                <tr
                  key={sch.id}
                  onClick={() => {
                    if (!isFull) {
                      onSelectSchedule(sch.id);
                    }
                  }}
                  className={cn(
                    "transition-colors",
                    isFull
                      ? "cursor-not-allowed bg-slate-50/70 opacity-70"
                      : "cursor-pointer hover:bg-brand-soft/50",
                    isSelected && "bg-brand-soft/80"
                  )}
                >
                  <td className="px-5 py-4 align-middle">
                    <div className="flex items-center gap-2 font-semibold text-slate-900">
                      <Calendar className="h-4 w-4 shrink-0 text-brand-primary" />
                      <span>{sch.formattedDateRange}</span>
                    </div>
                  </td>

                  <td className="px-5 py-4 align-middle text-slate-600">
                    <div className="flex items-start gap-1.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      <span>{sch.locationDetail}</span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-right align-middle">
                    <div className="inline-flex flex-col items-end gap-2 sm:flex-row sm:items-center sm:gap-3">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
                          isFull
                            ? "bg-rose-50 text-rose-700"
                            : sch.quotaRemaining <= 6
                              ? "bg-amber-50 text-amber-700"
                              : "bg-emerald-50 text-emerald-700"
                        )}
                      >
                        <Users className="h-3.5 w-3.5" />
                        {isFull
                          ? "Kuota Penuh"
                          : `Sisa ${sch.quotaRemaining} kursi`}
                      </span>

                      <button
                        type="button"
                        disabled={isFull}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!isFull) {
                            onSelectSchedule(sch.id);
                          }
                        }}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
                          isFull
                            ? "cursor-not-allowed bg-slate-200 text-slate-400"
                            : isSelected
                              ? "bg-emerald-600 text-white hover:bg-emerald-700"
                              : "bg-brand-primary text-white hover:bg-brand-primary-hover"
                        )}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Dipilih
                          </>
                        ) : (
                          "Pilih Jadwal"
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
