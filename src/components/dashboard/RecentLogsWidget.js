import Link from "next/link";
import { Clock, ArrowRight, CalendarDays, Plus } from "lucide-react";
import { formatIndonesianDate } from "@/lib/date";

export default function RecentLogsWidget({ logs, loading }) {
  return (
    <div className="h-full bg-white rounded-3xl p-5 sm:p-6 shadow-[0_4px_24px_rgba(9,9,11,0.05)] flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#0057FF] text-white flex items-center justify-center">
              <Clock className="w-4 h-4" strokeWidth={1.75} />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#09090b]">
                Jurnal Terkini
              </h2>
              <p className="text-xs text-[#71717a]">3 catatan terbaru</p>
            </div>
          </div>
          <Link
            href="/daily-log?view=calendar"
            className="text-xs font-semibold text-[#0057FF] hover:bg-[#eff4ff] flex items-center gap-1 px-2.5 py-1.5 rounded-xl transition-colors duration-150"
          >
            <span>Semua</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </Link>
        </div>

        {loading ? (
          <div className="space-y-2.5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-14 bg-[#eff4ff] rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : logs.length === 0 ? (
          <div className="text-center py-8 px-4 text-[#52525b] rounded-2xl text-xs bg-[#eff4ff]/50 flex flex-col items-center justify-center gap-2">
            <CalendarDays className="w-5 h-5 text-[#0057FF]" strokeWidth={1.5} />
            <p className="font-medium text-[#09090b]">Belum ada jurnal tersimpan</p>
            <Link
              href="/daily-log"
              className="mt-1 inline-flex items-center gap-1.5 h-8 px-3 rounded-xl bg-[#0057FF] text-white font-semibold text-xs hover:bg-[#0046d5] transition-colors duration-150"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Isi Jurnal Pertama</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {logs.map((log) => (
              <Link
                key={log.id}
                href={`/daily-log?date=${log.date}`}
                className="flex items-center justify-between p-3 rounded-2xl hover:bg-[#eff4ff]/70 transition-colors duration-150 group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-semibold text-xs font-mono tabular-nums ${
                      log.attendance === "Hadir"
                        ? "bg-[#2BFF75] text-[#09090b]"
                        : log.attendance === "Izin"
                        ? "bg-[#0057FF] text-white"
                        : log.attendance === "Sakit"
                        ? "bg-[#09090b] text-white"
                        : "bg-[#e11d48] text-white"
                    }`}
                  >
                    {log.attendance === "Hadir" ? "HD" : log.attendance.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-[13px] text-[#09090b] truncate">
                      {formatIndonesianDate(log.date)}
                    </p>
                    <p className="text-xs text-[#71717a] truncate mt-0.5 tabular-nums">
                      {log.activities && log.activities.length > 0
                        ? `${log.activities.length} aktivitas`
                        : log.learning || "Belum ada rincian"}
                    </p>
                  </div>
                </div>

                <ArrowRight className="w-3.5 h-3.5 text-[#a1a1aa] group-hover:text-[#0057FF] shrink-0 transition-colors duration-150" strokeWidth={1.75} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
