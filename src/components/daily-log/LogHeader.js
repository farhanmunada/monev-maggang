"use client";

import { useState, useMemo } from "react";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock,
  X,
  CalendarDays,
  Sparkles,
  FileText,
  CalendarCheck2,
} from "lucide-react";
import { formatYMD } from "@/lib/date";

const MONTH_NAMES = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export default function LogHeader({
  selectedDate,
  formattedDate,
  attendance,
  onAttendanceChange,
  isSunday,
  isToday,
  hasExistingLog,
  onPrevDay,
  onNextDay,
  onToday,
  onDateChange,
  activeView = "editor",
  onViewChange,
  onOpenReportModal,
}) {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  // Month and Year state for the custom picker
  const [pickerDate, setPickerDate] = useState(() => {
    return selectedDate ? new Date(selectedDate) : new Date();
  });

  const pickerYear = pickerDate.getFullYear();
  const pickerMonth = pickerDate.getMonth();

  const handlePrevPickerMonth = () => {
    setPickerDate(new Date(pickerYear, pickerMonth - 1, 1));
  };

  const handleNextPickerMonth = () => {
    setPickerDate(new Date(pickerYear, pickerMonth + 1, 1));
  };

  // Calendar cells for picker
  const pickerCells = useMemo(() => {
    const firstDay = new Date(pickerYear, pickerMonth, 1);
    const totalDays = new Date(pickerYear, pickerMonth + 1, 0).getDate();
    // Monday-based (0 = Mon, 6 = Sun)
    const startOffset = (firstDay.getDay() + 6) % 7;

    const cells = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push({ isBlank: true, key: `empty-${i}` });
    }
    for (let d = 1; d <= totalDays; d++) {
      const pad = (n) => String(n).padStart(2, "0");
      const dateStr = `${pickerYear}-${pad(pickerMonth + 1)}-${pad(d)}`;
      cells.push({
        isBlank: false,
        key: dateStr,
        day: d,
        dateStr,
      });
    }
    return cells;
  }, [pickerYear, pickerMonth]);

  const todayStr = formatYMD();

  return (
    <>
      <div className="bg-white/95 border border-indigo-100/90 rounded-3xl p-6 sm:p-7 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-5 shadow-xs hover:shadow-md transition-all">
        <div className="space-y-2.5">
          {/* Top Badges & View Switcher */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* View Switcher Pills */}
            <div className="flex items-center bg-slate-100/90 p-1 rounded-full border border-slate-200/80 mr-1.5 shadow-2xs">
              <button
                type="button"
                onClick={() => onViewChange && onViewChange("editor")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeView === "editor"
                    ? "bg-white text-indigo-600 shadow-xs font-bold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Editor Jurnal</span>
              </button>
              <button
                type="button"
                onClick={() => onViewChange && onViewChange("calendar")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeView === "calendar"
                    ? "bg-white text-indigo-600 shadow-xs font-bold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <CalendarCheck2 className="w-3.5 h-3.5" />
                <span>Kalender Presensi</span>
              </button>
            </div>

            {activeView === "editor" && (
              <>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50/70 text-indigo-700 border border-indigo-200/60 shadow-2xs">
                  <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                  {isSunday ? "Libur Akhir Pekan" : "Jurnal Harian"}
                </span>

                {hasExistingLog ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Tersimpan
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200/80 shadow-2xs">
                    <Clock className="w-3.5 h-3.5 text-amber-600" />
                    Belum Disimpan
                  </span>
                )}
              </>
            )}
          </div>

          {/* Date Title with Quick Day Stepper & Custom Picker Trigger */}
          {activeView === "editor" ? (
            <div className="flex items-center gap-3 flex-wrap pt-1">
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
                {formattedDate}
              </h1>

              <div className="flex items-center bg-slate-100/90 rounded-full p-1 border border-slate-200/80 shadow-2xs">
                <button
                  type="button"
                  onClick={onPrevDay}
                  className="p-1 hover:bg-white rounded-full text-slate-700 transition-colors cursor-pointer"
                  title="Hari sebelumnya"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {!isToday && (
                  <button
                    type="button"
                    onClick={onToday}
                    className="px-2.5 py-0.5 text-xs font-bold text-indigo-700 bg-white hover:bg-indigo-50 rounded-full transition-colors cursor-pointer shadow-2xs"
                  >
                    Hari Ini
                  </button>
                )}
                <button
                  type="button"
                  onClick={onNextDay}
                  className="p-1 hover:bg-white rounded-full text-slate-700 transition-colors cursor-pointer"
                  title="Hari berikutnya"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Custom Date Picker Popover Button */}
              <button
                type="button"
                onClick={() => {
                  setPickerDate(new Date(selectedDate));
                  setIsDatePickerOpen(true);
                }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold bg-white hover:bg-indigo-50/60 text-slate-700 hover:text-indigo-700 border border-slate-200 hover:border-indigo-200 rounded-full shadow-2xs cursor-pointer transition-all"
                title="Pilih tanggal dari kalender"
              >
                <CalendarDays className="w-3.5 h-3.5 text-indigo-500" />
                <span>Pilih Tanggal</span>
              </button>
            </div>
          ) : (
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
              Rekap Presensi & Kehadiran
            </h1>
          )}
        </div>

        {/* Action Controls & Presence Status */}
        <div className="w-full md:w-auto flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-3">
          <button
            type="button"
            onClick={onOpenReportModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-sm shadow-indigo-500/25 hover:shadow-indigo-500/35 transition-all cursor-pointer active:scale-95"
            title="Formulasi narasi laporan formal dengan AI"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Buat Laporan AI</span>
          </button>

          {activeView === "editor" && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-500">Status Kehadiran:</span>
              {attendance === "Izin" ? (
                <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200/80 text-xs font-bold shadow-2xs">
                  Izin Resmi
                </span>
              ) : attendance === "Sakit" ? (
                <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200/80 text-xs font-bold shadow-2xs">
                  Sakit
                </span>
              ) : (
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-xs font-bold shadow-2xs">
                  Hadir
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Playful Date Picker Modal */}
      {isDatePickerOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl border border-indigo-100 overflow-hidden animate-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-indigo-50/50 to-violet-50/50">
              <div className="flex items-center gap-2.5">
                <CalendarDays className="w-4 h-4 text-indigo-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  Pilih Tanggal Jurnal
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsDatePickerOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Month & Year Navigation */}
            <div className="p-5">
              <div className="flex items-center justify-between mb-3.5 bg-slate-100/80 rounded-2xl p-2 border border-slate-200/60">
                <button
                  type="button"
                  onClick={handlePrevPickerMonth}
                  className="p-1 rounded-xl hover:bg-white text-slate-700 cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-bold text-xs text-slate-900">
                  {MONTH_NAMES[pickerMonth]} {pickerYear}
                </span>
                <button
                  type="button"
                  onClick={handleNextPickerMonth}
                  className="p-1 rounded-xl hover:bg-white text-slate-700 cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Day Name Headers */}
              <div className="grid grid-cols-7 gap-1 text-center font-bold text-[11px] text-slate-400 mb-2">
                <span>Sen</span>
                <span>Sel</span>
                <span>Rab</span>
                <span>Kam</span>
                <span>Jum</span>
                <span>Sab</span>
                <span className="text-rose-500">Min</span>
              </div>

              {/* Day Grid */}
              <div className="grid grid-cols-7 gap-1">
                {pickerCells.map((cell) => {
                  if (cell.isBlank) {
                    return <div key={cell.key} className="h-9" />;
                  }

                  const isSelected = cell.dateStr === selectedDate;
                  const isCurrentDay = cell.dateStr === todayStr;

                  return (
                    <button
                      key={cell.key}
                      type="button"
                      onClick={() => {
                        onDateChange(cell.dateStr);
                        setIsDatePickerOpen(false);
                      }}
                      className={`h-9 rounded-xl text-xs font-semibold flex items-center justify-center transition-all cursor-pointer ${
                        isSelected
                          ? "bg-gradient-to-tr from-indigo-600 to-violet-600 text-white shadow-xs"
                          : isCurrentDay
                          ? "bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {cell.day}
                    </button>
                  );
                })}
              </div>

              {/* Quick Actions Footer */}
              <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    onDateChange(todayStr);
                    setIsDatePickerOpen(false);
                  }}
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
                >
                  Hari Ini ({todayStr})
                </button>

                <button
                  type="button"
                  onClick={() => setIsDatePickerOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-full text-xs font-semibold text-slate-700 cursor-pointer transition-colors"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
