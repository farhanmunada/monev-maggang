"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Save, Check, Loader2, Sparkles, Wand2, X, AlertCircle, Plus } from "lucide-react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";
import { formatYMD, formatIndonesianDate } from "@/lib/date";

import LogHeader from "@/components/daily-log/LogHeader";
import SundayShieldBanner from "@/components/daily-log/SundayShieldBanner";
import ActivityList from "@/components/daily-log/ActivityList";
import ActivityForm from "@/components/daily-log/ActivityForm";
import ReflectionSection from "@/components/daily-log/ReflectionSection";
import AttendanceCalendarView from "@/components/daily-log/AttendanceCalendarView";
import AIReportModal from "@/components/daily-log/AIReportModal";

function DailyLogContent() {
  const searchParams = useSearchParams();
  const initialDate = searchParams?.get("date") || formatYMD();
  const initialView = searchParams?.get("view") === "calendar" ? "calendar" : "editor";
  const initialReportAction = searchParams?.get("action") === "report";

  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [activeView, setActiveView] = useState(initialView);
  const [isReportModalOpen, setIsReportModalOpen] = useState(initialReportAction);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isSubmittingActivity, setIsSubmittingActivity] = useState(false);
  const [isGeneratingLearning, setIsGeneratingLearning] = useState(false);
  const [logId, setLogId] = useState(null);
  const [lastSavedAt, setLastSavedAt] = useState(null);

  const [logData, setLogData] = useState({
    attendance: "Hadir",
    learning: "",
    obstacle: "",
  });

  const [activities, setActivities] = useState([]);
  const [isAddingActivity, setIsAddingActivity] = useState(false);
  const [newActivity, setNewActivity] = useState({ time_range: "", title: "", description: "" });

  const [editingActivityId, setEditingActivityId] = useState(null);
  const [editActivityForm, setEditActivityForm] = useState({ time_range: "", title: "", description: "" });
  const [isUpdatingActivity, setIsUpdatingActivity] = useState(false);

  // Pabrik Log AI States
  const [isDraftModalOpen, setIsDraftModalOpen] = useState(false);
  const [isDraftingAI, setIsDraftingAI] = useState(false);
  const [isApplyingDraft, setIsApplyingDraft] = useState(false);
  const [draftRole, setDraftRole] = useState("IT Specialist / Hardware & Network Support");
  const [draftTopic, setDraftTopic] = useState("");
  const [draftPreview, setDraftPreview] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedRole = localStorage.getItem("monev_user_role");
      if (savedRole) setDraftRole(savedRole);
    }
  }, []);

  // Date utilities
  const shiftDate = (dateStr, days) => {
    const [y, m, d] = dateStr.split("-").map(Number);
    const date = new Date(y, m - 1, d);
    date.setDate(date.getDate() + days);
    return formatYMD(date);
  };

  const handlePrevDay = () => setSelectedDate((prev) => shiftDate(prev, -1));
  const handleNextDay = () => setSelectedDate((prev) => shiftDate(prev, 1));
  const handleToday = () => setSelectedDate(formatYMD());

  const [yearNum, monthNum, dayNum] = selectedDate.split("-").map(Number);
  const dateObj = new Date(yearNum, monthNum - 1, dayNum);
  const isSunday = dateObj.getDay() === 0;
  const isSaturday = dateObj.getDay() === 6;
  const isToday = selectedDate === formatYMD();
  const formattedDate = formatIndonesianDate(selectedDate);

  const getCurrentTimeStr = () => {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  };

  // Fetch log & activities for selectedDate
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
          setLogData({
            attendance: "Hadir",
            learning: "",
            obstacle: "",
          });
          setActivities([]);
        }

        setIsAddingActivity(false);
        setEditingActivityId(null);
      } catch (err) {
        console.error("Error fetching data:", err);
        toast.error("Gagal memuat catatan jurnal.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [selectedDate]);

  const handleLogChange = (e) => {
    const { name, value } = e.target;
    setLogData((prev) => ({ ...prev, [name]: value }));
  };

  const ensureDailyLogExists = async () => {
    if (logId) return logId;

    const logPayload = {
      date: selectedDate,
      attendance: logData.attendance || "Hadir",
      learning: logData.learning || "",
      obstacle: logData.obstacle || "",
    };

    const { data, error } = await supabase
      .from("daily_logs")
      .upsert([logPayload], { onConflict: "date" })
      .select()
      .single();

    if (error) throw error;
    setLogId(data.id);
    return data.id;
  };

  const addActivity = async (e) => {
    e.preventDefault();
    if (!newActivity.title.trim()) return toast.error("Judul kegiatan tidak boleh kosong.");

    try {
      setIsSubmittingActivity(true);
      const currentLogId = await ensureDailyLogExists();

      const activityPayload = {
        daily_log_id: currentLogId,
        time_range: newActivity.time_range || getCurrentTimeStr(),
        title: newActivity.title.trim(),
        description: newActivity.description,
      };

      const { data: insertedAct, error } = await supabase
        .from("activities")
        .insert([activityPayload])
        .select()
        .single();

      if (error) throw error;

      setActivities((prev) => [...prev, insertedAct]);
      setNewActivity({ time_range: getCurrentTimeStr(), title: "", description: "" });
      setIsAddingActivity(false);
      toast.success("Kegiatan berhasil dicatat.");
    } catch (err) {
      console.error("Gagal menambahkan kegiatan:", err);
      toast.error("Gagal menambahkan kegiatan: " + err.message);
    } finally {
      setIsSubmittingActivity(false);
    }
  };

  const handleStartEdit = (act) => {
    setEditingActivityId(act.id);
    setEditActivityForm({
      time_range: act.time_range || "",
      title: act.title || "",
      description: act.description || "",
    });
    setIsAddingActivity(false);
  };

  const handleCancelEdit = () => {
    setEditingActivityId(null);
    setEditActivityForm({ time_range: "", title: "", description: "" });
  };

  const handleUpdateActivity = async (e) => {
    if (e) e.preventDefault();
    if (!editActivityForm.title.trim()) return toast.error("Judul kegiatan wajib diisi.");

    try {
      setIsUpdatingActivity(true);
      const updatePayload = {
        time_range: editActivityForm.time_range,
        title: editActivityForm.title.trim(),
        description: editActivityForm.description,
      };

      const { data, error } = await supabase
        .from("activities")
        .update(updatePayload)
        .eq("id", editingActivityId)
        .select()
        .single();

      if (error) throw error;

      setActivities((prev) =>
        prev.map((a) => (a.id === editingActivityId ? data || { ...a, ...updatePayload } : a))
      );
      setEditingActivityId(null);
      setEditActivityForm({ time_range: "", title: "", description: "" });
      toast.success("Kegiatan berhasil diperbarui.");
    } catch (err) {
      console.error("Gagal memperbarui kegiatan:", err);
      toast.error("Gagal memperbarui kegiatan: " + err.message);
    } finally {
      setIsUpdatingActivity(false);
    }
  };

  const removeActivity = (actId) => {
    toast(
      (t) => (
        <div className="flex flex-col gap-2.5">
          <span className="font-semibold text-xs text-slate-900">Hapus kegiatan ini dari catatan?</span>
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={() => toast.dismiss(t.id)}
              className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs hover:bg-slate-200 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={async () => {
                toast.dismiss(t.id);
                try {
                  const { error } = await supabase.from("activities").delete().eq("id", actId);
                  if (error) throw error;
                  setActivities((prev) => prev.filter((a) => a.id !== actId));
                  toast.success("Kegiatan dihapus.");
                } catch (err) {
                  console.error("Gagal menghapus:", err);
                  toast.error("Gagal menghapus kegiatan: " + err.message);
                }
              }}
              className="px-2.5 py-1 bg-rose-600 text-white rounded-lg text-xs font-semibold hover:bg-rose-700 cursor-pointer"
            >
              Hapus
            </button>
          </div>
        </div>
      ),
      { duration: Infinity }
    );
  };

  const handleSelectTemplate = (tpl) => {
    setNewActivity({
      time_range: getCurrentTimeStr(),
      title: tpl,
      description: "",
    });
    setIsAddingActivity(true);
    setEditingActivityId(null);
  };

  const handleGenerateLearning = async () => {
    if (activities.length === 0) {
      return toast.error("Tambahkan minimal satu kegiatan dulu sebelum minta AI merangkum.");
    }

    try {
      setIsGeneratingLearning(true);
      const res = await fetch("/api/generate-learning", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ activities }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal generate pembelajaran");

      const generatedLearning = data.learning;
      setLogData((prev) => ({ ...prev, learning: generatedLearning }));

      const currentLogId = await ensureDailyLogExists();
      const { error: updateErr } = await supabase
        .from("daily_logs")
        .update({ learning: generatedLearning })
        .eq("id", currentLogId);

      if (updateErr) throw updateErr;
      toast.success("Refleksi pembelajaran berhasil dirangkum AI.");
    } catch (err) {
      console.error("Gagal generate pembelajaran:", err);
      toast.error("Gagal generate pembelajaran: " + err.message);
    } finally {
      setIsGeneratingLearning(false);
    }
  };

  const handleSwitchToHadir = async () => {
    try {
      setIsSaving(true);
      const logPayload = {
        date: selectedDate,
        attendance: "Hadir",
        learning: logData.learning,
        obstacle: "",
      };

      const { data: savedLog, error: logErr } = await supabase
        .from("daily_logs")
        .upsert([logPayload], { onConflict: "date" })
        .select()
        .single();

      if (logErr) throw logErr;

      setLogId(savedLog.id);
      setLogData((prev) => ({ ...prev, attendance: "Hadir", obstacle: "" }));
      toast.success("Status presensi diubah menjadi Hadir. Silakan isi kegiatan harian.");
    } catch (err) {
      console.error("Gagal mengubah status:", err);
      toast.error("Gagal mengubah status: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleGenerateDraft = async (e) => {
    if (e) e.preventDefault();
    try {
      setIsDraftingAI(true);
      const res = await fetch("/api/generate-daily-draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: draftRole, topic: draftTopic, date: selectedDate }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal generate draft AI");

      if (typeof window !== "undefined") {
        localStorage.setItem("monev_user_role", draftRole);
      }

      const acts = data.activities || [];
      setDraftPreview({
        activities: acts,
        learning: data.learning || "",
        obstacle: data.obstacle || "",
        selectedIndices: acts.map((_, i) => i),
        applyLearning: !logData.learning.trim(),
        applyObstacle: !logData.obstacle.trim(),
      });
      toast.success("Draft AI selesai dibuat! Silakan tinjau sebelum ditambahkan.");
    } catch (err) {
      console.error("Gagal generate draft:", err);
      toast.error("Gagal generate draft: " + err.message);
    } finally {
      setIsDraftingAI(false);
    }
  };

  const handleApplyDraft = async () => {
    if (!draftPreview) return;
    try {
      setIsApplyingDraft(true);
      const currentLogId = await ensureDailyLogExists();

      // Filter aktivitas yang dicentang user
      const chosenActs = draftPreview.activities.filter((_, idx) =>
        draftPreview.selectedIndices.includes(idx)
      );

      // Simpan aktivitas baru (APPEND KE DAFTAR TANPA HAPUS AKTIVITAS SEBELUMNYA)
      let newlyInserted = [];
      if (chosenActs.length > 0) {
        const payload = chosenActs.map((act) => ({
          daily_log_id: currentLogId,
          time_range: act.time_range,
          title: act.title,
          description: act.description,
        }));

        const { data: inserted, error: actErr } = await supabase
          .from("activities")
          .insert(payload)
          .select();

        if (actErr) throw actErr;
        newlyInserted = inserted || [];
        setActivities((prev) => [...prev, ...newlyInserted]);
      }

      // Update refleksi dan kendala hanya jika dicentang oleh user
      const updates = {};
      if (draftPreview.applyLearning && draftPreview.learning) {
        updates.learning = draftPreview.learning;
      }
      if (draftPreview.applyObstacle && draftPreview.obstacle) {
        updates.obstacle = draftPreview.obstacle;
      }

      if (Object.keys(updates).length > 0) {
        const { error: updateErr } = await supabase
          .from("daily_logs")
          .update(updates)
          .eq("id", currentLogId);

        if (updateErr) throw updateErr;

        setLogData((prev) => ({
          ...prev,
          ...updates,
        }));
      }

      setIsDraftModalOpen(false);
      setDraftPreview(null);
      setLastSavedAt(getCurrentTimeStr());
      toast.success(`${newlyInserted.length} Kegiatan draft berhasil ditambahkan ke jurnal!`);
    } catch (err) {
      console.error("Gagal menerapkan draft:", err);
      toast.error("Gagal menerapkan draft: " + err.message);
    } finally {
      setIsApplyingDraft(false);
    }
  };

  const handleSaveAll = async () => {
    try {
      setIsSaving(true);
      // Zero-click attendance: auto "Hadir" unless explicitly marked as Izin/Sakit
      const resolvedAttendance =
        logData.attendance === "Izin" || logData.attendance === "Sakit"
          ? logData.attendance
          : "Hadir";

      const logPayload = {
        date: selectedDate,
        attendance: resolvedAttendance,
        learning: logData.learning,
        obstacle: logData.obstacle,
      };

      const { data: savedLog, error: logErr } = await supabase
        .from("daily_logs")
        .upsert([logPayload], { onConflict: "date" })
        .select()
        .single();

      if (logErr) throw logErr;

      const currentLogId = savedLog.id;
      setLogId(currentLogId);

      if (isAddingActivity && newActivity.title.trim()) {
        const extraAct = {
          daily_log_id: currentLogId,
          time_range: newActivity.time_range || getCurrentTimeStr(),
          title: newActivity.title.trim(),
          description: newActivity.description,
        };
        const { error: extraErr } = await supabase.from("activities").insert([extraAct]);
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
      toast.success("Jurnal tersimpan ke database.");
    } catch (err) {
      console.error("Error saving data:", err);
      toast.error("Gagal menyimpan data: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-xs text-slate-400 gap-2">
        <Loader2 className="w-6 h-6 animate-spin text-slate-400" />
        <span>Memuat jurnal {formattedDate}...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-7 pb-28 md:pb-16">
      {/* Header & Date Navigation */}
      <LogHeader
        selectedDate={selectedDate}
        formattedDate={formattedDate}
        attendance={logData.attendance}
        onAttendanceChange={(status) => setLogData((prev) => ({ ...prev, attendance: status }))}
        isSunday={isSunday}
        isToday={isToday}
        hasExistingLog={!!logId}
        onPrevDay={handlePrevDay}
        onNextDay={handleNextDay}
        onToday={handleToday}
        onDateChange={(newDate) => {
          setSelectedDate(newDate);
          setActiveView("editor");
        }}
        activeView={activeView}
        onViewChange={setActiveView}
        onOpenReportModal={() => setIsReportModalOpen(true)}
      />

      {activeView === "calendar" ? (
        <AttendanceCalendarView
          onSwitchToEditor={(dateStr) => {
            setSelectedDate(dateStr);
            setActiveView("editor");
          }}
        />
      ) : (
        <>
          {isSunday && <SundayShieldBanner />}

      {/* Notice jika berstatus Izin / Sakit */}
      {(logData.attendance === "Izin" || logData.attendance === "Sakit") && (
        <div className="bg-white p-4 md:p-5 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-start gap-3">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
              logData.attendance === "Izin" ? "bg-indigo-50 border-indigo-200 text-indigo-600" : "bg-blue-50 border-blue-200 text-blue-600"
            }`}>
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${
                  logData.attendance === "Izin" ? "bg-indigo-50 text-indigo-700 border-indigo-200" : "bg-blue-50 text-blue-700 border-blue-200"
                }`}>
                  Status: {logData.attendance}
                </span>
                <span className="text-xs text-slate-500 font-medium">Tercatat di Presensi</span>
              </div>
              <p className="text-xs font-medium text-slate-900 leading-relaxed">
                Alasan: &ldquo;{logData.obstacle || "Tidak ada rincian alasan tertulis"}&rdquo;
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                *Pengisian rincian aktivitas kantor tidak diwajibkan saat berstatus izin/sakit.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSwitchToHadir}
            disabled={isSaving}
            className="bg-slate-900 hover:bg-slate-800 text-white text-xs px-4 py-2 rounded-lg font-medium shrink-0 cursor-pointer transition-colors"
          >
            Ubah ke Hadir & Isi Log
          </button>
        </div>
      )}

      {/* Top AI Draft Generator Banner */}
      {logData.attendance === "Hadir" && (
        <div className="bg-white/95 p-5 md:p-6 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-indigo-100/90 shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-100 to-violet-100 text-indigo-700 border border-indigo-200/80 flex items-center justify-center shrink-0 shadow-2xs">
              <Sparkles className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900">Pabrik Log Harian AI</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                  Otomatis
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Generate draft aktivitas kerja ({isSaturday ? "Sabtu: 07:00 - 12:00" : "Senin-Jumat: 07:00 - 14:00"}), refleksi, dan kendala otomatis dalam 1 klik
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsDraftModalOpen(true)}
            className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs px-5 py-2.5 rounded-full font-bold flex items-center justify-center gap-2 shadow-sm shadow-indigo-500/20 hover:shadow-indigo-500/30 cursor-pointer transition-all active:scale-95 shrink-0"
          >
            <Wand2 className="w-4 h-4" />
            <span>Generate Draft Seharian</span>
          </button>
        </div>
      )}

      {/* Activities Timeline & Form */}
      <section className="bg-white/95 border border-indigo-100/90 rounded-3xl p-6 sm:p-7 md:p-8 shadow-xs hover:shadow-md transition-all">
        <ActivityList
          activities={activities}
          editingActivityId={editingActivityId}
          editActivityForm={editActivityForm}
          isUpdatingActivity={isUpdatingActivity}
          onStartEdit={handleStartEdit}
          onCancelEdit={handleCancelEdit}
          onUpdateActivity={handleUpdateActivity}
          onEditFormChange={(key, val) => setEditActivityForm((prev) => ({ ...prev, [key]: val }))}
          onRemoveActivity={removeActivity}
          onSelectTemplate={handleSelectTemplate}
          onToggleAdd={() => {
            const nextState = !isAddingActivity;
            setIsAddingActivity(nextState);
            setEditingActivityId(null);
            if (nextState) {
              setNewActivity({
                time_range: getCurrentTimeStr(),
                title: "",
                description: "",
              });
            }
          }}
          isAddingActivity={isAddingActivity}
        />

        <ActivityForm
          isOpen={isAddingActivity}
          newActivity={newActivity}
          isSubmittingActivity={isSubmittingActivity}
          onChange={(key, val) => setNewActivity((prev) => ({ ...prev, [key]: val }))}
          onSubmit={addActivity}
          onCancel={() => setIsAddingActivity(false)}
        />
      </section>

      {/* Reflections & Obstacles with Bottom Spacing Buffer */}
      <div className="pb-8">
        <ReflectionSection
          learning={logData.learning}
          obstacle={logData.obstacle}
          onChange={handleLogChange}
          onGenerateLearning={handleGenerateLearning}
          isGeneratingLearning={isGeneratingLearning}
        />
      </div>

      {/* Floating / Sticky Save Bar */}
      <div className="sticky bottom-20 md:bottom-6 z-30 mt-8 mb-4 flex items-center justify-between bg-white/95 backdrop-blur-xl border border-indigo-100/90 p-4 sm:p-5 rounded-3xl shadow-lg shadow-indigo-500/5">
        <div className="text-xs text-slate-600 font-medium hidden sm:flex items-center gap-2">
          {lastSavedAt ? (
            <span className="flex items-center gap-2 text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200/80 font-bold shadow-2xs">
              <Check className="w-4 h-4 text-emerald-600" /> Tersimpan hari ini pukul {lastSavedAt} WIB
            </span>
          ) : (
            <span className="text-slate-500 text-xs font-semibold">Status: Siap simpan ke database</span>
          )}
        </div>

        <button
          type="button"
          onClick={handleSaveAll}
          disabled={isSaving}
          className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white w-full sm:w-auto px-7 py-3 rounded-full font-bold text-xs shadow-md shadow-indigo-500/25 flex items-center justify-center gap-2.5 disabled:opacity-60 cursor-pointer ml-auto transition-all active:scale-95"
        >
          {isSaving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Menyimpan ke Database...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Simpan Jurnal ({selectedDate})</span>
            </>
          )}
        </button>
      </div>
        </>
      )}

      {/* AI Report Modal */}
      <AIReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        defaultDate={selectedDate}
      />

      {/* Modal Pabrik Log AI */}
      {isDraftModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white w-full max-w-xl rounded-xl shadow-xl flex flex-col overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-150 max-h-[90vh]">
            {/* Header */}
            <div className="p-4 border-b border-slate-200 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {draftPreview ? "Review Draft" : "Draft AI"}
                </span>
                <h3 className="text-sm font-semibold text-slate-900">
                  {draftPreview ? "Tinjau Draft Sebelum Masuk Jurnal" : "Pabrik Draft Harian AI"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsDraftModalOpen(false);
                  setDraftPreview(null);
                }}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-md transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content: Form or Review */}
            {!draftPreview ? (
              <form onSubmit={handleGenerateDraft} className="p-5 space-y-4 overflow-y-auto">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Posisi / Role Pekerjaan:
                  </label>
                  <input
                    type="text"
                    value={draftRole}
                    onChange={(e) => setDraftRole(e.target.value)}
                    placeholder="Contoh: Frontend Developer, Network Support..."
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Fokus Spesifik Hari Ini (Opsional):
                  </label>
                  <input
                    type="text"
                    value={draftTopic}
                    onChange={(e) => setDraftTopic(e.target.value)}
                    placeholder="Kosongkan jika ingin AI merancang aktivitas umum kantor"
                    className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>

                <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg text-xs text-slate-600 leading-snug">
                  <p className="font-semibold text-slate-800 mb-1">
                    Jam Kerja: {isSaturday ? "Sabtu 07:00 - 12:00" : "Senin - Jumat 07:00 - 14:00"}
                  </p>
                  <p>
                    Draft dirancang {isSaturday ? "3 blok kegiatan (07:00 - 12:00)" : "4 blok kegiatan (07:00 - 14:00)"} dan dapat ditinjau terlebih dahulu sebelum ditambahkan ke daftar Anda.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isDraftingAI}
                  className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs shadow-xs transition-colors disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isDraftingAI ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>AI Sedang Merancang Draft...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Rancang Draft Kegiatan (Pratinjau)</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="p-5 space-y-4 overflow-y-auto">
                <div className="bg-indigo-50 text-indigo-800 border border-indigo-200 p-3 rounded-lg text-xs leading-relaxed">
                  Centang aktivitas yang ingin dimasukkan. Aktivitas terpilih akan ditambahkan ke jurnal tanpa menghapus kegiatan yang sudah ada.
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-800">
                      Pilih Kegiatan Draft ({draftPreview.selectedIndices.length}/{draftPreview.activities.length}):
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (draftPreview.selectedIndices.length === draftPreview.activities.length) {
                          setDraftPreview((prev) => ({ ...prev, selectedIndices: [] }));
                        } else {
                          setDraftPreview((prev) => ({
                            ...prev,
                            selectedIndices: prev.activities.map((_, i) => i),
                          }));
                        }
                      }}
                      className="text-xs font-medium text-indigo-600 hover:text-indigo-700 cursor-pointer"
                    >
                      {draftPreview.selectedIndices.length === draftPreview.activities.length
                        ? "Batal Semua"
                        : "Pilih Semua"}
                    </button>
                  </div>

                  <div className="space-y-2">
                    {draftPreview.activities.map((act, idx) => {
                      const isChecked = draftPreview.selectedIndices.includes(idx);
                      return (
                        <div
                          key={idx}
                          onClick={() => {
                            setDraftPreview((prev) => ({
                              ...prev,
                              selectedIndices: isChecked
                                ? prev.selectedIndices.filter((i) => i !== idx)
                                : [...prev.selectedIndices, idx],
                            }));
                          }}
                          className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                            isChecked
                              ? "bg-white border-slate-300 shadow-2xs"
                              : "bg-slate-50 opacity-60 border-dashed border-slate-200"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {}}
                              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                            />
                            <span className="text-[11px] bg-slate-100 text-slate-700 border border-slate-200 px-1.5 py-0.5 rounded font-medium">
                              {act.time_range}
                            </span>
                            <span className="font-medium text-xs text-slate-900">{act.title}</span>
                          </div>
                          <p className="text-xs text-slate-600 mt-1 pl-6 leading-relaxed">
                            {act.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Refleksi & Kendala Options */}
                <div className="space-y-2 pt-2 border-t border-slate-200">
                  <label className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-200 bg-white cursor-pointer shadow-2xs">
                    <input
                      type="checkbox"
                      checked={draftPreview.applyLearning}
                      onChange={(e) =>
                        setDraftPreview((prev) => ({ ...prev, applyLearning: e.target.checked }))
                      }
                      className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 mt-0.5 cursor-pointer"
                    />
                    <div className="text-xs">
                      <span className="font-semibold text-slate-900">
                        Terapkan Refleksi Pembelajaran AI
                      </span>
                      {logData.learning.trim() && (
                        <span className="block text-[11px] text-amber-700 font-medium mt-0.5">
                          *Refleksi Anda saat ini akan ditimpa jika opsi ini dicentang.
                        </span>
                      )}
                      <p className="text-xs text-slate-600 mt-1 italic">
                        &ldquo;{draftPreview.learning}&rdquo;
                      </p>
                    </div>
                  </label>

                  <label className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-200 bg-white cursor-pointer shadow-2xs">
                    <input
                      type="checkbox"
                      checked={draftPreview.applyObstacle}
                      onChange={(e) =>
                        setDraftPreview((prev) => ({ ...prev, applyObstacle: e.target.checked }))
                      }
                      className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 mt-0.5 cursor-pointer"
                    />
                    <div className="text-xs">
                      <span className="font-semibold text-slate-900">
                        Terapkan Keterangan Kendala AI
                      </span>
                      <p className="text-xs text-slate-600 mt-1 italic">
                        &ldquo;{draftPreview.obstacle}&rdquo;
                      </p>
                    </div>
                  </label>
                </div>

                {/* Bottom Actions */}
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setDraftPreview(null)}
                    className="flex-1 py-2 rounded-lg bg-white hover:bg-slate-50 text-slate-700 font-medium text-xs border border-slate-200 cursor-pointer transition-colors"
                  >
                    Rancang Ulang
                  </button>
                  <button
                    type="button"
                    onClick={handleApplyDraft}
                    disabled={isApplyingDraft || draftPreview.selectedIndices.length === 0}
                    className="flex-2 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs shadow-xs cursor-pointer disabled:opacity-60 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    {isApplyingDraft ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Menambahkan ke Jurnal...</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Tambahkan ({draftPreview.selectedIndices.length}) ke Jurnal</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function DailyLogPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[50vh] flex items-center justify-center text-xs text-slate-400">
          Memuat jurnal...
        </div>
      }
    >
      <DailyLogContent />
  </Suspense>
  );
}
