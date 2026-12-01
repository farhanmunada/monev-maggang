"use client";

import { useState } from "react";
import { X, Copy, Check, Edit2, Calendar } from "lucide-react";

function getTypeBadge(type) {
  switch (type) {
    case "materi":
      return { label: "Materi", headerBg: "bg-[#0057FF] text-white", cls: "bg-white text-[#0057FF]", dateCls: "text-white/85", iconCls: "text-[#2BFF75]" };
    case "meeting":
      return { label: "Meeting", headerBg: "bg-[#09090b] text-white", cls: "bg-[#2BFF75] text-[#09090b]", dateCls: "text-white/80", iconCls: "text-[#2BFF75]" };
    case "snippet":
      return { label: "Snippet", headerBg: "bg-[#2BFF75] text-[#09090b]", cls: "bg-[#09090b] text-white", dateCls: "text-[#09090b]/80", iconCls: "text-[#09090b]" };
    case "keyword":
    default:
      return { label: "Keyword", headerBg: "bg-white shadow-[0_2px_10px_rgba(9,9,11,0.05)] text-[#09090b]", cls: "bg-[#eff4ff] text-[#0057FF]", dateCls: "text-[#71717a]", iconCls: "text-[#0057FF]" };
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

  const badge = getTypeBadge(note.type);

  return (
    <div
      className="fixed inset-0 bg-[#1e293b]/30 backdrop-blur-xs flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-xl rounded-3xl shadow-[0_20px_50px_rgba(15,23,42,0.12)] flex flex-col max-h-[85vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`px-5 py-4 ${badge.headerBg} flex items-center justify-between gap-3`}>
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-medium ${badge.cls}`}>
              {badge.label}
            </span>
            <span className={`text-xs ${badge.dateCls} font-mono tabular-nums flex items-center gap-1.5`}>
              <Calendar className={`w-3.5 h-3.5 ${badge.iconCls}`} strokeWidth={1.75} />
              <span>{formattedDate}</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopy}
              className="bg-white/90 hover:bg-white text-[#09090b] hover:text-[#0057FF] h-8 px-2.5 rounded-xl transition-colors duration-150 cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              title="Salin isi catatan"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#0057FF]" strokeWidth={2} />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#64748b]" strokeWidth={1.5} />
                  <span>Salin</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onEdit(note)}
              className="bg-white/90 hover:bg-white text-[#09090b] hover:text-[#0057FF] h-8 px-2.5 rounded-xl transition-colors duration-150 cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              title="Edit catatan"
            >
              <Edit2 className="w-3.5 h-3.5 text-[#64748b]" strokeWidth={1.5} />
              <span>Edit</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup detail catatan"
              className="text-[#475569] hover:text-[#1e293b] p-1.5 rounded-xl hover:bg-white/80 transition-colors duration-150 cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          <h2 className="text-base font-medium text-[#1e293b] leading-snug">{note.title}</h2>

          <div
            className={`text-[13px] whitespace-pre-wrap leading-relaxed p-4 rounded-2xl ${
              note.type === "snippet"
                ? "font-mono bg-[#09090b] text-[#2BFF75]"
                : "font-sans bg-[#f8fafc] text-[#09090b]"
            }`}
          >
            {note.content || <span className="text-[#94a3b8]">Tidak ada isi catatan</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
