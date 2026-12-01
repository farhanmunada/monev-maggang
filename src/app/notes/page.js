"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

import NotesGrid from "@/components/notes/NotesGrid";
import NoteModal from "@/components/notes/NoteModal";
import NoteDetailModal from "@/components/notes/NoteDetailModal";
import ThreeBentoObject from "@/components/ui/ThreeBentoObject";

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingNote, setViewingNote] = useState(null);
  const [formData, setFormData] = useState({
    id: null,
    title: "",
    content: "",
    type: "keyword",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("notes")
        .select("*")
        .neq("type", "task")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setNotes(data || []);
    } catch (error) {
      console.error("Error fetching notes:", error);
      toast.error("Gagal memuat arsip catatan");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return toast.error("Judul tidak boleh kosong");

    setIsSubmitting(true);
    try {
      const payload = {
        title: formData.title,
        content: formData.content,
        type: formData.type,
      };

      if (formData.id) {
        const { error } = await supabase.from("notes").update(payload).eq("id", formData.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("notes").insert(payload);
        if (error) throw error;
      }

      setIsModalOpen(false);
      fetchNotes();
      toast.success(formData.id ? "Catatan diperbarui" : "Catatan tersimpan");
    } catch (error) {
      console.error("Error saving note:", error);
      toast.error("Gagal menyimpan catatan: " + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = (id) => {
    toast(
      (t) => (
        <div className="flex flex-col gap-2.5">
          <span className="font-medium text-xs text-white">Hapus catatan ini secara permanen?</span>
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={() => toast.dismiss(t.id)}
              className="px-2.5 py-1 bg-white/15 text-white rounded-lg text-xs font-medium hover:bg-white/25 cursor-pointer transition-colors"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={async () => {
                toast.dismiss(t.id);
                try {
                  const { error } = await supabase.from("notes").delete().eq("id", id);
                  if (error) throw error;
                  setNotes((prev) => prev.filter((n) => n.id !== id));
                  toast.success("Catatan dihapus");
                } catch (error) {
                  console.error("Error deleting note:", error);
                  toast.error("Gagal menghapus catatan");
                }
              }}
              className="px-2.5 py-1 bg-[#e11d48] hover:bg-[#be123c] text-white rounded-lg text-xs font-medium cursor-pointer transition-colors"
            >
              Hapus
            </button>
          </div>
        </div>
      ),
      { duration: Infinity }
    );
  };

  const openModal = (note = null) => {
    if (note) {
      setFormData(note);
    } else {
      setFormData({ id: null, title: "", content: "", type: "keyword" });
    }
    setIsModalOpen(true);
  };

  const filteredNotes = notes.filter((n) => {
    const matchCat = categoryFilter === "all" || n.type === categoryFilter;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      (n.title && n.title.toLowerCase().includes(q)) ||
      (n.content && n.content.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  const materiCount = notes.filter((n) => n.type === "materi").length;
  const snippetCount = notes.filter((n) => n.type === "snippet").length;
  const meetingCount = notes.filter((n) => n.type === "meeting").length;

  return (
    <div className="space-y-6 pb-28 md:pb-16">
      {/* Bento Top Row (12 cols): Neon Green Hero + 3D Notes (6) | Electric Blue Stats (3) | Deep Black Filter & Search (3) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <header className="lg:col-span-6 relative bg-[#2BFF75] rounded-3xl p-6 sm:p-7 text-[#09090b] flex flex-col justify-between gap-4 overflow-visible shadow-[0_14px_34px_rgba(43,255,117,0.28)] pr-24 sm:pr-44">
          <div className="space-y-3 relative z-10">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-[#09090b] text-white">
                Knowledge Base
              </span>
              <span className="text-xs font-medium text-[#09090b]/80">Snippet, materi, dan catatan teknis</span>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-semibold text-[#09090b] tracking-tight">
                Catatan Teknis
              </h1>
              <p className="text-sm text-[#09090b]/80 mt-1 leading-relaxed max-w-md">
                Simpan ringkasan rapat, referensi materi, dan potongan kode penting.
              </p>
            </div>
          </div>

          <div className="relative z-10 pt-1">
            <button
              type="button"
              onClick={() => openModal()}
              className="bg-[#09090b] hover:bg-[#18181b] text-white text-[13px] h-10 px-4 rounded-xl font-semibold flex items-center gap-1.5 cursor-pointer w-fit transition-[background-color,transform] duration-150 active:scale-[0.98]"
            >
              <Plus className="w-4 h-4 text-[#2BFF75]" strokeWidth={2.25} />
              <span>Buat Catatan</span>
            </button>
          </div>

          <div className="block absolute -right-2 -top-5 sm:-right-4 sm:-top-6 lg:-right-5 lg:-top-6 z-20 pointer-events-none rotate-[6deg]">
            <ThreeBentoObject variant="notes" className="w-24 h-24 sm:w-40 sm:h-40 lg:w-44 lg:h-44" />
          </div>
        </header>

        {/* Electric Blue Stats Bento Tile */}
        <div className="lg:col-span-3 bg-[#0057FF] text-white rounded-3xl p-5 sm:p-6 shadow-[0_14px_34px_rgba(0,87,255,0.24)] flex flex-col justify-between gap-4">
          <div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-white text-[#09090b] text-xs font-semibold">
              Total Arsip
            </span>
            <p className="mt-3 text-4xl font-semibold font-mono tabular-nums leading-none">
              {notes.length}
            </p>
            <p className="text-xs text-white/80 mt-1.5">
              Catatan tersimpan di database
            </p>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap font-mono tabular-nums">
            <span className="px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-white/20 text-white">
              {materiCount} Materi
            </span>
            <span className="px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-[#2BFF75] text-[#09090b]">
              {snippetCount} Snippet
            </span>
            <span className="px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-[#09090b] text-white">
              {meetingCount} Meeting
            </span>
          </div>
        </div>

        {/* Deep Black Search & Category Bento Tile */}
        <div className="lg:col-span-3 bg-[#09090b] text-white rounded-3xl p-5 sm:p-6 shadow-[0_14px_34px_rgba(9,9,11,0.18)] flex flex-col justify-between gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-[#71717a]" strokeWidth={1.75} />
            <input
              type="text"
              placeholder="Cari materi atau keyword"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 bg-white rounded-2xl text-[13px] text-[#09090b] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#2BFF75]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 items-center">
            {[
              { id: "all", label: "Semua" },
              { id: "materi", label: "Materi" },
              { id: "meeting", label: "Meeting" },
              { id: "keyword", label: "Keyword" },
              { id: "snippet", label: "Snippet" },
            ].map((cat) => (
              <button
                type="button"
                key={cat.id}
                onClick={() => setCategoryFilter(cat.id)}
                className={`h-8 px-2.5 rounded-xl text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                  categoryFilter === cat.id
                    ? "bg-[#2BFF75] text-[#09090b]"
                    : "bg-white/15 text-white/90 hover:bg-white/25"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-6 h-6 animate-spin text-[#0057FF]" strokeWidth={1.75} />
        </div>
      ) : (
        <NotesGrid
          notes={filteredNotes}
          onOpenModal={openModal}
          onDelete={handleDelete}
          onViewNote={setViewingNote}
        />
      )}

      <NoteDetailModal
        note={viewingNote}
        onClose={() => setViewingNote(null)}
        onEdit={(note) => {
          setViewingNote(null);
          openModal(note);
        }}
      />

      <NoteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        formData={formData}
        onChange={(field, val) => setFormData((prev) => ({ ...prev, [field]: val }))}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
