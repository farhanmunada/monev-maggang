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

  if (pathname === "/daily-log" || pathname === "/login") {
    return null;
  }

  const getCurrentTimeSlot = () => {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(now.getHours())}:${pad(now.getMinutes())}`;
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
    if (!title.trim()) return toast.error("Judul aktivitas wajib diisi");

    setIsSubmitting(true);
    try {
      const todayStr = formatYMD();

      const { data: log, error: fetchError } = await supabase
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

      const { error: actError } = await supabase.from("activities").insert({
        daily_log_id: logId,
        time_range: timeRange.trim() || getCurrentTimeSlot(),
        title: title.trim(),
        description: description.trim() || null,
      });

      if (actError) throw actError;

      toast.success("Aktivitas tercatat ke jurnal hari ini");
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
      <button
        type="button"
        onClick={handleOpen}
        className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40 bg-[#09090b] hover:bg-[#18181b] text-white h-10 px-4 rounded-2xl shadow-[0_8px_24px_rgba(9,9,11,0.26)] transition-[background-color,transform] duration-150 flex items-center gap-2 cursor-pointer select-none active:scale-[0.98]"
        title="Catat cepat log harian"
      >
        <Zap className="w-4 h-4 text-[#2BFF75]" strokeWidth={2} />
        <span className="text-[13px] font-semibold">Speed Log</span>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 bg-[#09090b]/40 backdrop-blur-xs flex items-center justify-center p-4 z-50"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="bg-white w-full max-w-md rounded-3xl shadow-[0_20px_50px_rgba(9,9,11,0.16)] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-[#0057FF] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#2BFF75]" strokeWidth={2} />
                <h3 className="text-sm font-semibold">
                  Catat Cepat Aktivitas
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup dialog"
                className="text-white/80 hover:text-white p-1.5 rounded-xl hover:bg-white/15 transition-colors duration-150 cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-2">
                  Preset cepat
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_CHIPS.map((chip) => {
                    const ChipIcon = chip.icon;
                    return (
                      <button
                        key={chip.label}
                        type="button"
                        onClick={() => handleApplyPreset(chip)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium bg-[#eff4ff] hover:bg-[#2BFF75] hover:text-[#09090b] text-[#0057FF] transition-colors duration-150 cursor-pointer group"
                      >
                        <ChipIcon className="w-3.5 h-3.5 text-[#0057FF] group-hover:text-[#09090b]" strokeWidth={1.75} />
                        <span>{chip.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1.5">
                  Waktu pengerjaan
                </label>
                <input
                  type="text"
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  placeholder="08:00 - 09:30"
                  className="w-full bg-white rounded-xl px-3.5 py-2.5 text-[13px] font-mono tabular-nums text-[#09090b] placeholder:text-[#94a3b8] shadow-[0_2px_10px_rgba(9,9,11,0.06)] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/30"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1.5">
                  Aktivitas yang dikerjakan
                </label>
                <input
                  type="text"
                  required
                  autoFocus
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Apa yang baru dikerjakan"
                  className="w-full bg-white rounded-xl px-3.5 py-2.5 text-[13px] text-[#09090b] placeholder:text-[#94a3b8] shadow-[0_2px_10px_rgba(9,9,11,0.06)] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/30"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1.5">
                  Catatan tambahan (opsional)
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detail singkat hasil atau tindak lanjut"
                  className="w-full bg-white rounded-xl px-3.5 py-2.5 text-[13px] text-[#09090b] placeholder:text-[#94a3b8] shadow-[0_2px_10px_rgba(9,9,11,0.06)] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/30"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-10 rounded-xl bg-[#0057FF] hover:bg-[#0046d5] text-white font-semibold text-[13px] transition-[background-color,transform] duration-150 disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                    <span>Menyimpan</span>
                  </>
                ) : (
                  <span>Simpan ke Jurnal Hari Ini</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
