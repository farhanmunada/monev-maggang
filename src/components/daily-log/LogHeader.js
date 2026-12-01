"use client";

import { useState } from "react";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock,
  X,
  CalendarDays,
  FileText,
  CalendarCheck2,
  Wand2,
} from "lucide-react";
import { formatYMD, parseLocalYMD } from "@/lib/date";
import ThreeBentoObject from "@/components/ui/ThreeBentoObject";
import MiniDateCalendar from "@/components/ui/MiniDateCalendar";

export default function LogHeader({
  selectedDate,
  formattedDate,
  attendance,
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
  const [pickerDate, setPickerDate] = useState(() => parseLocalYMD(selectedDate));

  const todayStr = formatYMD();

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Bento Hero (7 cols): Electric Blue + Overlapping Soft-Clay 3D Asset */}
        <div className="lg:col-span-7 relative bg-[#0057FF] rounded-3xl p-5 sm:p-7 text-white flex flex-col justify-between gap-4 overflow-visible shadow-[0_14px_34px_rgba(0,87,255,0.24)] pr-24 sm:pr-44 lg:pr-48">
          <div className="space-y-3.5 relative z-10">
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center bg-[#09090b]/25 p-1 rounded-2xl mr-1">
                <button
                  type="button"
                  onClick={() => onViewChange && onViewChange("editor")}
                  className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-xl text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                    activeView === "editor"
                      ? "bg-[#2BFF75] text-[#09090b]"
                      : "text-white/90 hover:bg-white/10"
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Editor Jurnal</span>
                </button>
                <button
                  type="button"
                  onClick={() => onViewChange && onViewChange("calendar")}
                  className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-xl text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                    activeView === "calendar"
                      ? "bg-[#2BFF75] text-[#09090b]"
                      : "text-white/90 hover:bg-white/10"
                  }`}
                >
                  <CalendarCheck2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Kalender Presensi</span>
                </button>
              </div>

              {activeView === "editor" && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-medium bg-white/15 text-white">
                  <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>{isSunday ? "Libur Akhir Pekan" : "Jurnal Harian"}</span>
                </span>
              )}
            </div>

            {activeView === "editor" ? (
              <div className="space-y-3">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight text-white">
                  {formattedDate}
                </h1>

                <div className="flex items-center gap-2 flex-wrap">
                  <div className="flex items-center bg-[#09090b]/25 rounded-xl p-1">
                    <button
                      type="button"
                      onClick={onPrevDay}
                      className="p-1.5 hover:bg-white hover:text-[#0057FF] rounded-lg text-white transition-colors duration-150 cursor-pointer"
                      title="Hari sebelumnya"
                      aria-label="Hari sebelumnya"
                    >
                      <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                    {!isToday && (
                      <button
                        type="button"
                        onClick={onToday}
                        className="px-2.5 py-1 text-xs font-semibold text-[#09090b] bg-[#2BFF75] hover:bg-[#19e862] rounded-lg transition-colors duration-150 cursor-pointer"
                      >
                        Hari ini
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={onNextDay}
                      className="p-1.5 hover:bg-white hover:text-[#0057FF] rounded-lg text-white transition-colors duration-150 cursor-pointer"
                      title="Hari berikutnya"
                      aria-label="Hari berikutnya"
                    >
                      <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setPickerDate(parseLocalYMD(selectedDate));
                      setIsDatePickerOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 text-xs font-semibold bg-white hover:bg-[#eff4ff] text-[#09090b] rounded-xl cursor-pointer transition-colors duration-150"
                    title="Pilih tanggal dari kalender"
                  >
                    <CalendarDays className="w-3.5 h-3.5 text-[#0057FF]" strokeWidth={1.75} />
                    <span>Pilih Tanggal</span>
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight text-white">
                  Rekap Presensi dan Kehadiran
                </h1>
                <p className="text-sm text-white/80 mt-1">
                  Pantau kehadiran bulanan, izin, sakit, dan log harian dalam satu grid kalender.
                </p>
              </div>
            )}
          </div>

          <div className="block absolute -right-2 -top-5 sm:top-auto sm:-bottom-5 sm:-right-4 lg:-right-6 lg:-bottom-6 z-20 pointer-events-none rotate-[5deg]">
            <ThreeBentoObject
              variant={activeView === "calendar" ? "calendar" : "journal"}
              className="w-24 h-24 sm:w-40 sm:h-40 lg:w-48 lg:h-48"
            />
          </div>
        </div>

        {/* Right Bento Tile (5 cols): Solid Neon Green Status & Black CTA Tile */}
        <div className="lg:col-span-5 bg-[#2BFF75] rounded-3xl p-5 sm:p-6 text-[#09090b] flex flex-col justify-between gap-4 shadow-[0_14px_34px_rgba(43,255,117,0.26)]">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-[#09090b] text-white text-[11px] font-semibold">
                {activeView === "editor" ? "Status Jurnal & Kehadiran" : "Laporan AI Otomatis"}
              </span>
              <h2 className="text-lg font-semibold text-[#09090b] mt-2 tracking-tight">
                {activeView === "editor"
                  ? attendance === "Izin"
                    ? "Izin Resmi"
                    : attendance === "Sakit"
                    ? "Sedang Sakit"
                    : "Hadir Aktif"
                  : "Ekspor Ringkasan Kerja"}
              </h2>
            </div>

            {activeView === "editor" &&
              (hasExistingLog ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-[#09090b] text-[#2BFF75]">
                  <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>Tersimpan</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-white text-[#09090b]">
                  <Clock className="w-3.5 h-3.5 text-[#0057FF]" strokeWidth={2} />
                  <span>Belum disimpan</span>
                </span>
              ))}
          </div>

          <div className="bg-white rounded-2xl p-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#09090b]">Ringkasan Laporan AI</p>
              <p className="text-[11px] text-[#71717a] truncate">
                Buat laporan harian atau mingguan dari catatan log
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenReportModal}
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-xl text-xs font-semibold bg-[#09090b] hover:bg-[#18181b] text-white transition-[background-color,transform] duration-150 cursor-pointer active:scale-[0.98] shrink-0"
              title="Buat ringkasan laporan dari catatan harian"
            >
              <Wand2 className="w-3.5 h-3.5 text-[#2BFF75]" strokeWidth={1.75} />
              <span>Buat Laporan</span>
            </button>
          </div>
        </div>
      </div>

      {isDatePickerOpen && (
        <div
          className="fixed inset-0 bg-[#09090b]/40 backdrop-blur-xs flex items-center justify-center p-4 z-50"
          onClick={() => setIsDatePickerOpen(false)}
        >
          <div
            className="bg-white w-full max-w-sm rounded-3xl shadow-[0_20px_50px_rgba(9,9,11,0.16)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-[#0057FF] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarDays className="w-4 h-4 text-[#2BFF75]" strokeWidth={1.75} />
                <h3 className="text-sm font-semibold">Pilih Tanggal Jurnal</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsDatePickerOpen(false)}
                aria-label="Tutup pemilih tanggal"
                className="text-white/80 hover:text-white p-1.5 rounded-xl hover:bg-white/15 transition-colors duration-150 cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-5">
              <MiniDateCalendar
                pickerDate={pickerDate}
                onPickerDateChange={setPickerDate}
                selectedDate={selectedDate}
                todayStr={todayStr}
                onSelectDate={(dateStr) => {
                  onDateChange(dateStr);
                  setIsDatePickerOpen(false);
                }}
              />

              <div className="mt-4 pt-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    onDateChange(todayStr);
                    setIsDatePickerOpen(false);
                  }}
                  className="text-xs font-semibold text-[#0057FF] hover:text-[#0046d5] cursor-pointer font-mono tabular-nums"
                >
                  Hari ini ({todayStr})
                </button>

                <button
                  type="button"
                  onClick={() => setIsDatePickerOpen(false)}
                  className="px-3.5 py-1.5 bg-[#09090b] hover:bg-[#18181b] rounded-xl text-xs font-medium text-white cursor-pointer transition-colors duration-150"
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
