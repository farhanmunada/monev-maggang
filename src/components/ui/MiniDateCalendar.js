"use client";

import { useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MONTH_NAMES, buildCalendarMonthGrid } from "@/lib/date";

/**
 * Reusable compact Monday-first month grid for custom date popovers and modals.
 */
export default function MiniDateCalendar({
  pickerDate,
  onPickerDateChange,
  selectedDate,
  todayStr,
  onSelectDate,
  compact = false,
}) {
  const pickerYear = pickerDate.getFullYear();
  const pickerMonth = pickerDate.getMonth();

  const cells = useMemo(
    () => buildCalendarMonthGrid(pickerYear, pickerMonth),
    [pickerYear, pickerMonth]
  );

  const dayHeaders = compact
    ? ["S", "S", "R", "K", "J", "S", "M"]
    : ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

  return (
    <div>
      <div className={`flex items-center justify-between bg-[#eff4ff] rounded-xl ${compact ? "mb-2.5 p-1" : "mb-3 p-1.5"}`}>
        <button
          type="button"
          onClick={() => onPickerDateChange(new Date(pickerYear, pickerMonth - 1, 1))}
          aria-label="Bulan sebelumnya"
          className={`${compact ? "p-1" : "p-1.5"} rounded-lg hover:bg-white text-[#0057FF] cursor-pointer transition-colors duration-150`}
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
        </button>
        <span className="font-semibold text-xs text-[#09090b]">
          {MONTH_NAMES[pickerMonth]} {pickerYear}
        </span>
        <button
          type="button"
          onClick={() => onPickerDateChange(new Date(pickerYear, pickerMonth + 1, 1))}
          aria-label="Bulan berikutnya"
          className={`${compact ? "p-1" : "p-1.5"} rounded-lg hover:bg-white text-[#0057FF] cursor-pointer transition-colors duration-150`}
        >
          <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
        </button>
      </div>

      <div className={`grid grid-cols-7 gap-1 text-center font-medium ${compact ? "text-[10px] mb-1" : "text-[11px] mb-2"} text-[#71717a]`}>
        {dayHeaders.map((label, idx) => (
          <span key={`${label}-${idx}`} className={idx === 6 ? "text-[#e11d48]" : ""}>
            {label}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((cell) => {
          if (cell.isBlank) {
            return <div key={cell.key} className={compact ? "h-7" : "h-9"} />;
          }

          const isSelected = cell.dateStr === selectedDate;
          const isCurrentDay = cell.dateStr === todayStr;

          return (
            <button
              key={cell.key}
              type="button"
              onClick={() => onSelectDate(cell.dateStr)}
              className={`${compact ? "h-7 rounded-lg text-[11px]" : "h-9 rounded-xl text-xs"} font-mono tabular-nums font-semibold flex items-center justify-center transition-colors duration-150 cursor-pointer ${
                isSelected
                  ? "bg-[#0057FF] text-white"
                  : isCurrentDay
                  ? "bg-[#2BFF75] text-[#09090b]"
                  : "text-[#09090b] hover:bg-[#eff4ff] hover:text-[#0057FF]"
              }`}
            >
              {cell.day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
