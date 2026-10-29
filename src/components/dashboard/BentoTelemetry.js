"use client";

import { CalendarCheck2, CheckSquare, Zap, ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function BentoTelemetry({ telemetry }) {
  const attendanceRate = telemetry?.attendanceRate ?? 100;
  const presentDays = telemetry?.presentDays ?? 0;
  const leaveDays = telemetry?.leaveDays ?? 0;
  const sickDays = telemetry?.sickDays ?? 0;
  const absentDays = telemetry?.absentDays ?? 0;
  const totalLogs = telemetry?.totalLogs ?? 0;

  const totalActs = telemetry?.totalActivitiesCount ?? 0;
  const isLoggedToday = telemetry?.today?.isLogged;
  const todayActsCount = telemetry?.today?.activitiesCount ?? 0;

  const tasksDone = telemetry?.tasks?.done ?? 0;
  const tasksInProgress = telemetry?.tasks?.inProgress ?? 0;
  const tasksTotal = telemetry?.tasks?.total ?? 0;
  const taskRate = telemetry?.tasks?.completionRate ?? 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
      {/* 1. Kehadiran Kerja (Fresh Mint / Emerald Accent) */}
      <Link
        href="/daily-log?view=calendar"
        className="group relative bg-gradient-to-br from-white via-white to-emerald-50/30 border border-emerald-100/80 hover:border-emerald-300/90 rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-100 to-teal-50 text-emerald-600 flex items-center justify-center border border-emerald-200/60 shadow-2xs group-hover:scale-110 group-hover:rotate-3 transition-transform">
              <CalendarCheck2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                Tingkat Kehadiran
              </h3>
              <p className="text-xs text-slate-500">Presensi & Kalender</p>
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-emerald-50/60 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all">
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>

        <div className="space-y-3.5">
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-900 font-mono tracking-tight">
              {attendanceRate}%
            </span>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50/90 px-3 py-1 rounded-full border border-emerald-200/80 shadow-2xs">
              {presentDays} / {totalLogs} Hari
            </span>
          </div>

          {/* Smooth Gradient Progress Bar */}
          <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden p-0.5">
            <div
              className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full rounded-full transition-all duration-700"
              style={{ width: `${Math.min(attendanceRate, 100)}%` }}
            />
          </div>

          {/* Breakdown Pills */}
          <div className="flex items-center gap-1.5 pt-1 text-xs font-semibold flex-wrap">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80">
              {presentDays} Hadir
            </span>
            {leaveDays > 0 && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/80">
                {leaveDays} Izin
              </span>
            )}
            {sickDays > 0 && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200/80">
                {sickDays} Sakit
              </span>
            )}
            {absentDays > 0 && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200/80">
                {absentDays} Alfa
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* 2. Total Kegiatan Terisi (Electric Indigo / Violet Accent) */}
      <Link
        href="/daily-log"
        className="group relative bg-gradient-to-br from-white via-white to-indigo-50/30 border border-indigo-100/80 hover:border-indigo-300/90 rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-100 to-violet-50 text-indigo-600 flex items-center justify-center border border-indigo-200/60 shadow-2xs group-hover:scale-110 group-hover:rotate-3 transition-transform">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                Log Kegiatan
              </h3>
              <p className="text-xs text-slate-500">Aktivitas Jam Kerja</p>
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-indigo-50/60 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>

        <div className="space-y-3.5">
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-900 font-mono tracking-tight">
              {totalActs}
            </span>
            <span className="text-xs font-bold text-indigo-700 bg-indigo-50/90 px-3 py-1 rounded-full border border-indigo-200/80 shadow-2xs">
              Item Tercatat
            </span>
          </div>

          {/* Smooth Gradient Progress Bar */}
          <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden p-0.5">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                isLoggedToday
                  ? "bg-gradient-to-r from-indigo-500 to-violet-500 w-full"
                  : "bg-slate-300 w-1/4"
              }`}
            />
          </div>

          <div className="flex items-center justify-between pt-1 text-xs">
            <span className="text-slate-600">
              Hari ini:{" "}
              <strong className={isLoggedToday ? "text-emerald-700 font-bold" : "text-amber-700 font-bold"}>
                {isLoggedToday ? `${todayActsCount} kegiatan selesai` : "Belum dicatat"}
              </strong>
            </span>
            <span className="text-xs font-medium text-slate-500">
              {totalLogs > 0 ? `~${Math.round((totalActs / totalLogs) * 10) / 10} item / hari` : "-"}
            </span>
          </div>
        </div>
      </Link>

      {/* 3. Progres Task Kanban (Warm Amber / Peach Accent) */}
      <Link
        href="/tasks"
        className="group relative bg-gradient-to-br from-white via-white to-amber-50/30 border border-amber-100/80 hover:border-amber-300/90 rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-xl hover:shadow-amber-500/10 hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-100 to-orange-50 text-amber-600 flex items-center justify-center border border-amber-200/60 shadow-2xs group-hover:scale-110 group-hover:rotate-3 transition-transform">
              <CheckSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                Eksekusi Task
              </h3>
              <p className="text-xs text-slate-500">Papan Alur Kanban</p>
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-amber-50/60 text-amber-600 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-all">
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>

        <div className="space-y-3.5">
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-900 font-mono tracking-tight">
              {taskRate}%
            </span>
            <span className="text-xs font-bold text-amber-800 bg-amber-50/90 px-3 py-1 rounded-full border border-amber-200/80 shadow-2xs">
              {tasksDone} / {tasksTotal} Tugas
            </span>
          </div>

          {/* Smooth Gradient Progress Bar */}
          <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden p-0.5">
            <div
              className="bg-gradient-to-r from-amber-400 to-orange-500 h-full rounded-full transition-all duration-700"
              style={{ width: `${Math.min(taskRate, 100)}%` }}
            />
          </div>

          <div className="flex items-center gap-1.5 pt-1 text-xs font-semibold flex-wrap">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80">
              {tasksDone} Selesai
            </span>
            {tasksInProgress > 0 && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80">
                {tasksInProgress} On Progress
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
