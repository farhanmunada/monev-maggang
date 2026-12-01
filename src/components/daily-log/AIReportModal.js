"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { Wand2, Calendar, X, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";
import { formatYMD, parseLocalYMD, filterLogsByRange } from "@/lib/date";
import MiniDateCalendar from "@/components/ui/MiniDateCalendar";
import AIReportResult from "@/components/daily-log/AIReportResult";

export default function AIReportModal({ isOpen, onClose, defaultDate }) {
  const [logs, setLogs] = useState([]);
  const [selectedDate, setSelectedDate] = useState(defaultDate || formatYMD());
  const [rangeMode, setRangeMode] = useState("single");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  const [isDatePopoverOpen, setIsDatePopoverOpen] = useState(false);
  const [pickerDate, setPickerDate] = useState(() => parseLocalYMD(defaultDate || formatYMD()));
  const popoverRef = useRef(null);

  const [aiReport, setAiReport] = useState({
    expandedActivities: "",
    expandedLearning: "",
    expandedObstacle: "",
  });

  useEffect(() => {
    if (!isOpen) return;
    if (defaultDate) {
      setSelectedDate(defaultDate);
      setPickerDate(parseLocalYMD(defaultDate));
    }
    setIsGenerated(false);
    setIsDatePopoverOpen(false);
  }, [isOpen, defaultDate]);

  useEffect(() => {
    if (!isDatePopoverOpen) return;
    const handleOutside = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setIsDatePopoverOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") setIsDatePopoverOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isDatePopoverOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const fetchLogs = async () => {
      try {
        const { data, error } = await supabase
          .from("daily_logs")
          .select("*, activities ( * )")
          .order("date", { ascending: false });

        if (error) throw error;
        setLogs(data || []);
      } catch (err) {
        console.error("Error fetching logs for AI report:", err);
        toast.error("Gagal memuat log untuk generator laporan");
      }
    };

    fetchLogs();
  }, [isOpen]);

  const todayStr = formatYMD();

  const { targetLogs, rangeLabel } = useMemo(
    () => filterLogsByRange(logs, selectedDate, rangeMode),
    [logs, selectedDate, rangeMode]
  );

  const handleGenerateAI = async () => {
    if (!targetLogs.length) {
      return toast.error("Tidak ada catatan log pada rentang yang dipilih");
    }

    setIsAiLoading(true);
    try {
      let allActivities = "";
      let allLearning = "";
      let allObstacles = "";

      targetLogs.forEach((l) => {
        if (l.activities && l.activities.length > 0) {
          l.activities.forEach((act) => {
            allActivities += `[${l.date}] ${act.title}: ${act.description || ""}\n`;
          });
        }
        if (l.learning) allLearning += `[${l.date}] ${l.learning}\n`;
        if (l.obstacle) allObstacles += `[${l.date}] ${l.obstacle}\n`;
      });

      const response = await fetch("/api/generate-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          activities: allActivities || "Belum ada kegiatan spesifik tercatat.",
          learning: allLearning || "Belum ada pembelajaran spesifik.",
          obstacle: allObstacles || "Tidak ada kendala berarti.",
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Gagal menghubungi layanan AI");
      }

      setAiReport(data);
      setIsGenerated(true);
      toast.success("Ringkasan laporan siap disalin");
    } catch (error) {
      console.error("Error AI generate:", error);
      toast.error(error.message);
    } finally {
      setIsAiLoading(false);
    }
  };

  const copyToClipboard = (text, key) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success("Teks tersalin");
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-[#09090b]/40 backdrop-blur-xs flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl rounded-3xl shadow-[0_20px_50px_rgba(9,9,11,0.16)] flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#0057FF] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#2BFF75] text-[#09090b] flex items-center justify-center">
              <Wand2 className="w-4 h-4" strokeWidth={2} />
            </div>
            <div>
              <h2 className="text-sm font-semibold">Buat Laporan AI</h2>
              <p className="text-xs text-white/80">Susun ringkasan laporan dari catatan aktivitas</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal laporan"
            className="text-white/80 hover:text-white p-1.5 rounded-xl hover:bg-white/15 transition-colors duration-150 cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#eff4ff] rounded-2xl p-3.5">
            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { id: "single", label: "1 Hari" },
                { id: "weekly", label: "Pekan (7 Hari)" },
                { id: "period", label: "Periode Siklus" },
              ].map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => {
                    setRangeMode(mode.id);
                    setIsGenerated(false);
                  }}
                  className={`h-8 px-3 rounded-xl text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                    rangeMode === mode.id
                      ? "bg-[#0057FF] text-white"
                      : "bg-white text-[#52525b] hover:text-[#0057FF]"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <div className="relative flex items-center gap-2" ref={popoverRef}>
              <span className="text-xs text-[#52525b] font-medium">Acuan:</span>
              <button
                type="button"
                onClick={() => setIsDatePopoverOpen((prev) => !prev)}
                className="flex items-center gap-1.5 bg-white hover:bg-[#eff4ff] text-[#09090b] hover:text-[#0057FF] px-3 h-8 rounded-xl text-xs font-mono tabular-nums font-semibold shadow-[0_2px_8px_rgba(9,9,11,0.05)] cursor-pointer transition-colors duration-150"
              >
                <Calendar className="w-3.5 h-3.5 text-[#0057FF]" strokeWidth={1.75} />
                <span>{selectedDate}</span>
              </button>

              {isDatePopoverOpen && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-[0_16px_40px_rgba(9,9,11,0.16)] p-4 z-50">
                  <MiniDateCalendar
                    pickerDate={pickerDate}
                    onPickerDateChange={setPickerDate}
                    selectedDate={selectedDate}
                    todayStr={todayStr}
                    compact
                    onSelectDate={(dateStr) => {
                      setSelectedDate(dateStr);
                      setIsGenerated(false);
                      setIsDatePopoverOpen(false);
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(9,9,11,0.05)]">
            <div>
              <p className="text-xs font-semibold text-[#09090b]">{rangeLabel}</p>
              <p className="text-xs text-[#71717a] font-mono tabular-nums mt-0.5">
                {targetLogs.length} hari kerja terdeteksi
              </p>
            </div>

            <button
              type="button"
              onClick={handleGenerateAI}
              disabled={isAiLoading || targetLogs.length === 0}
              className="bg-[#0057FF] hover:bg-[#0046d5] text-white h-9 px-4 rounded-xl text-xs font-semibold transition-[background-color,transform] duration-150 active:scale-[0.98] cursor-pointer flex items-center gap-2 disabled:opacity-50"
            >
              {isAiLoading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#2BFF75]" strokeWidth={1.75} />
              ) : (
                <Wand2 className="w-3.5 h-3.5 text-[#2BFF75]" strokeWidth={1.75} />
              )}
              <span>{isAiLoading ? "Menyusun" : "Buat Ringkasan"}</span>
            </button>
          </div>

          {isGenerated ? (
            <AIReportResult
              aiReport={aiReport}
              copiedKey={copiedKey}
              onCopy={copyToClipboard}
            />
          ) : (
            <div className="text-center py-8 text-xs text-[#71717a] bg-[#eff4ff]/50 rounded-2xl">
              Pilih rentang tanggal di atas lalu klik Buat Ringkasan
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
