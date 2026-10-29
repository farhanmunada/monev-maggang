"use client";

import { Edit2, Trash2, FileText, Code2, Users2, BookOpen } from "lucide-react";

function getTypeInfo(type) {
  switch (type) {
    case "materi":
      return {
        badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
        label: "Materi",
        icon: BookOpen,
      };
    case "meeting":
      return {
        badgeClass: "bg-amber-50 text-amber-700 border-amber-200/80",
        label: "Meeting",
        icon: Users2,
      };
    case "snippet":
      return {
        badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
        label: "Snippet",
        icon: Code2,
      };
    case "keyword":
    default:
      return {
        badgeClass: "bg-violet-50 text-violet-700 border-violet-200/80",
        label: "Keyword",
        icon: FileText,
      };
  }
}

export default function NotesGrid({ notes, onOpenModal, onDelete, onViewNote }) {
  if (notes.length === 0) {
    return (
      <div className="text-center py-16 text-slate-500 border border-dashed border-indigo-200/70 rounded-3xl bg-white/70 shadow-2xs p-8">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200 mb-2">
          Kosong
        </span>
        <p className="text-xs text-slate-500 font-semibold">Belum ada arsip catatan atau snippet materi.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {notes.map((note) => {
        const info = getTypeInfo(note.type);
        const Icon = info.icon;

        return (
          <div
            key={note.id}
            onClick={() => onViewNote && onViewNote(note)}
            className="border border-indigo-100/80 rounded-3xl p-6 bg-white shadow-xs hover:border-indigo-200 hover:shadow-md hover:-translate-y-1 transition-all flex flex-col group cursor-pointer"
          >
            <div className="flex justify-between items-start mb-3">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border shadow-2xs ${info.badgeClass}`}>
                <Icon className="w-3.5 h-3.5" />
                {info.label}
              </span>

              <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  onClick={() => onOpenModal(note)}
                  className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg cursor-pointer transition-colors"
                  title="Edit catatan"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(note.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer transition-colors"
                  title="Hapus catatan"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <h3 className="font-bold text-sm text-slate-900 mb-2 line-clamp-2 leading-snug">
              {note.title}
            </h3>

            <p className="text-xs text-slate-600 whitespace-pre-wrap flex-1 line-clamp-3 leading-relaxed">
              {note.content}
            </p>

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-400 font-medium">
              <span>
                {new Date(note.created_at).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "short",
                })}
              </span>
              <span className="text-indigo-400 font-bold text-[10px]">#VAULT</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
