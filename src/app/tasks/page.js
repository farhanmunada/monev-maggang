"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Plus,
  CheckSquare,
  Edit2,
  Trash2,
  Loader2,
  X,
  Search,
  CheckCircle2,
  Circle,
  Zap,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

const COLUMNS = [
  {
    id: "todo",
    title: "To Do",
    tag: "To Do",
    tagClass: "bg-slate-100 text-slate-700 border border-slate-200/80",
    headerBg: "bg-slate-50/80",
    dropHighlight: "ring-2 ring-indigo-500/50 bg-indigo-50/40",
  },
  {
    id: "in_progress",
    title: "In Progress",
    tag: "In Progress",
    tagClass: "bg-indigo-50 text-indigo-700 border border-indigo-200/80",
    headerBg: "bg-indigo-50/50",
    dropHighlight: "ring-2 ring-indigo-500/50 bg-indigo-50/40",
  },
  {
    id: "done",
    title: "Done",
    tag: "Done",
    tagClass: "bg-emerald-50 text-emerald-700 border border-emerald-200/80",
    headerBg: "bg-emerald-50/50",
    dropHighlight: "ring-2 ring-emerald-500/50 bg-emerald-50/40",
  },
];

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [dragOverColId, setDragOverColId] = useState(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ id: null, title: "", content: "", status: "todo" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("notes")
        .select("*")
        .eq("type", "task")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setTasks(data || []);
    } catch (err) {
      console.error("Error fetching tasks:", err);
      toast.error("Gagal memuat task board.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return toast.error("Judul task tidak boleh kosong.");

    setIsSubmitting(true);
    try {
      const payload = {
        title: formData.title.trim(),
        content: formData.content.trim(),
        type: "task",
        status: formData.status,
      };

      if (formData.id) {
        const { error } = await supabase.from("notes").update(payload).eq("id", formData.id);
        if (error) throw error;
        toast.success("Task berhasil diperbarui.");
      } else {
        const { error } = await supabase.from("notes").insert(payload);
        if (error) throw error;
        toast.success("Task baru berhasil ditambahkan.");
      }

      setIsModalOpen(false);
      fetchTasks();
    } catch (err) {
      console.error("Error saving task:", err);
      toast.error("Gagal menyimpan task: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t))
    );

    try {
      const { error } = await supabase.from("notes").update({ status: newStatus }).eq("id", id);
      if (error) throw error;
      toast.success("Status task dipindahkan.", { id: `move-${id}` });
    } catch (err) {
      console.error("Error updating status:", err);
      toast.error("Gagal memindahkan task.");
      fetchTasks();
    }
  };

  const deleteTask = (id) => {
    toast(
      (t) => (
        <div className="flex flex-col gap-2.5">
          <span className="font-semibold text-xs text-slate-900">Hapus task ini secara permanen?</span>
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={() => toast.dismiss(t.id)}
              className="px-3 py-1 bg-white border border-slate-200 text-slate-700 rounded-full text-xs font-semibold hover:bg-slate-50 cursor-pointer transition-colors"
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
                  setTasks((prev) => prev.filter((item) => item.id !== id));
                  toast.success("Task berhasil dihapus.");
                } catch (err) {
                  console.error("Error deleting task:", err);
                  toast.error("Gagal menghapus task.");
                }
              }}
              className="px-3 py-1 bg-rose-600 text-white rounded-full text-xs font-semibold hover:bg-rose-700 cursor-pointer transition-colors shadow-2xs"
            >
              Hapus
            </button>
          </div>
        </div>
      ),
      { duration: 5000 }
    );
  };

  const openModal = (task = null, defaultCol = "todo") => {
    if (task) {
      setFormData({
        id: task.id,
        title: task.title,
        content: task.content || "",
        status: task.status || "todo",
      });
    } else {
      setFormData({
        id: null,
        title: "",
        content: "",
        status: defaultCol,
      });
    }
    setIsModalOpen(true);
  };

  const handleDragStart = (e, taskId) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.setData("text/plain", taskId);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e, colId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dragOverColId !== colId) {
      setDragOverColId(colId);
    }
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetColId) => {
    e.preventDefault();
    setDragOverColId(null);
    const taskId = e.dataTransfer.getData("text/plain") || draggedTaskId;
    if (taskId) {
      updateStatus(taskId, targetColId);
    }
    setDraggedTaskId(null);
  };

  const totalTasks = tasks.length;
  const doneTasks = tasks.filter((t) => t.status === "done").length;
  const inProgressTasks = tasks.filter((t) => t.status === "in_progress").length;
  const todoTasks = tasks.filter((t) => t.status === "todo").length;
  const completionRate = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const filteredTasks = useMemo(() => {
    if (!searchQuery.trim()) return tasks;
    const q = searchQuery.toLowerCase();
    return tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        (t.content && t.content.toLowerCase().includes(q))
    );
  }, [tasks, searchQuery]);

  return (
    <div className="space-y-7 md:space-y-8 pb-32 md:pb-20 max-w-7xl mx-auto">
      {/* Header Banner */}
      <header className="bg-white/95 border border-indigo-100/90 rounded-3xl p-6 sm:p-7 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-5 shadow-xs hover:shadow-md transition-all">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/80 shadow-2xs">
              Papan Kerja
            </span>
            <span className="text-xs text-slate-500 font-medium">Manajemen Tugas & Sprint Harian</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Papan Tugas Harian
          </h1>
        </div>

        <button
          type="button"
          onClick={() => openModal()}
          className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-xs px-5 py-2.5 rounded-full font-bold shadow-sm shadow-indigo-500/25 hover:shadow-indigo-500/35 flex items-center gap-2 cursor-pointer w-fit transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Task Baru</span>
        </button>
      </header>

      {/* KPI & Search */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Metric Progress Visual Card */}
        <div className="bg-white/95 border border-indigo-100/90 rounded-3xl p-6 md:col-span-2 flex flex-col justify-between shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-3.5">
            <span className="text-xs font-bold text-slate-900 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500 fill-amber-500" /> Progres Penyelesaian
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">
                {doneTasks} dari {totalTasks} selesai
              </span>
              <span className="text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 px-2.5 py-0.5 rounded-full shadow-2xs">
                {completionRate}%
              </span>
            </div>
          </div>

          <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden mb-4 p-0.5 border border-slate-200/50">
            <div
              className="bg-gradient-to-r from-indigo-500 to-emerald-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            />
          </div>

          {/* Status Chips */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200/80 shadow-2xs">
              {todoTasks} To Do
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/80 shadow-2xs">
              {inProgressTasks} In Progress
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
              {doneTasks} Selesai
            </span>
          </div>
        </div>

        {/* Live Search Input Card */}
        <div className="bg-white/95 border border-indigo-100/90 rounded-3xl p-6 md:col-span-2 flex flex-col justify-center shadow-xs hover:shadow-md transition-all">
          <label className="text-xs font-bold text-slate-700 mb-2 flex items-center gap-2">
            <Search className="w-4 h-4 text-indigo-500" /> Filter & Cari Task
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Cari berdasarkan judul atau deskripsi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 transition-all font-sans"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 rounded-full font-bold cursor-pointer transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-7 h-7 animate-spin text-indigo-600" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-4">
          {COLUMNS.map((col) => {
            const colTasks = filteredTasks.filter((t) => t.status === col.id);
            const isTarget = dragOverColId === col.id;

            return (
              <div
                key={col.id}
                onDragOver={(e) => handleDragOver(e, col.id)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, col.id)}
                className={`border border-indigo-100/80 rounded-3xl flex flex-col transition-all overflow-hidden bg-slate-50/60 shadow-xs hover:shadow-md ${
                  isTarget ? col.dropHighlight : ""
                }`}
              >
                {/* Column Header */}
                <div className="p-4 border-b border-indigo-100/60 flex justify-between items-center bg-white/80 backdrop-blur-xs">
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border shadow-2xs ${col.tagClass}`}>
                      {col.tag}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      ({colTasks.length})
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => openModal(null, col.id)}
                    className="p-1.5 rounded-full text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors cursor-pointer"
                    title={`Tambah task di ${col.title}`}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Drop Container & Tasks List */}
                <div className="p-3.5 flex-1 space-y-3 min-h-[380px]">
                  {colTasks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-indigo-200/70 rounded-2xl bg-white/70">
                      <p className="text-xs text-slate-400 font-semibold">Belum ada task</p>
                      <button
                        type="button"
                        onClick={() => openModal(null, col.id)}
                        className="mt-3 text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" /> Tambah Task
                      </button>
                    </div>
                  ) : (
                    colTasks.map((task) => (
                      <div
                        key={task.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, task.id)}
                        className="bg-white border border-indigo-100/70 rounded-2xl p-4 shadow-2xs hover:border-indigo-200 hover:shadow-sm hover:-translate-y-0.5 transition-all flex flex-col group cursor-grab active:cursor-grabbing"
                      >
                        {/* Top: Checkbox, Title & Actions */}
                        <div className="flex items-start justify-between gap-2.5 mb-2">
                          <div className="flex items-start gap-2.5 flex-1 min-w-0">
                            {/* Toggle Checkbox */}
                            <button
                              type="button"
                              onClick={() => updateStatus(task.id, task.status === "done" ? "todo" : "done")}
                              className="mt-0.5 text-slate-400 hover:text-emerald-600 transition-colors cursor-pointer shrink-0"
                              title={task.status === "done" ? "Kembalikan ke To Do" : "Tandai Selesai"}
                            >
                              {task.status === "done" ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-50" />
                              ) : (
                                <Circle className="w-4 h-4 text-slate-300 hover:text-slate-400" />
                              )}
                            </button>

                            <h4
                              className={`text-xs font-bold leading-snug line-clamp-2 ${
                                task.status === "done" ? "line-through text-slate-400" : "text-slate-900"
                              }`}
                            >
                              {task.title}
                            </h4>
                          </div>

                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                            <button
                              type="button"
                              onClick={() => openModal(task)}
                              className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg cursor-pointer transition-colors"
                              title="Edit task"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteTask(task.id)}
                              className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer transition-colors"
                              title="Hapus task"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Content preview */}
                        {task.content && (
                          <p className="text-xs text-slate-600 line-clamp-2 mb-2.5 leading-relaxed pl-6.5">
                            {task.content}
                          </p>
                        )}

                        {/* Bottom: Fast Move Shortcuts */}
                        <div className="flex items-center justify-between pt-2.5 border-t border-slate-100 mt-auto pl-6.5 text-[11px]">
                          <span className="text-slate-400 text-[11px] font-medium">
                            {new Date(task.created_at).toLocaleDateString("id-ID", {
                              day: "numeric",
                              month: "short",
                            })}
                          </span>

                          <div className="flex gap-1">
                            {col.id !== "todo" && (
                              <button
                                type="button"
                                onClick={() => updateStatus(task.id, "todo")}
                                className="px-2.5 py-0.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-[11px] font-semibold cursor-pointer transition-colors shadow-2xs"
                                title="Pindah ke To Do"
                              >
                                To Do
                              </button>
                            )}
                            {col.id !== "in_progress" && (
                              <button
                                type="button"
                                onClick={() => updateStatus(task.id, "in_progress")}
                                className="px-2.5 py-0.5 rounded-full border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[11px] font-semibold cursor-pointer transition-colors shadow-2xs"
                                title="Pindah ke In Progress"
                              >
                                WIP
                              </button>
                            )}
                            {col.id !== "done" && (
                              <button
                                type="button"
                                onClick={() => updateStatus(task.id, "done")}
                                className="px-2.5 py-0.5 rounded-full border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[11px] font-semibold cursor-pointer transition-colors shadow-2xs"
                                title="Pindah ke Done"
                              >
                                Selesai
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Task Modal (Add / Edit) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-indigo-100 animate-in zoom-in-95 duration-150">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-indigo-50/50 to-violet-50/50">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/80 shadow-2xs">
                  {formData.id ? "Edit Task" : "Task Baru"}
                </span>
                <h2 className="text-sm font-bold text-slate-900">
                  {formData.id ? "Edit Task" : "Tambah Task Baru"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Kolom Status
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {COLUMNS.map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, status: col.id })}
                      className={`py-2 px-3 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                        formData.status === col.id
                          ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-transparent shadow-xs"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {col.title}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Judul Task
                </label>
                <input
                  type="text"
                  required
                  autoFocus
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Misal: Perbaiki responsive layout mobile..."
                  className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Deskripsi / Catatan Teknis
                </label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Catatan teknis singkat atau instruksi..."
                  rows={3}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 resize-none leading-relaxed font-sans"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold text-xs shadow-md shadow-indigo-500/25 transition-all active:scale-95 disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? "Menyimpan..." : "Simpan Task"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
