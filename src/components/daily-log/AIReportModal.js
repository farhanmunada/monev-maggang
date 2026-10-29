"use client";

import { useState, useEffect, useMemo } from "react";
import { Sparkles, Bot, Copy, Check, Calendar, X, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";
import { formatYMD, formatIndonesianDate } from "@/lib/date";

export default function AIReportModal({ isOpen, onClose, defaultDate }) {
  const [loading, setLoading] = useState(true);
  const [logs, setLogs] = useState([]);
  const [selectedDate, setSelectedDate] = useState(defaultDate || formatYMD());
  const [rangeMode, setRangeMode] = useState("single"); // "single", "weekly", "period"
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  const [aiReport, setAiReport] = useState({
    expandedActivities: "",
    expandedLearning: "",
    expandedObstacle: "",
  });

  useEffect(() => {
    if (defaultDate) setSelectedDate(defaultDate);
  }, [defaultDate]);

  useEffect(() => {
    if (!isOpen) return;

    const fetchLogs = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("daily_logs")
          .select("*, activities ( * )")
          .order("date", { ascending: false });

        if (error) throw error;
        setLogs(data || []);
      } catch (err) {
        console.error("Error fetching logs for AI report:", err);
        toast.error("Gagal memuat log untuk generator laporan.");
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, [isOpen]);

  const { targetLogs, rangeLabel } = useMemo(() => {
    if (!logs.length) return { targetLogs: [], rangeLabel: "" };

    if (rangeMode === "single") {
      const single = logs.filter((l) => l.date === selectedDate);
      return { targetLogs: single, rangeLabel: formatIndonesianDate(selectedDate) };
    }

    if (rangeMode === "weekly") {
      const baseDate = new Date(selectedDate);
      const sevenDaysAgo = new Date(baseDate);
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
      const startStr = formatYMD(sevenDaysAgo);
      const filtered = logs.filter((l) => l.date >= startStr && l.date <= selectedDate);
      return {
        targetLogs: filtered,
        rangeLabel: `Pekan: ${startStr} s/d ${selectedDate} (${filtered.length} hari)`,
      };
    }

    if (rangeMode === "period") {
      const [y, m, d] = selectedDate.split("-").map(Number);
      const targetMonth = d <= 20 ? m : m + 1;
      const targetYear = targetMonth > 12 ? y + 1 : y;
      const normMonth = targetMonth > 12 ? 1 : targetMonth;
      const prevMonth = normMonth === 1 ? 12 : normMonth - 1;
      const prevYear = normMonth === 1 ? targetYear - 1 : targetYear;

      const pad = (n) => String(n).padStart(2, "0");
      const periodStart = `${prevYear}-${pad(prevMonth)}-21`;
      const periodEnd = `${targetYear}-${pad(normMonth)}-20`;

      const filtered = logs.filter((l) => l.date >= periodStart && l.date <= periodEnd);
      return {
        targetLogs: filtered,
        rangeLabel: `Siklus: 21/${pad(prevMonth)} s/d 20/${pad(normMonth)} (${filtered.length} hari)`,
      };
    }

    return { targetLogs: [], rangeLabel: "" };
  }, [logs, selectedDate, rangeMode]);

  const handleGenerateAI = async () => {
    if (!targetLogs.length) {
      return toast.error("Tidak ada catatan log pada rentang yang dipilih.");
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

      const payload = {
        activities: allActivities || "Belum ada kegiatan spesifik tercatat.",
        learning: allLearning || "Belum ada pembelajaran spesifik.",
        obstacle: allObstacles || "Tidak ada kendala fatal.",
      };

      const response = await fetch("/api/generate-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Gagal menghubungi layanan AI.");
      }

      setAiReport(data);
      setIsGenerated(true);
      toast.success("Narasi laporan formal siap disalin!");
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
      toast.success("Teks tersalin ke clipboard!");
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl flex flex-col max-h-[90vh] border border-indigo-100 animate-in zoom-in-95 duration-150 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 md:py-5 border-b border-slate-100 flex items-center justify-between gap-3 bg-gradient-to-r from-indigo-50/50 to-violet-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-500 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-4.5 h-4.5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">Buat Laporan AI</h2>
              <p className="text-[11px] text-slate-500">Formulasi narasi baku otomatis dari catatan aktivitas</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {/* Controls: Mode & Date */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/80 border border-slate-200/80 rounded-2xl p-4">
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => { setRangeMode("single"); setIsGenerated(false); }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                  rangeMode === "single"
                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-transparent shadow-xs"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                1 Hari
              </button>
              <button
                type="button"
                onClick={() => { setRangeMode("weekly"); setIsGenerated(false); }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                  rangeMode === "weekly"
                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-transparent shadow-xs"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                Pekan (7 Hari)
              </button>
              <button
                type="button"
                onClick={() => { setRangeMode("period"); setIsGenerated(false); }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                  rangeMode === "period"
                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-transparent shadow-xs"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                Periode Siklus
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-500 font-bold">Acuan:</span>
              <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-full text-xs shadow-2xs">
                <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => {
                    setSelectedDate(e.target.value);
                    setIsGenerated(false);
                  }}
                  className="bg-transparent text-slate-800 text-xs focus:outline-none cursor-pointer font-semibold"
                />
              </div>
            </div>
          </div>

          {/* Target summary notice & trigger */}
          <div className="flex items-center justify-between gap-3 bg-white border border-indigo-100 rounded-2xl p-4 shadow-2xs">
            <div>
              <p className="text-xs font-bold text-slate-900">{rangeLabel}</p>
              <p className="text-[11px] text-slate-500">{targetLogs.length} hari kerja terdeteksi</p>
            </div>

            <button
              type="button"
              onClick={handleGenerateAI}
              disabled={isAiLoading || targetLogs.length === 0}
              className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white px-4 py-2 rounded-full text-xs font-bold transition-all active:scale-95 shadow-sm shadow-indigo-500/25 cursor-pointer flex items-center gap-2 disabled:opacity-50"
            >
              {isAiLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              <span>{isAiLoading ? "Menyusun..." : "Generate Narasi"}</span>
            </button>
          </div>

          {/* Generated Result Output */}
          {isGenerated ? (
            <div className="space-y-4 animate-in fade-in duration-150">
              {/* Kegiatan Formal */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200">
                    Uraian Kegiatan Formal
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(aiReport.expandedActivities, "act")}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 cursor-pointer"
                  >
                    {copiedKey === "act" ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-slate-400" />}
                    <span>{copiedKey === "act" ? "Tersalin" : "Salin"}</span>
                  </button>
                </div>
                <p className="text-xs text-slate-800 leading-relaxed whitespace-pre-wrap">
                  {aiReport.expandedActivities}
                </p>
              </div>

              {/* Insight Pembelajaran */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Insight Kompetensi
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(aiReport.expandedLearning, "learn")}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 cursor-pointer"
                  >
                    {copiedKey === "learn" ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-slate-400" />}
                    <span>{copiedKey === "learn" ? "Tersalin" : "Salin"}</span>
                  </button>
                </div>
                <p className="text-xs text-slate-800 leading-relaxed whitespace-pre-wrap">
                  {aiReport.expandedLearning}
                </p>
              </div>

              {/* Kendala & Solusi */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-200 text-slate-800 border border-slate-300">
                    Kendala & Solusi
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(aiReport.expandedObstacle, "obs")}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 cursor-pointer"
                  >
                    {copiedKey === "obs" ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-slate-400" />}
                    <span>{copiedKey === "obs" ? "Tersalin" : "Salin"}</span>
                  </button>
                </div>
                <p className="text-xs text-slate-800 leading-relaxed whitespace-pre-wrap">
                  {aiReport.expandedObstacle}
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">
              Pilih rentang tanggal di atas lalu klik &ldquo;Generate Narasi&rdquo; untuk merangkum otomatis.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
