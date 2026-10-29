"use client";

import { useState } from "react";
import { X, Copy, Check, Edit2, Calendar } from "lucide-react";

function getTypeBadgeClass(type) {
  switch (type) {
    case "materi":
      return "bg-indigo-50 text-indigo-700 border-indigo-200/80";
    case "meeting":
      return "bg-amber-50 text-amber-700 border-amber-200/80";
    case "snippet":
      return "bg-emerald-50 text-emerald-700 border-emerald-200/80";
    case "keyword":
    default:
      return "bg-violet-50 text-violet-700 border-violet-200/80";
  }
}

export default function NoteDetailModal({ note, onClose, onEdit }) {
  const [copied, setCopied] = useState(false);

  if (!note) return null;

  const handleCopy = async () => {
    if (!note.content) return;
    try {
      await navigator.clipboard.writeText(note.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Gagal menyalin:", err);
    }
  };

  const formattedDate = note.created_at
    ? new Date(note.created_at).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "-";

  return (
    <div
      className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-xl rounded-3xl shadow-2xl flex flex-col max-h-[85vh] border border-indigo-100 animate-in zoom-in-95 duration-150 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3 bg-gradient-to-r from-indigo-50/50 to-violet-50/50">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border shadow-2xs capitalize ${getTypeBadgeClass(
                note.type
              )}`}
            >
              {note.type}
            </span>
            <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-indigo-500" />
              {formattedDate}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-3 py-1 rounded-full transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold shadow-2xs"
              title="Salin isi catatan"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Salin</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onEdit(note)}
              className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-3 py-1 rounded-full transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold shadow-2xs"
              title="Edit catatan"
            >
              <Edit2 className="w-3.5 h-3.5 text-slate-400" />
              <span>Edit</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          <h2 className="text-base font-bold text-slate-900 leading-snug">{note.title}</h2>

          <div
            className={`text-xs text-slate-700 font-normal whitespace-pre-wrap leading-relaxed p-4 bg-slate-50/80 border border-slate-200/80 rounded-2xl ${
              note.type === "snippet" ? "font-mono bg-slate-900 text-slate-100 border-slate-800" : "font-sans"
            }`}
          >
            {note.content || <span className="text-slate-400 italic">Tidak ada isi catatan.</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
