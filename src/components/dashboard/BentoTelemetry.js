"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ThreeBentoObject from "@/components/ui/ThreeBentoObject";

export default function BentoTelemetry({ telemetry }) {
  const totalActs = telemetry?.totalActivitiesCount ?? 0;
  const totalLogs = telemetry?.totalLogs ?? 0;
  const isLoggedToday = telemetry?.today?.isLogged;
  const todayActsCount = telemetry?.today?.activitiesCount ?? 0;

  return (
    <section className="relative h-full bg-[#2BFF75] rounded-3xl p-5 sm:p-6 text-[#09090b] flex flex-col justify-between shadow-[0_14px_34px_rgba(43,255,117,0.28)] overflow-visible">
      <div className="relative z-10 pr-28 sm:pr-32">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-[#09090b] text-white text-[11px] font-semibold">
          Log Kegiatan
        </span>
        <p className="mt-3 text-4xl font-semibold font-mono tabular-nums tracking-tight leading-none text-[#09090b]">
          {totalActs}
        </p>
        <p className="text-xs font-medium text-[#09090b]/80 mt-1.5 tabular-nums">
          {totalLogs > 0
            ? `Rata-rata ${Math.round((totalActs / totalLogs) * 10) / 10} item/hari`
            : "Belum ada log tercatat"}
        </p>
      </div>

      {/* Overlapping Soft-Clay 3D Activity Dial */}
      <div className="block absolute -right-2 -top-6 sm:-right-5 sm:-top-7 z-20 pointer-events-none -rotate-[6deg]">
        <ThreeBentoObject variant="activity" className="w-28 h-28 sm:w-36 sm:h-36 lg:w-40 lg:h-40" />
      </div>

      <div className="space-y-3 pt-5 relative z-10">
        <div className="bg-white rounded-2xl px-3.5 py-2.5 flex items-center justify-between text-xs shadow-[0_2px_10px_rgba(9,9,11,0.06)]">
          <span className="text-[#52525b] font-medium">Hari ini</span>
          <span className={`font-semibold tabular-nums ${isLoggedToday ? "text-[#0057FF]" : "text-[#09090b]"}`}>
            {isLoggedToday ? `${todayActsCount} kegiatan` : "Belum dicatat"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/daily-log"
            className="flex-1 h-9 rounded-xl bg-[#09090b] hover:bg-[#18181b] text-white text-xs font-semibold flex items-center justify-center gap-1 transition-colors duration-150"
          >
            <span>Isi Log</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#2BFF75]" strokeWidth={2} />
          </Link>
          <Link
            href="/notes"
            className="flex-1 h-9 rounded-xl bg-white hover:bg-[#eff4ff] text-[#09090b] hover:text-[#0057FF] text-xs font-semibold flex items-center justify-center gap-1 transition-colors duration-150"
          >
            <span>Catatan</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  );
}
