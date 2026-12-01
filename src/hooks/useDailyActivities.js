"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";
import { getCurrentTimeStr } from "@/lib/date";

/**
 * Manages CRUD and template actions for daily log activity items.
 */
export function useDailyActivities({ ensureDailyLogExists, setActivities }) {
  const [isAddingActivity, setIsAddingActivity] = useState(false);
  const [isSubmittingActivity, setIsSubmittingActivity] = useState(false);
  const [newActivity, setNewActivity] = useState({ time_range: "", title: "", description: "" });
  const [editingActivityId, setEditingActivityId] = useState(null);
  const [editActivityForm, setEditActivityForm] = useState({ time_range: "", title: "", description: "" });
  const [isUpdatingActivity, setIsUpdatingActivity] = useState(false);

  const resetActivityForms = () => {
    setIsAddingActivity(false);
    setEditingActivityId(null);
  };

  const addActivity = async (e) => {
    e.preventDefault();
    if (!newActivity.title.trim()) return toast.error("Judul kegiatan tidak boleh kosong");

    try {
      setIsSubmittingActivity(true);
      const currentLogId = await ensureDailyLogExists();
      const { data: insertedAct, error } = await supabase
        .from("activities")
        .insert([
          {
            daily_log_id: currentLogId,
            time_range: newActivity.time_range || getCurrentTimeStr(),
            title: newActivity.title.trim(),
            description: newActivity.description,
          },
        ])
        .select()
        .single();

      if (error) throw error;
      setActivities((prev) => [...prev, insertedAct]);
      setNewActivity({ time_range: getCurrentTimeStr(), title: "", description: "" });
      setIsAddingActivity(false);
      toast.success("Kegiatan berhasil dicatat");
    } catch (err) {
      console.error("Gagal menambahkan kegiatan:", err);
      toast.error("Gagal menambahkan kegiatan: " + err.message);
    } finally {
      setIsSubmittingActivity(false);
    }
  };

  const handleStartEdit = (act) => {
    setEditingActivityId(act.id);
    setEditActivityForm({
      time_range: act.time_range || "",
      title: act.title || "",
      description: act.description || "",
    });
    setIsAddingActivity(false);
  };

  const handleCancelEdit = () => {
    setEditingActivityId(null);
    setEditActivityForm({ time_range: "", title: "", description: "" });
  };

  const handleUpdateActivity = async (e) => {
    if (e) e.preventDefault();
    if (!editActivityForm.title.trim()) return toast.error("Judul kegiatan wajib diisi");

    try {
      setIsUpdatingActivity(true);
      const updatePayload = {
        time_range: editActivityForm.time_range,
        title: editActivityForm.title.trim(),
        description: editActivityForm.description,
      };

      const { data, error } = await supabase
        .from("activities")
        .update(updatePayload)
        .eq("id", editingActivityId)
        .select()
        .single();

      if (error) throw error;
      setActivities((prev) =>
        prev.map((a) => (a.id === editingActivityId ? data || { ...a, ...updatePayload } : a))
      );
      handleCancelEdit();
      toast.success("Kegiatan diperbarui");
    } catch (err) {
      console.error("Gagal memperbarui kegiatan:", err);
      toast.error("Gagal memperbarui kegiatan: " + err.message);
    } finally {
      setIsUpdatingActivity(false);
    }
  };

  const removeActivity = (actId) => {
    toast(
      (t) => (
        <div className="flex flex-col gap-2.5">
          <span className="font-medium text-xs text-white">Hapus kegiatan ini dari catatan?</span>
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={() => toast.dismiss(t.id)}
              className="px-2.5 py-1 bg-white/15 text-white rounded-lg text-xs hover:bg-white/25 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={async () => {
                toast.dismiss(t.id);
                try {
                  const { error } = await supabase.from("activities").delete().eq("id", actId);
                  if (error) throw error;
                  setActivities((prev) => prev.filter((a) => a.id !== actId));
                  toast.success("Kegiatan dihapus");
                } catch (err) {
                  console.error("Gagal menghapus:", err);
                  toast.error("Gagal menghapus kegiatan: " + err.message);
                }
              }}
              className="px-2.5 py-1 bg-[#e11d48] text-white rounded-lg text-xs font-medium hover:bg-[#be123c] cursor-pointer"
            >
              Hapus
            </button>
          </div>
        </div>
      ),
      { duration: Infinity }
    );
  };

  const handleSelectTemplate = (tpl) => {
    setNewActivity({ time_range: getCurrentTimeStr(), title: tpl, description: "" });
    setIsAddingActivity(true);
    setEditingActivityId(null);
  };

  const handleToggleAddActivity = () => {
    const nextState = !isAddingActivity;
    setIsAddingActivity(nextState);
    setEditingActivityId(null);
    if (nextState) {
      setNewActivity({ time_range: getCurrentTimeStr(), title: "", description: "" });
    }
  };

  return {
    isAddingActivity,
    setIsAddingActivity,
    isSubmittingActivity,
    newActivity,
    setNewActivity,
    editingActivityId,
    editActivityForm,
    setEditActivityForm,
    isUpdatingActivity,
    resetActivityForms,
    addActivity,
    handleStartEdit,
    handleCancelEdit,
    handleUpdateActivity,
    removeActivity,
    handleSelectTemplate,
    handleToggleAddActivity,
  };
}
