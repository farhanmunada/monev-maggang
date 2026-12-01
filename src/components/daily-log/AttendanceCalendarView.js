"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";
import { formatYMD, buildCalendarMonthGrid } from "@/lib/date";
import CalendarSummaryRow from "@/components/daily-log/CalendarSummaryRow";
import CalendarGrid from "@/components/daily-log/CalendarGrid";
import CalendarDayModal from "@/components/daily-log/CalendarDayModal";

export default function AttendanceCalendarView({ onSwitchToEditor }) {
  const [loading, setLoading] = useState(true);
  const [logs, setLogs] = useState([]);
  const [viewDate, setViewDate] = useState(() => new Date());
  const [selectedDateStr, setSelectedDateStr] = useState(null);

  const [isLeaveModalMode, setIsLeaveModalMode] = useState(false);
  const [leaveType, setLeaveType] = useState("Izin");
  const [leaveReason, setLeaveReason] = useState("");
  const [isSubmittingLeave, setIsSubmittingLeave] = useState(false);
  const [isGeneratingExcuse, setIsGeneratingExcuse] = useState(false);

  const currentYear = viewDate.getFullYear();
  const currentMonth = viewDate.getMonth();
  const todayStr = formatYMD();

  const fetchMonthLogs = useCallback(async () => {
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
      toast.error("Gagal memuat rekap presensi");
    } finally {
      setLoading(false);
    }
  }, [currentYear, currentMonth]);

  useEffect(() => {
    fetchMonthLogs();
  }, [fetchMonthLogs]);

  const logsByDate = useMemo(() => {
    const map = {};
    logs.forEach((log) => {
      map[log.date] = log;
    });
    return map;
  }, [logs]);

  const handleOpenInEditor = (dateStr) => {
    setSelectedDateStr(null);
    if (onSwitchToEditor) onSwitchToEditor(dateStr);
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
      if (!res.ok) throw new Error(data.error || "Gagal membuat alasan");
      setLeaveReason(data.excuse);
      toast.success("Saran alasan siap");
    } catch (err) {
      toast.error(err.message || "Gagal membuat alasan");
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

      toast.success(`Berhasil mencatat status ${leaveType}`);
      setIsLeaveModalMode(false);
      setSelectedDateStr(null);
      await fetchMonthLogs();
    } catch (err) {
      console.error("Error submitting leave:", err);
      toast.error("Gagal menyimpan izin atau sakit");
    } finally {
      setIsSubmittingLeave(false);
    }
  };

  const calendarCells = useMemo(() => {
    return buildCalendarMonthGrid(currentYear, currentMonth).map((cell) => {
      if (cell.isBlank) return cell;
      const dayDate = new Date(currentYear, currentMonth, cell.day);
      const isSunday = dayDate.getDay() === 0;
      const log = logsByDate[cell.dateStr];
      return {
        ...cell,
        isSunday,
        isPayday: cell.day === 20,
        log,
        isSystemAlfa: cell.dateStr < todayStr && !isSunday && !log,
      };
    });
  }, [currentYear, currentMonth, logsByDate, todayStr]);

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
      const isSun = new Date(currentYear, currentMonth, d).getDay() === 0;
      if (!isSun && dStr < todayStr && !logsByDate[dStr]) alfa++;
    }

    const total = hadir + izin + sakit + alfa;
    const rate = total > 0 ? Math.round((hadir / total) * 100) : 100;
    return { hadir, izin, sakit, alfa, total, rate };
  }, [currentYear, currentMonth, logs, logsByDate, todayStr]);

  const selectedLog = selectedDateStr ? logsByDate[selectedDateStr] : null;

  return (
    <div className="space-y-5">
      <CalendarSummaryRow
        currentYear={currentYear}
        currentMonth={currentMonth}
        monthStats={monthStats}
        onPrevMonth={() => setViewDate(new Date(currentYear, currentMonth - 1, 1))}
        onNextMonth={() => setViewDate(new Date(currentYear, currentMonth + 1, 1))}
        onToday={() => setViewDate(new Date())}
      />

      <CalendarGrid
        loading={loading}
        calendarCells={calendarCells}
        todayStr={todayStr}
        onSelectDate={(dateStr) => {
          setSelectedDateStr(dateStr);
          setIsLeaveModalMode(false);
          setLeaveReason("");
        }}
      />

      <CalendarDayModal
        selectedDateStr={selectedDateStr}
        todayStr={todayStr}
        selectedLog={selectedLog}
        isLeaveModalMode={isLeaveModalMode}
        leaveType={leaveType}
        leaveReason={leaveReason}
        isSubmittingLeave={isSubmittingLeave}
        isGeneratingExcuse={isGeneratingExcuse}
        onClose={() => setSelectedDateStr(null)}
        onOpenInEditor={handleOpenInEditor}
        onEnterLeaveMode={(type, reason) => {
          setLeaveType(type);
          setLeaveReason(reason);
          setIsLeaveModalMode(true);
        }}
        onExitLeaveMode={() => setIsLeaveModalMode(false)}
        onLeaveTypeChange={setLeaveType}
        onLeaveReasonChange={setLeaveReason}
        onGenerateExcuse={handleGenerateExcuse}
        onSubmitLeave={handleSubmitLeave}
      />
    </div>
  );
}
