"use client";

import { useState, useEffect, useMemo } from "react";
import {
  CalendarCheck2,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  BookOpen,
  AlertCircle,
  X,
  Coins,
  Printer,
  Sparkles,
  Loader2,
  ExternalLink,
  Plus,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";
import { formatYMD, formatIndonesianDate } from "@/lib/date";

const MONTH_NAMES = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

const DAY_NAMES = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

export default function AttendanceCalendarView({ onSwitchToEditor }) {
  const [loading, setLoading] = useState(true);
  const [logs, setLogs] = useState([]);
  const [viewDate, setViewDate] = useState(() => new Date());
  const [selectedDateStr, setSelectedDateStr] = useState(null);

  // Leave submission in modal
  const [isLeaveModalMode, setIsLeaveModalMode] = useState(false);
  const [leaveType, setLeaveType] = useState("Izin");
  const [leaveReason, setLeaveReason] = useState("");
  const [isSubmittingLeave, setIsSubmittingLeave] = useState(false);
  const [isGeneratingExcuse, setIsGeneratingExcuse] = useState(false);

  const currentYear = viewDate.getFullYear();
  const currentMonth = viewDate.getMonth();
  const todayStr = formatYMD();

  const fetchMonthLogs = async () => {
    try {
      setLoading(true);
      const pad = (n) => String(n).padStart(2, "0");
      const firstDayStr = `${currentYear}-${pad(currentMonth + 1)}-01`;
      const lastDay = new Date(currentYear, currentMonth + 1, 0).getDate();
      const lastDayStr = `${currentYear}-${pad(currentMonth + 1)}-${pad(lastDay)}`;

      const { data, error } = await supabase
        .from("daily_logs")
        .select("*, activities(*)")
        .gte("date", firstDayStr)
        .lte("date", lastDayStr)
        .order("date", { ascending: true });

      if (error) throw error;
      setLogs(data || []);
    } catch (err) {
      console.error("Error fetching logs:", err);
      toast.error("Gagal memuat rekap presensi.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMonthLogs();
  }, [currentYear, currentMonth]);

  const logsByDate = useMemo(() => {
    const map = {};
    logs.forEach((log) => {
      map[log.date] = log;
    });
    return map;
  }, [logs]);

  const handlePrevMonth = () => {
    setViewDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(currentYear, currentMonth + 1, 1));
  };

  const handleToday = () => {
    setViewDate(new Date());
  };

  const handleOpenInEditor = (dateStr) => {
    setSelectedDateStr(null);
    if (onSwitchToEditor) {
      onSwitchToEditor(dateStr);
    }
  };

  const handleGenerateExcuse = async () => {
    setIsGeneratingExcuse(true);
    try {
      const res = await fetch("/api/generate-excuse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: leaveType }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal membuat alasan.");
      setLeaveReason(data.excuse);
      toast.success("Saran alasan AI siap!");
    } catch (err) {
      toast.error(err.message || "Gagal membuat alasan.");
    } finally {
      setIsGeneratingExcuse(false);
    }
  };

  const handleSubmitLeave = async (e) => {
    e.preventDefault();
    if (!selectedDateStr) return;
    setIsSubmittingLeave(true);

    try {
      const existing = logsByDate[selectedDateStr];
      const payload = {
        date: selectedDateStr,
        attendance: leaveType,
        obstacle: leaveReason,
        learning: "",
      };

      if (existing) {
        const { error } = await supabase
          .from("daily_logs")
          .update(payload)
          .eq("id", existing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("daily_logs").insert([payload]);
        if (error) throw error;
      }

      toast.success(`Berhasil mencatat status ${leaveType}.`);
      setIsLeaveModalMode(false);
      setSelectedDateStr(null);
      await fetchMonthLogs();
    } catch (err) {
      console.error("Error submitting leave:", err);
      toast.error("Gagal menyimpan izin/sakit.");
    } finally {
      setIsSubmittingLeave(false);
    }
  };

  // Calendar cells
  const calendarCells = useMemo(() => {
    const firstDay = new Date(currentYear, currentMonth, 1);
    const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();
    const startOffset = (firstDay.getDay() + 6) % 7;

    const cells = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push({ isBlank: true, key: `empty-${i}` });
    }

    const pad = (n) => String(n).padStart(2, "0");
    for (let d = 1; d <= totalDays; d++) {
      const dateStr = `${currentYear}-${pad(currentMonth + 1)}-${pad(d)}`;
      const dayDate = new Date(currentYear, currentMonth, d);
      const isSun = dayDate.getDay() === 0;
      const isPayday = d === 20;
      const log = logsByDate[dateStr];
      const isPast = dateStr < todayStr;
      const isSystemAlfa = isPast && !isSun && !log;

      cells.push({
        isBlank: false,
        key: dateStr,
        day: d,
        dateStr,
        isSunday: isSun,
        isPayday,
        log,
        isSystemAlfa,
      });
    }

    return cells;
  }, [currentYear, currentMonth, logsByDate, todayStr]);

  // Statistics
  const monthStats = useMemo(() => {
    let hadir = 0;
    let izin = 0;
    let sakit = 0;
    let alfa = 0;

    logs.forEach((l) => {
      if (l.attendance === "Hadir") hadir++;
      else if (l.attendance === "Izin") izin++;
      else if (l.attendance === "Sakit") sakit++;
    });

    const pad = (n) => String(n).padStart(2, "0");
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    for (let d = 1; d <= daysInMonth; d++) {
      const dStr = `${currentYear}-${pad(currentMonth + 1)}-${pad(d)}`;
      const dObj = new Date(currentYear, currentMonth, d);
      const isSun = dObj.getDay() === 0;
      if (!isSun && dStr < todayStr && !logsByDate[dStr]) {
        alfa++;
      }
    }

    const totalCalculated = hadir + izin + sakit + alfa;
    const rate = totalCalculated > 0 ? Math.round((hadir / totalCalculated) * 100) : 100;

    return { hadir, izin, sakit, alfa, total: totalCalculated, rate };
  }, [currentYear, currentMonth, logs, logsByDate, todayStr]);

  const selectedLog = selectedDateStr ? logsByDate[selectedDateStr] : null;

  return (
    <div className="space-y-6">
      {/* Sub Header & Month Controls */}
      <div className="bg-white/95 border border-indigo-100/90 rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-xs hover:shadow-md transition-all">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
              <CalendarCheck2 className="w-3.5 h-3.5 mr-1" />
              Rekap Presensi Bulanan
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Siklus: {MONTH_NAMES[currentMonth]} {currentYear}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Kalender Kehadiran & Rekap
          </h2>
        </div>

        {/* Action Buttons & Month Navigation */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-4 py-2 rounded-full text-xs font-bold shadow-2xs transition-colors cursor-pointer"
            title="Cetak PDF"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Cetak PDF</span>
          </button>

          <button
            type="button"
            onClick={handleToday}
            className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 rounded-full text-xs font-bold transition-colors cursor-pointer shadow-2xs"
          >
            Hari Ini
          </button>

          <div className="flex items-center bg-white border border-slate-200 rounded-full shadow-2xs overflow-hidden p-0.5">
            <button
              type="button"
              onClick={handlePrevMonth}
              className="p-1.5 hover:bg-slate-100 text-slate-600 rounded-full transition-colors cursor-pointer"
              title="Bulan sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 py-1 font-bold text-xs text-slate-900 whitespace-nowrap bg-white">
              {MONTH_NAMES[currentMonth]} {currentYear}
            </span>
            <button
              type="button"
              onClick={handleNextMonth}
              className="p-1.5 hover:bg-slate-100 text-slate-600 rounded-full transition-colors cursor-pointer"
              title="Bulan berikutnya"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Monthly Statistics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        <div className="border border-emerald-100/80 rounded-3xl p-5 bg-gradient-to-br from-white to-emerald-50/30 shadow-xs hover:shadow-md transition-all">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
            Hadir %
          </span>
          <p className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-2">
            {monthStats.rate}%
          </p>
        </div>
        <div className="border border-indigo-100/80 rounded-3xl p-5 bg-gradient-to-br from-white to-indigo-50/30 shadow-xs hover:shadow-md transition-all">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/80 shadow-2xs">
            Hadir
          </span>
          <p className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-2">
            {monthStats.hadir} <span className="text-xs font-semibold text-slate-500">hari</span>
          </p>
        </div>
        <div className="border border-violet-100/80 rounded-3xl p-5 bg-gradient-to-br from-white to-violet-50/30 shadow-xs hover:shadow-md transition-all">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold bg-violet-50 text-violet-700 border border-violet-200/80 shadow-2xs">
            Izin
          </span>
          <p className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-2">
            {monthStats.izin} <span className="text-xs font-semibold text-slate-500">hari</span>
          </p>
        </div>
        <div className="border border-amber-100/80 rounded-3xl p-5 bg-gradient-to-br from-white to-amber-50/30 shadow-xs hover:shadow-md transition-all">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200/80 shadow-2xs">
            Sakit
          </span>
          <p className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-2">
            {monthStats.sakit} <span className="text-xs font-semibold text-slate-500">hari</span>
          </p>
        </div>
        <div className="border border-rose-100/80 rounded-3xl p-5 bg-gradient-to-br from-white to-rose-50/30 shadow-xs hover:shadow-md transition-all col-span-2 sm:col-span-1">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200/80 shadow-2xs">
            Alfa
          </span>
          <p className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-2">
            {monthStats.alfa} <span className="text-xs font-semibold text-slate-500">hari</span>
          </p>
        </div>
      </div>

      {/* Main Interactive Calendar Grid */}
      <div className="bg-white/95 border border-indigo-100/90 rounded-3xl p-5 md:p-7 shadow-xs hover:shadow-md transition-all">
        {/* Days Header */}
        <div className="grid grid-cols-7 gap-1 md:gap-2 mb-2 text-center">
          {DAY_NAMES.map((dayName, idx) => (
            <div
              key={dayName}
              className={`py-2 text-xs font-medium ${
                idx === 6 ? "text-rose-600" : "text-slate-500"
              }`}
            >
              {dayName}
            </div>
          ))}
        </div>

        {/* Date Cells Grid */}
        {loading ? (
          <div className="py-20 text-center text-xs text-slate-500 font-medium">
            Memuat kalender presensi...
          </div>
        ) : (
          <div className="grid grid-cols-7 gap-1.5 md:gap-2.5">
            {calendarCells.map((cell) => {
              if (cell.isBlank) {
                return (
                  <div
                    key={cell.key}
                    className="min-h-[75px] md:min-h-[100px] rounded-xl bg-slate-50/50 border border-transparent opacity-40 pointer-events-none"
                  />
                );
              }

              const isToday = cell.dateStr === todayStr;
              const isPayday = cell.isPayday;
              const hasLog = !!cell.log;
              const attendance = cell.log?.attendance;
              const actCount = cell.log?.activities?.length || 0;

              let cellStyle = "border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs";
              if (isToday) {
                cellStyle = "border-indigo-500 bg-indigo-50/20 shadow-xs ring-1 ring-indigo-500";
              }

              return (
                <div
                  key={cell.key}
                  onClick={() => {
                    setSelectedDateStr(cell.dateStr);
                    setIsLeaveModalMode(false);
                    setLeaveReason("");
                  }}
                  className={`min-h-[75px] md:min-h-[100px] p-2 md:p-2.5 rounded-xl border transition-all flex flex-col justify-between cursor-pointer group select-none relative ${cellStyle}`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-xs md:text-sm font-medium ${
                        isToday
                          ? "w-6 h-6 rounded-md bg-indigo-600 text-white flex items-center justify-center -ml-0.5 -mt-0.5 text-xs font-semibold shadow-2xs"
                          : cell.isSunday
                          ? "text-rose-600 font-semibold"
                          : isPayday
                          ? "text-indigo-600 font-semibold"
                          : "text-slate-800"
                      }`}
                    >
                      {cell.day}
                    </span>

                    <div className="flex items-center gap-1 shrink-0">
                      {isPayday && (
                        <span
                          title="Switch Periode & Hari Gajian"
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-amber-50 text-amber-700 border border-amber-200"
                        >
                          <Coins className="w-2.5 h-2.5" />
                          <span className="hidden md:inline">Gaji</span>
                        </span>
                      )}

                      {hasLog && actCount > 0 && (
                        <span className="hidden md:inline-flex text-[10px] px-1.5 py-0.2 rounded border border-slate-200 bg-slate-50 text-slate-600 font-medium">
                          {actCount} act
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Attendance status */}
                  <div className="mt-1">
                    {hasLog ? (
                      <div
                        className={`px-1.5 py-1 rounded text-[10px] font-medium text-center truncate border ${
                          attendance === "Hadir"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : attendance === "Izin"
                            ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                            : attendance === "Sakit"
                            ? "bg-amber-50 text-amber-700 border-amber-200"
                            : "bg-slate-900 text-white border-slate-900"
                        }`}
                      >
                        <span className="md:hidden">
                          {attendance === "Hadir" ? "HD" : attendance?.slice(0, 2)}
                        </span>
                        <span className="hidden md:inline">{attendance}</span>
                      </div>
                    ) : cell.isSunday ? (
                      <div className="text-[10px] text-slate-400 text-center py-1 font-medium">
                        Libur
                      </div>
                    ) : cell.isSystemAlfa ? (
                      <div className="px-1.5 py-1 rounded text-[10px] font-medium text-center truncate border bg-rose-50 text-rose-700 border-rose-200">
                        Alfa
                      </div>
                    ) : (
                      <div className="text-[10px] font-medium text-slate-400 text-center py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        + Catat
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Legend */}
        <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-medium text-slate-500 mr-1">Keterangan:</span>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
              Hadir
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200">
              Izin
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
              Sakit
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200">
              Alfa
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg">
            <Coins className="w-3.5 h-3.5 text-amber-600" />
            <span>Tgl 20: Cutoff Siklus & Hari Gajian</span>
          </div>
        </div>
      </div>

      {/* Date Detail Inspection Modal */}
      {selectedDateStr && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150"
          onClick={() => setSelectedDateStr(null)}
        >
          <div
            className="bg-white w-full max-w-lg rounded-2xl shadow-xl flex flex-col max-h-[85vh] overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-white">
              <div>
                <span className="text-[11px] font-medium text-indigo-600">
                  Detail Jurnal & Presensi
                </span>
                <h3 className="text-sm font-semibold text-slate-900 mt-0.5">
                  {formatIndonesianDate(selectedDateStr)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDateStr(null)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5 overflow-y-auto space-y-4 flex-1">
              {/* Payday Banner */}
              {selectedDateStr?.endsWith("-20") && (
                <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-3.5 flex items-start gap-3 text-amber-900">
                  <div className="p-2 bg-amber-100 text-amber-700 rounded-lg shrink-0 mt-0.5">
                    <Coins className="w-4 h-4" />
                  </div>
                  <div className="text-xs space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">Switch Periode & Hari Gajian</span>
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-amber-200/60 text-amber-800 border border-amber-300">
                        Payroll Cutoff
                      </span>
                    </div>
                    <p className="text-xs text-amber-800 leading-relaxed font-normal">
                      Tanggal 20 menandai penutupan siklus evaluasi absensi bulanan dan pencairan uang saku / gaji.
                    </p>
                  </div>
                </div>
              )}

              {/* Mode Form Pengajuan Izin / Sakit */}
              {isLeaveModalMode ? (
                <form onSubmit={handleSubmitLeave} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Tipe Ketidakhadiran
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setLeaveType("Izin")}
                        className={`py-2 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                          leaveType === "Izin"
                            ? "bg-slate-900 text-white border-slate-900"
                            : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        Izin Resmi
                      </button>
                      <button
                        type="button"
                        onClick={() => setLeaveType("Sakit")}
                        className={`py-2 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                          leaveType === "Sakit"
                            ? "bg-slate-900 text-white border-slate-900"
                            : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        Kondisi Sakit
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-medium text-slate-700">
                        Alasan / Keterangan
                      </label>
                      <button
                        type="button"
                        onClick={handleGenerateExcuse}
                        disabled={isGeneratingExcuse}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition-colors cursor-pointer"
                      >
                        {isGeneratingExcuse ? (
                          <>
                            <Loader2 className="w-3 h-3 animate-spin" />
                            <span>Memproses...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3 h-3" />
                            <span>Saran Alasan AI</span>
                          </>
                        )}
                      </button>
                    </div>

                    <textarea
                      rows={3}
                      value={leaveReason}
                      onChange={(e) => setLeaveReason(e.target.value)}
                      placeholder={`Jelaskan alasan ${leaveType.toLowerCase()} secara formal...`}
                      className="w-full bg-white border border-slate-200 rounded-lg p-3 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none leading-relaxed"
                      required
                    />
                  </div>

                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setIsLeaveModalMode(false)}
                      className="flex-1 py-2 rounded-lg bg-white hover:bg-slate-50 text-slate-700 font-medium text-xs border border-slate-200 cursor-pointer transition-colors"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmittingLeave}
                      className="flex-1 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs shadow-xs cursor-pointer disabled:opacity-60 flex items-center justify-center gap-1.5 transition-colors"
                    >
                      {isSubmittingLeave ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Menyimpan...</span>
                        </>
                      ) : (
                        <span>Simpan {leaveType}</span>
                      )}
                    </button>
                  </div>
                </form>
              ) : selectedLog ? (
                <>
                  {/* Status Presensi */}
                  <div className="flex items-center justify-between bg-slate-50 border border-slate-200 p-3.5 rounded-xl">
                    <span className="text-xs font-medium text-slate-700">Status Kehadiran</span>
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded text-xs font-medium border ${
                          selectedLog.attendance === "Hadir"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : selectedLog.attendance === "Izin"
                            ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                            : selectedLog.attendance === "Sakit"
                            ? "bg-amber-50 text-amber-700 border-amber-200"
                            : "bg-slate-900 text-white border-slate-900"
                        }`}
                      >
                        {selectedLog.attendance}
                      </span>
                      {(selectedLog.attendance === "Izin" || selectedLog.attendance === "Sakit") && (
                        <button
                          type="button"
                          onClick={() => {
                            setLeaveType(selectedLog.attendance);
                            setLeaveReason(selectedLog.obstacle || "");
                            setIsLeaveModalMode(true);
                          }}
                          className="px-2 py-0.5 rounded text-[11px] font-medium bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 cursor-pointer transition-colors"
                        >
                          Ubah
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Rincian Kegiatan (Hadir) atau Alasan (Izin/Sakit) */}
                  {selectedLog.attendance === "Hadir" ? (
                    <>
                      <div>
                        <h4 className="text-xs font-semibold text-slate-900 mb-2 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-500" />
                          Rincian Kegiatan ({selectedLog.activities ? selectedLog.activities.length : 0})
                        </h4>
                        {!selectedLog.activities || selectedLog.activities.length === 0 ? (
                          <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-lg border border-dashed border-slate-200 text-center">
                            Tidak ada rincian kegiatan spesifik tercatat hari ini
                          </p>
                        ) : (
                          <div className="space-y-2">
                            {selectedLog.activities.map((act) => (
                              <div
                                key={act.id}
                                className="p-3 bg-white border border-slate-200 rounded-lg text-xs space-y-1 shadow-2xs"
                              >
                                <div className="flex items-center gap-2">
                                  {act.time_range && (
                                    <span className="text-[10px] bg-slate-100 text-slate-700 border border-slate-200 px-1.5 py-0.5 rounded font-medium">
                                      {act.time_range}
                                    </span>
                                  )}
                                  <span className="font-medium text-slate-900">{act.title}</span>
                                </div>
                                {act.description && (
                                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                                    {act.description}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Refleksi Pembelajaran */}
                      <div className="bg-white border border-slate-200 p-3.5 rounded-lg shadow-2xs">
                        <h5 className="text-xs font-semibold text-slate-900 mb-1.5 flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-indigo-600" /> Refleksi Pembelajaran
                        </h5>
                        <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-wrap">
                          {selectedLog.learning || (
                            <span className="text-slate-400 italic">Belum ada catatan pembelajaran</span>
                          )}
                        </p>
                      </div>

                      {/* Kendala & Hambatan */}
                      <div className="bg-white border border-slate-200 p-3.5 rounded-lg shadow-2xs">
                        <h5 className="text-xs font-semibold text-slate-900 mb-1.5 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 text-amber-600" /> Kendala / Hambatan
                        </h5>
                        <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-wrap">
                          {selectedLog.obstacle || (
                            <span className="text-slate-400 italic">Tidak ada kendala tercatat</span>
                          )}
                        </p>
                      </div>
                    </>
                  ) : (
                    /* Tampilan untuk Izin / Sakit */
                    <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                        <AlertCircle className="w-4 h-4 text-indigo-600" />
                        <span>Keterangan Alasan {selectedLog.attendance}:</span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
                        &ldquo;{selectedLog.obstacle || "Tidak ada rincian alasan tertulis"}&rdquo;
                      </p>
                      <p className="text-[11px] text-slate-500 pt-1">
                        *Dicatat via pengajuan status presensi.
                      </p>
                    </div>
                  )}
                </>
              ) : (
                /* Empty / Alfa State */
                <div className="text-center py-8 space-y-3 bg-slate-50 border border-dashed border-slate-200 rounded-xl p-5">
                  <div className="w-10 h-10 bg-white border border-slate-200 rounded-lg flex items-center justify-center mx-auto text-slate-500 shadow-2xs">
                    <CalendarIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm">
                      {selectedDateStr < todayStr ? "Vonis Sistem: Alfa" : "Belum Ada Catatan"}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                      {selectedDateStr < todayStr
                        ? `Tidak ada catatan log maupun izin pada ${formatIndonesianDate(selectedDateStr)}. Sistem menandai sebagai Alfa.`
                        : `Pilih aksi presensi untuk ${formatIndonesianDate(selectedDateStr)}.`}
                    </p>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenInEditor(selectedDateStr)}
                      className="bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-2 w-full sm:w-auto justify-center shadow-xs transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Isi Jurnal (Hadir)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsLeaveModalMode(true);
                        setLeaveType("Izin");
                        setLeaveReason("");
                      }}
                      className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-3.5 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-2 w-full sm:w-auto justify-center cursor-pointer shadow-xs transition-colors"
                    >
                      <AlertCircle className="w-3.5 h-3.5 text-slate-500" />
                      <span>Ajukan Izin / Sakit</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer CTA */}
            {selectedLog && !isLeaveModalMode && (
              <div className="p-3.5 border-t border-slate-200 bg-white flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => handleOpenInEditor(selectedDateStr)}
                  className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Buka di Jurnal Harian</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
