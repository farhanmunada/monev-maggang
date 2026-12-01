"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";
import { formatYMD, formatIndonesianDate, parseLocalYMD, getCurrentTimeStr } from "@/lib/date";
import { useDailyActivities } from "@/hooks/useDailyActivities";

function shiftYMD(dateStr, days) {
  const date = parseLocalYMD(dateStr);
  date.setDate(date.getDate() + days);
  return formatYMD(date);
}

/**
 * Custom hook encapsulating daily log state, date navigation, and Supabase persistence.
 */
export function useDailyLog() {
  const searchParams = useSearchParams();
  const paramDate = searchParams?.get("date");
  const paramView = searchParams?.get("view");
  const paramAction = searchParams?.get("action");

  const [selectedDate, setSelectedDate] = useState(paramDate || formatYMD());
  const [activeView, setActiveView] = useState(paramView === "calendar" ? "calendar" : "editor");
  const [isReportModalOpen, setIsReportModalOpen] = useState(paramAction === "report");

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isGeneratingLearning, setIsGeneratingLearning] = useState(false);
  const [logId, setLogId] = useState(null);
  const [lastSavedAt, setLastSavedAt] = useState(null);

  const [logData, setLogData] = useState({
    attendance: "Hadir",
    learning: "",
    obstacle: "",
  });
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    if (paramDate) setSelectedDate(paramDate);
    if (paramView === "calendar") setActiveView("calendar");
    else if (paramView === "editor" || paramDate) setActiveView("editor");
    if (paramAction === "report") setIsReportModalOpen(true);
  }, [paramDate, paramView, paramAction]);

  const ensureDailyLogExists = useCallback(async () => {
    if (logId) return logId;

    const { data, error } = await supabase
      .from("daily_logs")
      .upsert(
        [
          {
            date: selectedDate,
            attendance: logData.attendance || "Hadir",
            learning: logData.learning || "",
            obstacle: logData.obstacle || "",
          },
        ],
        { onConflict: "date" }
      )
      .select()
      .single();

    if (error) throw error;
    setLogId(data.id);
    return data.id;
  }, [logId, selectedDate, logData]);

  const activityState = useDailyActivities({ ensureDailyLogExists, setActivities });
  const { resetActivityForms, isAddingActivity, newActivity, setNewActivity, setIsAddingActivity } = activityState;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const { data: log, error: logError } = await supabase
          .from("daily_logs")
          .select("*")
          .eq("date", selectedDate)
          .maybeSingle();

        if (logError) throw logError;

        if (log) {
          setLogId(log.id);
          setLogData({
            attendance: log.attendance || "Hadir",
            learning: log.learning || "",
            obstacle: log.obstacle || "",
          });

          const { data: acts, error: actError } = await supabase
            .from("activities")
            .select("*")
            .eq("daily_log_id", log.id)
            .order("created_at", { ascending: true });

          if (actError) throw actError;
          setActivities(acts || []);
        } else {
          setLogId(null);
          setLogData({ attendance: "Hadir", learning: "", obstacle: "" });
          setActivities([]);
        }

        resetActivityForms();
      } catch (err) {
        console.error("Error fetching data:", err);
        toast.error("Gagal memuat catatan jurnal");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate]);

  const handleGenerateLearning = async () => {
    if (activities.length === 0) {
      return toast.error("Tambahkan minimal satu kegiatan terlebih dahulu");
    }

    try {
      setIsGeneratingLearning(true);
      const res = await fetch("/api/generate-learning", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ activities }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal merangkum pembelajaran");

      const generatedLearning = data.learning;
      setLogData((prev) => ({ ...prev, learning: generatedLearning }));

      const currentLogId = await ensureDailyLogExists();
      const { error: updateErr } = await supabase
        .from("daily_logs")
        .update({ learning: generatedLearning })
        .eq("id", currentLogId);

      if (updateErr) throw updateErr;
      toast.success("Pembelajaran berhasil dirangkum");
    } catch (err) {
      console.error("Gagal generate pembelajaran:", err);
      toast.error("Gagal merangkum pembelajaran: " + err.message);
    } finally {
      setIsGeneratingLearning(false);
    }
  };

  const handleSwitchToHadir = async () => {
    try {
      setIsSaving(true);
      const { data: savedLog, error: logErr } = await supabase
        .from("daily_logs")
        .upsert(
          [{ date: selectedDate, attendance: "Hadir", learning: logData.learning, obstacle: "" }],
          { onConflict: "date" }
        )
        .select()
        .single();

      if (logErr) throw logErr;
      setLogId(savedLog.id);
      setLogData((prev) => ({ ...prev, attendance: "Hadir", obstacle: "" }));
      toast.success("Status presensi diubah menjadi Hadir");
    } catch (err) {
      console.error("Gagal mengubah status:", err);
      toast.error("Gagal mengubah status: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveAll = async () => {
    try {
      setIsSaving(true);
      const resolvedAttendance =
        logData.attendance === "Izin" || logData.attendance === "Sakit"
          ? logData.attendance
          : "Hadir";

      const { data: savedLog, error: logErr } = await supabase
        .from("daily_logs")
        .upsert(
          [
            {
              date: selectedDate,
              attendance: resolvedAttendance,
              learning: logData.learning,
              obstacle: logData.obstacle,
            },
          ],
          { onConflict: "date" }
        )
        .select()
        .single();

      if (logErr) throw logErr;

      const currentLogId = savedLog.id;
      setLogId(currentLogId);

      if (isAddingActivity && newActivity.title.trim()) {
        const { error: extraErr } = await supabase.from("activities").insert([
          {
            daily_log_id: currentLogId,
            time_range: newActivity.time_range || getCurrentTimeStr(),
            title: newActivity.title.trim(),
            description: newActivity.description,
          },
        ]);
        if (extraErr) throw extraErr;
        setNewActivity({ time_range: "", title: "", description: "" });
        setIsAddingActivity(false);
      }

      const { data: acts, error: fetchActsErr } = await supabase
        .from("activities")
        .select("*")
        .eq("daily_log_id", currentLogId)
        .order("created_at", { ascending: true });

      if (fetchActsErr) throw fetchActsErr;
      if (acts) setActivities(acts);

      const now = new Date();
      setLastSavedAt(now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }));
      toast.success("Jurnal tersimpan");
    } catch (err) {
      console.error("Error saving data:", err);
      toast.error("Gagal menyimpan data: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  return {
    selectedDate,
    setSelectedDate,
    activeView,
    setActiveView,
    isReportModalOpen,
    setIsReportModalOpen,
    isLoading,
    isSaving,
    isGeneratingLearning,
    logId,
    lastSavedAt,
    logData,
    setLogData,
    activities,
    ...activityState,
    isSunday: parseLocalYMD(selectedDate).getDay() === 0,
    isToday: selectedDate === formatYMD(),
    formattedDate: formatIndonesianDate(selectedDate),
    handlePrevDay: () => setSelectedDate((prev) => shiftYMD(prev, -1)),
    handleNextDay: () => setSelectedDate((prev) => shiftYMD(prev, 1)),
    handleToday: () => setSelectedDate(formatYMD()),
    handleLogChange: (e) => {
      const { name, value } = e.target;
      setLogData((prev) => ({ ...prev, [name]: value }));
    },
    handleGenerateLearning,
    handleSwitchToHadir,
    handleSaveAll,
  };
}
