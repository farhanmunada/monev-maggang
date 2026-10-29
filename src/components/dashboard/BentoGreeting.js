"use client";

import Link from "next/link";
import { formatIndonesianDate, formatYMD } from "@/lib/date";
import { Calendar, ArrowRight, CheckCircle2, Clock3, Sparkles, Flame } from "lucide-react";

export default function BentoGreeting({ telemetry }) {
  const todayStr = formatYMD();
  const formattedToday = formatIndonesianDate(todayStr);
  const isLogged = telemetry?.today?.isLogged;
  const todayStatus = telemetry?.today?.status;
  const todayActsCount = telemetry?.today?.activitiesCount || 0;

  // Cheerful contextual greeting based on current hour
  const currentHour = new Date().getHours();
  let timeGreeting = "Selamat pagi";
  if (currentHour >= 11 && currentHour < 15) timeGreeting = "Selamat siang";
  else if (currentHour >= 15 && currentHour < 18) timeGreeting = "Selamat sore";
  else if (currentHour >= 18 || currentHour < 4) timeGreeting = "Selamat malam";

  const inspiringQuotes = [
    "Satu baris kode atau catatan hari ini adalah pondasi karya hebat esok hari.",
    "Progres konsisten lebih baik daripada sempurna yang tertunda.",
    "Dokumentasikan idemu, selesaikan task-mu, nikmati prosesnya!",
    "Belajar hal baru setiap hari adalah esensi sejati dari petualangan magang.",
  ];

  const quoteIndex = new Date().getDate() % inspiringQuotes.length;
  const quote = inspiringQuotes[quoteIndex];

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-white via-indigo-50/30 to-violet-50/40 border border-indigo-100/90 rounded-3xl p-6 sm:p-8 md:p-9 shadow-md shadow-indigo-500/5 transition-all hover:shadow-lg hover:shadow-indigo-500/8">
      {/* Playful subtle decorative glow bubbles */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-gradient-to-br from-indigo-200/40 to-pink-200/30 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-10 left-1/3 w-40 h-40 bg-gradient-to-tr from-amber-200/30 to-violet-200/20 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          {/* Status & Date Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-indigo-700 border border-indigo-200/70 shadow-2xs">
              <Calendar className="w-3.5 h-3.5 text-indigo-500" />
              {formattedToday}
            </span>

            {isLogged ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Presensi: {todayStatus} • {todayActsCount} Aktivitas
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200/80 shadow-2xs">
                <Clock3 className="w-3.5 h-3.5 text-amber-600" />
                Jurnal Hari Ini Belum Diisi
              </span>
            )}

            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-violet-50 text-violet-700 border border-violet-200/80 shadow-2xs">
              <Sparkles className="w-3 h-3 text-violet-500" />
              Siap Produktif
            </span>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {timeGreeting}! <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Yuk mulai harimu.</span>
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              "{quote}"
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex-shrink-0 self-start md:self-center">
          <Link
            href="/daily-log"
            className="group inline-flex items-center gap-2.5 bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-xs sm:text-sm px-6 py-3 rounded-full font-bold shadow-md shadow-indigo-500/25 hover:shadow-indigo-500/35 active:scale-95 transition-all duration-200"
          >
            <span>{isLogged ? "Perbarui Jurnal Hari Ini" : "Mulai Isi Jurnal"}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
