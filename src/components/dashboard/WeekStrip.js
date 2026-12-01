"use client";

import Link from "next/link";
import { useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import { formatYMD } from "@/lib/date";

const SHORT_DAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

export default function WeekStrip({ logs = [], telemetry }) {
  const todayStr = formatYMD();
  const attendanceRate = telemetry?.attendanceRate ?? 100;
  const presentDays = telemetry?.presentDays ?? 0;
  const totalLogs = telemetry?.totalLogs ?? 0;
  const leaveDays = telemetry?.leaveDays ?? 0;
  const sickDays = telemetry?.sickDays ?? 0;
  const absentDays = telemetry?.absentDays ?? 0;

  const weekDays = useMemo(() => {
    const logMap = {};
    logs.forEach((l) => {
      logMap[l.date] = l;
    });

    const now = new Date();
    const mondayOffset = (now.getDay() + 6) % 7;
    const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - mondayOffset);

    return SHORT_DAYS.map((label, idx) => {
      const dt = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + idx);
      const dateStr = formatYMD(dt);
      const log = logMap[dateStr];
      return {
        label,
        dayNum: dt.getDate(),
        dateStr,
        isToday: dateStr === todayStr,
        isSunday: idx === 6,
        attendance: log?.attendance || null,
      };
    });
  }, [logs, todayStr]);

  return (
    <section
      aria-label="Kalender pekan ini dan tingkat kehadiran"
      className="h-full bg-white rounded-3xl p-5 sm:p-6 shadow-[0_4px_24px_rgba(15,23,42,0.05)] flex flex-col justify-between gap-4"
    >
      {/* Top Header + Rate */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-[#09090b]">
            Kehadiran Pekan Ini
          </h2>
          <p className="text-xs text-[#71717a] tabular-nums mt-0.5">
            {presentDays}/{totalLogs} hari hadir
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-xl bg-[#2BFF75] text-[#09090b] text-xs font-mono tabular-nums font-semibold">
            {attendanceRate}%
          </span>
          <Link
            href="/daily-log?view=calendar"
            aria-label="Buka kalender lengkap"
            className="w-8 h-8 rounded-xl bg-[#eff4ff] hover:bg-[#0057FF] text-[#0057FF] hover:text-white flex items-center justify-center transition-colors duration-150"
          >
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </div>
      </div>

      {/* 7-Day Interactive Pill Strip */}
      <div className="grid grid-cols-7 gap-1.5">
        {weekDays.map((day) => {
          const dotColor = day.isToday
            ? day.attendance
              ? "bg-[#2BFF75]"
              : "bg-white/50"
            : day.attendance === "Hadir"
            ? "bg-[#2BFF75]"
            : day.attendance === "Izin"
            ? "bg-[#0057FF]"
            : day.attendance === "Sakit"
            ? "bg-[#09090b]"
            : "bg-transparent";

          return (
            <Link
              key={day.dateStr}
              href={`/daily-log?date=${day.dateStr}`}
              className={`rounded-2xl py-2.5 px-1 flex flex-col items-center justify-center gap-1 transition-[background-color,box-shadow] duration-150 ${
                day.isToday
                  ? "bg-[#0057FF] text-white shadow-[0_6px_16px_rgba(0,87,255,0.28)]"
                  : "bg-white shadow-[0_2px_10px_rgba(9,9,11,0.05)] hover:bg-[#eff4ff] text-[#09090b]"
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
              <span
                className={`text-[11px] font-medium ${
                  day.isToday
                    ? "text-white/90"
                    : day.isSunday
                    ? "text-[#e11d48]"
                    : "text-[#71717a]"
                }`}
              >
                {day.label}
              </span>
              <span className="text-sm font-semibold font-mono tabular-nums leading-none">
                {day.dayNum}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Progress & Compact Breakdown */}
      <div className="space-y-2.5">
        <div className="w-full bg-[#eff4ff] rounded-full h-2 overflow-hidden">
          <div
            className="bg-[#2BFF75] h-full rounded-full transition-[width] duration-300"
            style={{ width: `${Math.min(attendanceRate, 100)}%` }}
          />
        </div>

        <div className="flex items-center gap-1.5 text-[11px] font-semibold tabular-nums flex-wrap">
          <span className="px-2 py-0.5 rounded-lg bg-[#2BFF75] text-[#09090b]">
            {presentDays} Hadir
          </span>
          {leaveDays > 0 && (
            <span className="px-2 py-0.5 rounded-lg bg-[#0057FF] text-white">
              {leaveDays} Izin
            </span>
          )}
          {sickDays > 0 && (
            <span className="px-2 py-0.5 rounded-lg bg-[#09090b] text-white">
              {sickDays} Sakit
            </span>
          )}
          {absentDays > 0 && (
            <span className="px-2 py-0.5 rounded-lg bg-[#fff1f2] text-[#e11d48]">
              {absentDays} Alfa
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
