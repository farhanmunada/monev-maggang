"use client";

import Link from "next/link";
import { formatIndonesianDate, formatYMD } from "@/lib/date";
import { Calendar, ArrowRight, CheckCircle2, Clock3 } from "lucide-react";
import ThreeBentoObject from "@/components/ui/ThreeBentoObject";

export default function BentoGreeting({ telemetry }) {
  const todayStr = formatYMD();
  const formattedToday = formatIndonesianDate(todayStr);
  const isLogged = telemetry?.today?.isLogged;
  const todayStatus = telemetry?.today?.status;
  const todayActsCount = telemetry?.today?.activitiesCount || 0;

  return (
    <section className="relative h-full bg-[#0057FF] rounded-3xl p-6 sm:p-8 text-white flex flex-col justify-between gap-4 overflow-visible shadow-[0_14px_34px_rgba(0,87,255,0.24)] pr-24 sm:pr-44 lg:pr-52">
      <div className="space-y-4 min-w-0 relative z-10">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-white text-[#09090b] font-mono tabular-nums">
            <Calendar className="w-3.5 h-3.5 text-[#0057FF]" strokeWidth={2} />
            <span>{formattedToday}</span>
          </span>

          {isLogged ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-[#2BFF75] text-[#09090b] tabular-nums">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#09090b]" strokeWidth={2} />
              <span>
                {todayStatus} ({todayActsCount} aktivitas)
              </span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-[#09090b] text-[#2BFF75]">
              <Clock3 className="w-3.5 h-3.5" strokeWidth={2} />
              <span>Belum diisi</span>
            </span>
          )}
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-tight leading-tight text-white">
            Ringkasan Kerja
          </h1>
          <p className="mt-2 text-sm text-white/85 leading-relaxed max-w-lg">
            {isLogged
              ? `Catatan tanggal ${formattedToday} sudah tersimpan dengan ${todayActsCount} aktivitas kerja.`
              : "Catat aktivitas kerja hari ini, pantau kehadiran, dan selesaikan task harian."}
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap pt-1">
          <Link
            href="/daily-log"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#2BFF75] hover:bg-[#19e862] text-[#09090b] text-[13px] font-semibold transition-[background-color,transform] duration-150 active:scale-[0.98]"
          >
            <span>{isLogged ? "Perbarui Jurnal" : "Mulai Isi Jurnal"}</span>
            <ArrowRight className="w-4 h-4 text-[#09090b]" strokeWidth={2} />
          </Link>

          <Link
            href="/daily-log?action=report"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#09090b] hover:bg-[#18181b] text-white text-[13px] font-medium transition-colors duration-150"
          >
            <span>Buat Laporan</span>
          </Link>
        </div>
      </div>

      {/* Overlapping Soft-Clay 3D Journal */}
      <div className="block absolute -right-2 -top-6 sm:top-auto sm:-bottom-6 sm:-right-5 lg:-right-7 lg:-bottom-7 z-20 pointer-events-none rotate-[6deg] sm:rotate-[4deg]">
        <ThreeBentoObject variant="journal" className="w-28 h-28 sm:w-44 sm:h-44 lg:w-56 lg:h-56" />
      </div>
    </section>
  );
}
