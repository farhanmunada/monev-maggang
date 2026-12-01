"use client";

import { useState, useEffect, useMemo } from "react";
import { Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";
import TasksHeaderRow from "@/components/tasks/TasksHeaderRow";
import TaskColumn from "@/components/tasks/TaskColumn";
import TaskModal from "@/components/tasks/TaskModal";

const COLUMNS = [
  {
    id: "todo",
    title: "To Do",
    tag: "To Do",
    colBg: "bg-white shadow-[0_4px_24px_rgba(9,9,11,0.05)]",
    tagClass: "bg-[#09090b] text-white",
    dropHighlight: "ring-2 ring-[#0057FF] bg-[#eff4ff]",
  },
  {
    id: "in_progress",
    title: "Dalam Proses",
    tag: "Dalam proses",
    colBg: "bg-white shadow-[0_4px_24px_rgba(9,9,11,0.05)]",
    tagClass: "bg-[#0057FF] text-white",
    dropHighlight: "ring-2 ring-[#0057FF] bg-[#eff4ff]",
  },
  {
    id: "done",
    title: "Selesai",
    tag: "Selesai",
    colBg: "bg-white shadow-[0_4px_24px_rgba(9,9,11,0.05)]",
    tagClass: "bg-[#2BFF75] text-[#09090b]",
    dropHighlight: "ring-2 ring-[#2BFF75] bg-[#eafff1]",
  },
];

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [dragOverColId, setDragOverColId] = useState(null);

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
      toast.error("Gagal memuat papan tugas");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return toast.error("Judul task tidak boleh kosong");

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
        toast.success("Task diperbarui");
      } else {
        const { error } = await supabase.from("notes").insert(payload);
        if (error) throw error;
        toast.success("Task baru ditambahkan");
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
    const target = tasks.find((t) => String(t.id) === String(id));
    if (target && target.status === newStatus) return;

    setTasks((prev) =>
      prev.map((t) => (String(t.id) === String(id) ? { ...t, status: newStatus } : t))
    );

    try {
      const { error } = await supabase
        .from("notes")
        .update({ status: newStatus })
        .eq("id", target ? target.id : id);
      if (error) throw error;
      toast.success("Status task dipindahkan", { id: `move-${id}` });
    } catch (err) {
      console.error("Error updating status:", err);
      toast.error("Gagal memindahkan task");
      fetchTasks();
    }
  };

  const deleteTask = (id) => {
    toast(
      (t) => (
        <div className="flex flex-col gap-2.5">
          <span className="font-medium text-xs text-white">Hapus task ini secara permanen?</span>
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
                  setTasks((prev) => prev.filter((item) => item.id !== id));
                  toast.success("Task dihapus");
                } catch (err) {
                  console.error("Error deleting task:", err);
                  toast.error("Gagal menghapus task");
                }
              }}
              className="px-2.5 py-1 bg-[#e11d48] text-white rounded-lg text-xs font-medium hover:bg-[#be123c] cursor-pointer transition-colors"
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
    setFormData(
      task
        ? { id: task.id, title: task.title, content: task.content || "", status: task.status || "todo" }
        : { id: null, title: "", content: "", status: defaultCol }
    );
    setIsModalOpen(true);
  };

  const handleDragStart = (e, taskId) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.setData("text/plain", String(taskId));
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e, colId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dragOverColId !== colId) setDragOverColId(colId);
  };

  const handleDragEnd = () => {
    setDragOverColId(null);
    setDraggedTaskId(null);
  };

  const handleDrop = (e, targetColId) => {
    e.preventDefault();
    setDragOverColId(null);
    const taskId = e.dataTransfer.getData("text/plain") || draggedTaskId;
    if (taskId) updateStatus(taskId, targetColId);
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
      (t) => t.title.toLowerCase().includes(q) || (t.content && t.content.toLowerCase().includes(q))
    );
  }, [tasks, searchQuery]);

  return (
    <div className="space-y-6 pb-28 md:pb-16">
      <TasksHeaderRow
        totalTasks={totalTasks}
        doneTasks={doneTasks}
        inProgressTasks={inProgressTasks}
        todoTasks={todoTasks}
        completionRate={completionRate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenNewTask={() => openModal()}
      />

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-6 h-6 animate-spin text-[#0057FF]" strokeWidth={1.75} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pb-4">
          {COLUMNS.map((col) => (
            <TaskColumn
              key={col.id}
              col={col}
              tasks={filteredTasks.filter((t) => t.status === col.id)}
              isTarget={dragOverColId === col.id}
              onDragOver={handleDragOver}
              onDragLeave={(e) => e.preventDefault()}
              onDrop={handleDrop}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              onOpenModal={openModal}
              onUpdateStatus={updateStatus}
              onDeleteTask={deleteTask}
            />
          ))}
        </div>
      )}

      <TaskModal
        isOpen={isModalOpen}
        columns={COLUMNS}
        formData={formData}
        isSubmitting={isSubmitting}
        onClose={() => setIsModalOpen(false)}
        onChange={(field, value) => setFormData((prev) => ({ ...prev, [field]: value }))}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
