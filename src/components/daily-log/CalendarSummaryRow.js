import { CalendarCheck2, ChevronLeft, ChevronRight, Printer } from "lucide-react";
import { MONTH_NAMES } from "@/lib/date";

export default function CalendarSummaryRow({
  currentYear,
  currentMonth,
  monthStats,
  onPrevMonth,
  onNextMonth,
  onToday,
}) {
  const breakdown = [
    { label: "Hadir", value: monthStats.hadir, badgeClass: "bg-[#2BFF75] text-[#09090b]" },
    { label: "Izin", value: monthStats.izin, badgeClass: "bg-[#0057FF] text-white" },
    { label: "Sakit", value: monthStats.sakit, badgeClass: "bg-[#09090b] text-white" },
    { label: "Alfa", value: monthStats.alfa, badgeClass: "bg-[#e11d48] text-white" },
  ];

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Neon Green Hero Stat (4 cols) */}
        <div className="lg:col-span-4 bg-[#2BFF75] text-[#09090b] rounded-3xl p-5 shadow-[0_12px_28px_rgba(43,255,117,0.26)] flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-[#09090b] text-white">
              <CalendarCheck2 className="w-3.5 h-3.5 text-[#2BFF75]" strokeWidth={1.75} />
              <span>Kehadiran {MONTH_NAMES[currentMonth]}</span>
            </span>
            <span className="text-xs font-mono font-semibold text-[#09090b]/80">{currentYear}</span>
          </div>
          <div className="mt-3 flex items-end justify-between gap-2">
            <p className="text-4xl font-semibold font-mono tabular-nums leading-none">
              {monthStats.rate}%
            </p>
            <div className="flex items-center gap-1.5 text-xs font-mono tabular-nums font-semibold">
              <span className="px-2 py-0.5 rounded-lg bg-white text-[#09090b]">{monthStats.hadir}H</span>
              <span className="px-2 py-0.5 rounded-lg bg-[#0057FF] text-white">{monthStats.izin}I</span>
              <span className="px-2 py-0.5 rounded-lg bg-[#09090b] text-white">{monthStats.sakit}S</span>
              <span className="px-2 py-0.5 rounded-lg bg-[#e11d48] text-white">{monthStats.alfa}A</span>
            </div>
          </div>
        </div>

        {/* White Calendar Nav Tile (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-5 shadow-[0_4px_24px_rgba(9,9,11,0.05)] flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h2 className="text-lg font-semibold text-[#09090b] tracking-tight">
                Kalender Kehadiran
              </h2>
              <p className="text-xs text-[#71717a]">
                Klik tanggal untuk melihat detail atau mencatat izin
              </p>
            </div>
            <button
              type="button"
              onClick={onToday}
              className="h-8 px-3 bg-[#2BFF75] hover:bg-[#19e862] text-[#09090b] rounded-xl text-xs font-semibold transition-colors duration-150 cursor-pointer"
            >
              Hari Ini
            </button>
          </div>

          <div className="flex items-center justify-between bg-[#eff4ff] rounded-2xl p-1.5">
            <button
              type="button"
              onClick={onPrevMonth}
              className="p-1.5 hover:bg-white text-[#0057FF] rounded-xl transition-colors duration-150 cursor-pointer"
              title="Bulan sebelumnya"
              aria-label="Bulan sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
            </button>
            <span className="px-3 font-semibold text-xs text-[#09090b] whitespace-nowrap">
              {MONTH_NAMES[currentMonth]} {currentYear}
            </span>
            <button
              type="button"
              onClick={onNextMonth}
              className="p-1.5 hover:bg-white text-[#0057FF] rounded-xl transition-colors duration-150 cursor-pointer"
              title="Bulan berikutnya"
              aria-label="Bulan berikutnya"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Deep Black Print Tile with Electric Blue CTA (3 cols) */}
        <div className="lg:col-span-3 bg-[#09090b] text-white rounded-3xl p-5 shadow-[0_12px_28px_rgba(9,9,11,0.18)] flex flex-col justify-between gap-3">
          <div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-[#2BFF75] text-[#09090b] text-[11px] font-semibold">
              Cetak Rekap
            </span>
            <p className="text-xs font-medium text-white/80 mt-2 leading-relaxed">
              Unduh atau cetak rekap presensi bulanan dalam format PDF.
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="w-full flex items-center justify-center gap-1.5 bg-[#0057FF] hover:bg-[#0046d5] text-white h-9 px-3.5 rounded-xl text-xs font-semibold transition-colors duration-150 cursor-pointer"
            title="Cetak PDF"
          >
            <Printer className="w-3.5 h-3.5 text-[#2BFF75]" strokeWidth={1.75} />
            <span>Cetak PDF</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {breakdown.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl p-4 bg-white text-[#09090b] shadow-[0_4px_20px_rgba(9,9,11,0.05)]"
          >
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold ${stat.badgeClass}`}>
              {stat.label}
            </span>
            <p className="text-2xl font-semibold font-mono tabular-nums mt-2.5 leading-none">
              {stat.value}
              <span className="text-xs font-sans font-normal ml-1.5 text-[#71717a]">
                hari
              </span>
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
