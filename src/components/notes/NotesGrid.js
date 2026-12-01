"use client";

import { Edit2, Trash2, FileText, Code2, Users2, BookOpen } from "lucide-react";

function getTypeInfo(type) {
  switch (type) {
    case "materi":
      return {
        cardBg: "bg-white shadow-[0_4px_24px_rgba(9,9,11,0.05)] hover:shadow-[0_10px_28px_rgba(0,87,255,0.14)]",
        badgeClass: "bg-[#0057FF] text-white",
        label: "Materi",
        icon: BookOpen,
      };
    case "meeting":
      return {
        cardBg: "bg-white shadow-[0_4px_24px_rgba(9,9,11,0.05)] hover:shadow-[0_10px_28px_rgba(9,9,11,0.12)]",
        badgeClass: "bg-[#09090b] text-white",
        label: "Meeting",
        icon: Users2,
      };
    case "snippet":
      return {
        cardBg: "bg-white shadow-[0_4px_24px_rgba(9,9,11,0.05)] hover:shadow-[0_10px_28px_rgba(43,255,117,0.22)]",
        badgeClass: "bg-[#2BFF75] text-[#09090b]",
        label: "Snippet",
        icon: Code2,
      };
    case "keyword":
    default:
      return {
        cardBg: "bg-white shadow-[0_4px_24px_rgba(9,9,11,0.05)] hover:shadow-[0_10px_28px_rgba(0,87,255,0.10)]",
        badgeClass: "bg-[#eff4ff] text-[#0057FF]",
        label: "Keyword",
        icon: FileText,
      };
  }
}

export default function NotesGrid({ notes, onOpenModal, onDelete, onViewNote }) {
  if (notes.length === 0) {
    return (
      <div className="text-center py-14 text-[#475569] rounded-3xl bg-white shadow-[0_4px_24px_rgba(15,23,42,0.05)] p-8">
        <p className="text-xs text-[#64748b] font-medium">
          Belum ada arsip catatan atau snippet materi
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {notes.map((note) => {
        const info = getTypeInfo(note.type);
        const Icon = info.icon;

        return (
          <div
            key={note.id}
            onClick={() => onViewNote && onViewNote(note)}
            className={`rounded-3xl p-5 transition-colors duration-150 flex flex-col group cursor-pointer ${info.cardBg}`}
          >
            <div className="flex justify-between items-start mb-3">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-medium ${info.badgeClass}`}>
                <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>{info.label}</span>
              </span>

              <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  onClick={() => onOpenModal(note)}
                  className="p-1.5 text-[#71717a] hover:text-[#0057FF] hover:bg-[#eff4ff] rounded-lg cursor-pointer transition-colors duration-150"
                  title="Edit catatan"
                  aria-label="Edit catatan"
                >
                  <Edit2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(note.id)}
                  className="p-1.5 text-[#64748b] hover:text-[#be123c] hover:bg-white/90 rounded-lg cursor-pointer transition-colors duration-150"
                  title="Hapus catatan"
                  aria-label="Hapus catatan"
                >
                  <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <h3 className="font-medium text-sm text-[#1e293b] mb-1.5 line-clamp-2 leading-snug">
              {note.title}
            </h3>

            <p className="text-[13px] text-[#475569] whitespace-pre-wrap flex-1 line-clamp-3 leading-relaxed">
              {note.content}
            </p>

            <div className="flex items-center justify-between mt-4 pt-2 text-xs text-[#64748b] font-mono tabular-nums">
              <span>
                {new Date(note.created_at).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
