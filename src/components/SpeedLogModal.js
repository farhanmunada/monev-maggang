"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  X,
  Zap,
  Clock,
  Loader2,
  Code2,
  Bug,
  Wrench,
  Monitor,
  Users2,
  CheckCircle2,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";
import { formatYMD } from "@/lib/date";

const PRESET_CHIPS = [
  { label: "Standup", prefix: "Daily Standup Meeting", icon: Clock },
  { label: "Dev", prefix: "Slicing & Feature Development", icon: Code2 },
  { label: "Bugfix", prefix: "Debugging & Problem Resolution", icon: Bug },
  { label: "Maint", prefix: "Maintenance & Perawatan Hardware", icon: Wrench },
  { label: "HW-Check", prefix: "Pengecekan & Diagnosis Hardware", icon: Monitor },
  { label: "Meeting", prefix: "Team Sync & Discussion", icon: Users2 },
  { label: "Testing", prefix: "Manual Testing & QA Review", icon: CheckCircle2 },
];

export default function SpeedLogModal() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [timeRange, setTimeRange] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Jangan tampilkan speed log di halaman daily-log (karena editor penuh sudah ada di sana)
  if (pathname === "/daily-log") {
    return null;
  }

  const getCurrentTimeSlot = () => {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const h = pad(now.getHours());
    const m = pad(now.getMinutes());
    return `${h}:${m}`;
  };

  const handleOpen = () => {
    setTimeRange(getCurrentTimeSlot());
    setTitle("");
    setDescription("");
    setIsOpen(true);
  };

  const handleApplyPreset = (preset) => {
    setTitle(preset.prefix);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return toast.error("Judul aktivitas wajib diisi.");

    setIsSubmitting(true);
    try {
      const todayStr = formatYMD();

      // 1. Get or create today's daily log
      let { data: log, error: fetchError } = await supabase
        .from("daily_logs")
        .select("id")
        .eq("date", todayStr)
        .maybeSingle();

      if (fetchError) throw fetchError;

      let logId = log?.id;

      if (!logId) {
        const { data: newLog, error: createError } = await supabase
          .from("daily_logs")
          .insert({
            date: todayStr,
            attendance: "Hadir",
            learning: "",
            obstacle: "",
          })
          .select("id")
          .single();

        if (createError) throw createError;
        logId = newLog.id;
      }

      // 2. Insert into activities
      const { error: actError } = await supabase.from("activities").insert({
        daily_log_id: logId,
        time_range: timeRange.trim() || getCurrentTimeSlot(),
        title: title.trim(),
        description: description.trim() || null,
      });

      if (actError) throw actError;

      toast.success("Aktivitas tercatat ke logbook hari ini.");
      setIsOpen(false);
    } catch (err) {
      console.error("Error speed logging:", err);
      toast.error("Gagal mencatat: " + (err.message || "Terjadi kesalahan"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Floating Speed Log Button */}
      <button
        type="button"
        onClick={handleOpen}
        className="fixed bottom-20 md:bottom-7 right-4 md:right-7 z-40 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white px-4 py-2.5 rounded-full shadow-lg shadow-indigo-500/25 border border-indigo-400/30 transition-all flex items-center gap-2 cursor-pointer select-none active:scale-95 hover:shadow-indigo-500/40"
        title="Catat Cepat Log Harian"
      >
        <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
        <span className="text-xs font-bold tracking-tight">
          Speed Log
        </span>
      </button>

      {/* Speed Log Dialog */}
      {isOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-indigo-100 animate-in fade-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-indigo-50/50 to-violet-50/50">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 animate-pulse" />
                <h3 className="text-sm font-bold text-slate-900">
                  Catat Cepat Aktivitas
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Preset Chips */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Preset Cepat
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_CHIPS.map((chip) => {
                    const ChipIcon = chip.icon;
                    return (
                      <button
                        key={chip.label}
                        type="button"
                        onClick={() => handleApplyPreset(chip)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100/80 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-200 text-slate-700 transition-all cursor-pointer shadow-2xs hover:scale-105 active:scale-95"
                      >
                        <ChipIcon className="w-3 h-3 text-slate-500" />
                        <span>{chip.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Range */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-indigo-500" /> Waktu Pengerjaan
                </label>
                <input
                  type="text"
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  placeholder="Misal: 08:00 - 09:30"
                  className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25"
                />
              </div>

              {/* Title Input */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Aktivitas yang Dikerjakan
                </label>
                <input
                  type="text"
                  required
                  autoFocus
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ketik apa yang baru saja dikerjakan..."
                  className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25"
                />
              </div>

              {/* Brief Description */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Catatan Tambahan (Opsional)
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detail singkat hasil atau tindak lanjut..."
                  className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold text-xs transition-all disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2 shadow-md shadow-indigo-500/25 active:scale-95"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Menyimpan...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
                    <span>Simpan ke Jurnal Hari Ini</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
