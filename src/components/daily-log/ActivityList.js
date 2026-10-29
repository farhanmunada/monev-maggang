import { Clock, Plus, Pencil, Trash2, Save, Sparkles, X } from "lucide-react";

const QUICK_TEMPLATES = [
  "Implementasi Fitur",
  "Bug Fixing & Debugging",
  "Maintenance & Perawatan Hardware",
  "Pengecekan Jaringan & Server",
  "Daily Standup / Meeting",
  "Code Review",
  "Dokumentasi Teknis",
  "Riset & Belajar Konsep Baru",
];

export default function ActivityList({
  activities,
  editingActivityId,
  editActivityForm,
  isUpdatingActivity,
  onStartEdit,
  onCancelEdit,
  onUpdateActivity,
  onEditFormChange,
  onRemoveActivity,
  onToggleAdd,
  onSelectTemplate,
  isAddingActivity,
}) {
  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/70 shadow-2xs">
            Aktivitas
          </span>
          <h2 className="text-sm md:text-base font-extrabold text-slate-900 flex items-center gap-2">
            <Clock className="w-4 h-4 text-indigo-600" />
            <span>Daftar Kegiatan Kerja</span>
          </h2>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-slate-100 text-slate-700 border border-slate-200 shadow-2xs">
            {activities.length}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleAdd}
          className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-xs px-4 py-2 rounded-full font-bold shadow-sm shadow-indigo-500/20 flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
        >
          {isAddingActivity ? (
            <>
              <X className="w-3.5 h-3.5" />
              <span>Tutup Form</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Kegiatan</span>
            </>
          )}
        </button>
      </div>

      {/* Quick Category Templates (Playful Pill Tags) */}
      <div className="flex items-center gap-2 flex-wrap pt-1 pb-1">
        <span className="text-xs font-bold text-slate-500 mr-1 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
          <span>Preset Cepat:</span>
        </span>
        {QUICK_TEMPLATES.map((tpl) => (
          <button
            key={tpl}
            type="button"
            onClick={() => onSelectTemplate(tpl)}
            className="text-xs font-semibold px-3 py-1 rounded-full bg-white hover:bg-indigo-50/80 hover:text-indigo-700 hover:border-indigo-200 text-slate-600 border border-slate-200 shadow-2xs transition-all cursor-pointer hover:scale-105 active:scale-95"
          >
            + {tpl}
          </button>
        ))}
      </div>

      {/* Activities Timeline / Cards */}
      {activities.length === 0 ? (
        <div className="text-center py-12 px-4 text-slate-500 border border-dashed border-indigo-200/80 rounded-3xl text-xs space-y-3 bg-white/70">
          <p className="font-semibold text-xs sm:text-sm text-slate-700">Belum ada kegiatan tercatat untuk tanggal ini</p>
          <p className="text-slate-400 text-xs">Klik tombol di bawah atau pilih preset cepat di atas untuk mulai mencatat</p>
          <button
            type="button"
            onClick={onToggleAdd}
            className="text-white font-bold text-xs bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 px-4 py-2 rounded-full shadow-sm shadow-indigo-500/20 inline-flex items-center gap-2 cursor-pointer transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Catat Kegiatan Sekarang</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {activities.map((act) =>
            editingActivityId === act.id ? (
              <form
                key={act.id}
                onSubmit={onUpdateActivity}
                className="bg-white/95 p-5 md:p-6 rounded-3xl border border-indigo-200 shadow-md space-y-3.5 animate-in fade-in zoom-in-98 duration-150"
              >
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                    <Pencil className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Edit Kegiatan</span>
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  <div className="md:col-span-1">
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Waktu
                    </label>
                    <input
                      type="text"
                      placeholder="Misal: 14:30 atau 09:00 - 11:30"
                      value={editActivityForm.time_range}
                      onChange={(e) => onEditFormChange("time_range", e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Judul Kegiatan
                    </label>
                    <input
                      type="text"
                      placeholder="Judul Kegiatan"
                      required
                      value={editActivityForm.title}
                      onChange={(e) => onEditFormChange("title", e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Deskripsi / Deliverable
                  </label>
                  <textarea
                    placeholder="Deskripsi kegiatan..."
                    rows={2}
                    value={editActivityForm.description}
                    onChange={(e) => onEditFormChange("description", e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 resize-none leading-relaxed"
                  />
                </div>

                <div className="flex justify-end gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={onCancelEdit}
                    className="px-4 py-2 text-xs text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-slate-50 rounded-full font-semibold cursor-pointer transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isUpdatingActivity}
                    className="px-5 py-2 text-xs bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white rounded-full font-bold shadow-sm shadow-indigo-500/20 flex items-center gap-2 cursor-pointer disabled:opacity-60 transition-all active:scale-95"
                  >
                    <Save className="w-3.5 h-3.5" />
                    {isUpdatingActivity ? "Menyimpan..." : "Simpan Perubahan"}
                  </button>
                </div>
              </form>
            ) : (
              <div
                key={act.id}
                className="flex flex-col md:flex-row gap-3.5 p-4 sm:p-5 border border-indigo-100/70 rounded-2xl bg-white shadow-2xs hover:border-indigo-200 hover:shadow-sm hover:-translate-y-0.5 transition-all relative group"
              >
                <div className="flex items-center gap-2 md:flex-col md:items-start flex-shrink-0">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-indigo-50/80 text-indigo-700 border border-indigo-200/60 shadow-2xs">
                    {act.time_range || "Sepanjang Hari"}
                  </span>
                </div>

                <div className="flex-1 pr-16 min-w-0">
                  <h4 className="font-bold text-slate-900 text-xs md:text-sm leading-snug">
                    {act.title}
                  </h4>
                  {act.description && (
                    <p className="text-xs text-slate-600 mt-1.5 whitespace-pre-wrap leading-relaxed">
                      {act.description}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="absolute right-3.5 top-3.5 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onStartEdit(act)}
                    className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors cursor-pointer"
                    title="Edit kegiatan"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveActivity(act.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                    title="Hapus kegiatan"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
