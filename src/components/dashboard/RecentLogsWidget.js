import Link from "next/link";
import { Clock, ArrowRight, CalendarDays, Plus } from "lucide-react";
import { formatIndonesianDate } from "@/lib/date";

export default function RecentLogsWidget({ logs, loading }) {
  return (
    <div className="bg-white/95 border border-indigo-100/80 rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-md transition-all">
      <div>
        <div className="flex justify-between items-center mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100 shadow-2xs">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                Jurnal & Presensi Terkini
              </h2>
              <p className="text-xs text-slate-500">Histori log harian terbaru</p>
            </div>
          </div>
          <Link
            href="/daily-log?view=calendar"
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-indigo-50 transition-colors"
          >
            <span>Buka Kalender</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-slate-100 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : logs.length === 0 ? (
          <div className="text-center py-10 px-4 text-slate-500 border border-dashed border-indigo-200/80 rounded-2xl text-xs bg-indigo-50/20 flex flex-col items-center justify-center gap-2">
            <CalendarDays className="w-6 h-6 text-indigo-400" />
            <p className="font-medium text-slate-700">Belum ada jurnal yang disimpan</p>
            <Link
              href="/daily-log"
              className="mt-1 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-600 text-white font-semibold text-xs shadow-xs hover:bg-indigo-700 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" /> Isi Jurnal Pertama
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {logs.map((log) => (
              <Link
                key={log.id}
                href={`/daily-log?date=${log.date}`}
                className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-100 bg-white hover:border-indigo-200 hover:shadow-sm hover:-translate-y-0.5 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-xs font-mono shadow-2xs ${
                      log.attendance === "Hadir"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200/80"
                        : log.attendance === "Izin"
                        ? "bg-amber-50 text-amber-700 border border-amber-200/80"
                        : log.attendance === "Sakit"
                        ? "bg-sky-50 text-sky-700 border border-sky-200/80"
                        : "bg-rose-50 text-rose-700 border border-rose-200/80"
                    }`}
                  >
                    {log.attendance === "Hadir" ? "HD" : log.attendance.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-xs text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {formatIndonesianDate(log.date)}
                    </p>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {log.activities && log.activities.length > 0
                        ? `${log.activities.length} aktivitas tercatat`
                        : log.learning || "Belum ada rincian kegiatan"}
                    </p>
                  </div>
                </div>

                <span className="text-xs font-semibold text-indigo-500 group-hover:text-indigo-700 hidden sm:inline-flex items-center gap-1 bg-indigo-50/60 px-2.5 py-1 rounded-full group-hover:bg-indigo-100/80 transition-all">
                  Buka <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
