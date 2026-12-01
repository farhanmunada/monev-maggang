import { Coins } from "lucide-react";
import { SHORT_DAY_NAMES } from "@/lib/date";

export default function CalendarGrid({ loading, calendarCells, todayStr, onSelectDate }) {
  return (
    <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-[0_4px_24px_rgba(9,9,11,0.05)]">
      <div className="grid grid-cols-7 gap-1 md:gap-2 mb-2 text-center">
        {SHORT_DAY_NAMES.map((dayName, idx) => (
          <div
            key={dayName}
            className={`py-2 text-xs font-medium ${
              idx === 6 ? "text-[#e11d48]" : "text-[#71717a]"
            }`}
          >
            {dayName}
          </div>
        ))}
      </div>

      {loading ? (
        <div className="py-20 text-center text-xs text-[#71717a] font-medium">
          Memuat kalender presensi
        </div>
      ) : (
        <div className="grid grid-cols-7 gap-1.5 md:gap-2.5">
          {calendarCells.map((cell) => {
            if (cell.isBlank) {
              return (
                <div
                  key={cell.key}
                  className="min-h-[75px] md:min-h-[96px] rounded-2xl bg-[#f8fbff] pointer-events-none"
                />
              );
            }

            const isToday = cell.dateStr === todayStr;
            const attendance = cell.log?.attendance;
            const actCount = cell.log?.activities?.length || 0;

            return (
              <div
                key={cell.key}
                onClick={() => onSelectDate(cell.dateStr)}
                className={`min-h-[75px] md:min-h-[96px] p-2.5 rounded-2xl transition-shadow duration-150 flex flex-col justify-between cursor-pointer group select-none relative ${
                  isToday
                    ? "bg-[#eff4ff] ring-2 ring-[#0057FF] shadow-[0_4px_14px_rgba(0,87,255,0.16)]"
                    : "bg-white shadow-[0_2px_10px_rgba(9,9,11,0.04)] hover:shadow-[0_6px_18px_rgba(0,87,255,0.10)]"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-xs md:text-sm font-mono tabular-nums font-semibold ${
                      isToday
                        ? "w-6 h-6 rounded-lg bg-[#0057FF] text-white flex items-center justify-center text-xs"
                        : cell.isSunday
                        ? "text-[#e11d48]"
                        : cell.isPayday
                        ? "text-[#0057FF]"
                        : "text-[#09090b]"
                    }`}
                  >
                    {cell.day}
                  </span>

                  <div className="flex items-center gap-1 shrink-0">
                    {cell.isPayday && (
                      <span
                        title="Cutoff periode & hari gajian"
                        className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-semibold bg-[#09090b] text-[#2BFF75]"
                      >
                        <Coins className="w-2.5 h-2.5" strokeWidth={1.75} />
                        <span className="hidden md:inline">Gaji</span>
                      </span>
                    )}

                    {cell.log && actCount > 0 && (
                      <span className="hidden md:inline-flex text-[10px] font-mono tabular-nums px-1.5 py-0.5 rounded-md bg-[#eff4ff] text-[#0057FF] font-semibold">
                        {actCount}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-1">
                  {cell.log ? (
                    <div
                      className={`px-1.5 py-1 rounded-lg text-[11px] font-semibold text-center truncate ${
                        attendance === "Hadir"
                          ? "bg-[#2BFF75] text-[#09090b]"
                          : attendance === "Izin"
                          ? "bg-[#0057FF] text-white"
                          : attendance === "Sakit"
                          ? "bg-[#09090b] text-white"
                          : "bg-[#e11d48] text-white"
                      }`}
                    >
                      <span className="md:hidden">
                        {attendance === "Hadir" ? "HD" : attendance?.slice(0, 2)}
                      </span>
                      <span className="hidden md:inline">{attendance}</span>
                    </div>
                  ) : cell.isSunday ? (
                    <div className="text-[11px] text-[#a1a1aa] text-center py-1">Libur</div>
                  ) : cell.isSystemAlfa ? (
                    <div className="px-1.5 py-1 rounded-lg text-[11px] font-semibold text-center truncate bg-[#e11d48] text-white">
                      Alfa
                    </div>
                  ) : (
                    <div className="text-[11px] text-[#0057FF] text-center py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150 font-semibold">
                      + Catat
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-5 pt-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-medium text-[#71717a] mr-1">Keterangan:</span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-[#2BFF75] text-[#09090b]">
            Hadir
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-[#0057FF] text-white">
            Izin
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-[#09090b] text-white">
            Sakit
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-[#e11d48] text-white">
            Alfa
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#09090b] bg-[#eff4ff] px-3 py-1.5 rounded-xl">
          <Coins className="w-3.5 h-3.5 text-[#0057FF]" strokeWidth={1.75} />
          <span className="tabular-nums">Tgl 20: Cutoff siklus dan hari gajian</span>
        </div>
      </div>
    </div>
  );
}
