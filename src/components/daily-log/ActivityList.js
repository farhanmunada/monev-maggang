import { Clock, Plus, Pencil, Trash2, Save, X } from "lucide-react";
import CustomSelect from "@/components/ui/CustomSelect";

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
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="w-9 h-9 rounded-xl bg-[#0057FF] text-white flex items-center justify-center">
            <Clock className="w-4 h-4" strokeWidth={1.75} />
          </div>
          <h2 className="text-sm sm:text-base font-semibold text-[#09090b]">
            Daftar Kegiatan Kerja
          </h2>
          <span className="px-2.5 py-0.5 rounded-lg text-xs font-mono tabular-nums bg-[#2BFF75] text-[#09090b] font-semibold">
            {activities.length}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto">
          <CustomSelect
            value=""
            onChange={(val) => {
              if (val) onSelectTemplate(val);
            }}
            options={QUICK_TEMPLATES}
            placeholder="Preset cepat"
            ariaLabel="Preset cepat kegiatan"
            className="flex-1 sm:flex-initial"
            triggerClassName="w-full sm:w-auto"
          />

          <button
            type="button"
            onClick={onToggleAdd}
            className="bg-[#0057FF] hover:bg-[#0046d5] text-white text-[13px] h-9 px-4 rounded-xl font-semibold flex items-center gap-1.5 cursor-pointer transition-[background-color,transform] duration-150 active:scale-[0.98]"
          >
            {isAddingActivity ? (
              <>
                <X className="w-4 h-4 text-white/90" strokeWidth={1.75} />
                <span>Tutup Form</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 text-white/90" strokeWidth={1.75} />
                <span>Tambah Kegiatan</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Activities List */}
      {activities.length === 0 ? (
        <div className="text-center py-10 px-4 text-[#475569] rounded-2xl text-xs space-y-3 bg-[#eff6ff]/45">
          <p className="font-medium text-sm text-[#0f172a]">
            Belum ada kegiatan tercatat untuk tanggal ini
          </p>
          <p className="text-[#64748b] text-xs">
            Klik Tambah Kegiatan atau pilih Preset cepat di kanan atas untuk mulai mencatat
          </p>
          <button
            type="button"
            onClick={onToggleAdd}
            className="text-white font-semibold text-xs bg-[#0057FF] hover:bg-[#0046d5] h-9 px-4 rounded-xl inline-flex items-center gap-1.5 cursor-pointer transition-colors duration-150"
          >
            <Plus className="w-4 h-4" strokeWidth={1.75} />
            <span>Catat Kegiatan</span>
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {activities.map((act) =>
            editingActivityId === act.id ? (
              <form
                key={act.id}
                onSubmit={onUpdateActivity}
                className="bg-[#eff6ff]/50 p-5 rounded-2xl space-y-3.5"
              >
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold text-xs text-[#09090b] flex items-center gap-1.5">
                    <Pencil className="w-3.5 h-3.5 text-[#0057FF]" strokeWidth={1.75} />
                    <span>Edit Kegiatan</span>
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="md:col-span-1">
                    <label className="block text-xs font-medium text-[#52525b] mb-1.5">
                      Waktu
                    </label>
                    <input
                      type="text"
                      placeholder="09:00 - 11:30"
                      value={editActivityForm.time_range}
                      onChange={(e) => onEditFormChange("time_range", e.target.value)}
                      className="w-full px-3 py-2 text-[13px] font-mono tabular-nums rounded-xl bg-white text-[#09090b] placeholder:text-[#94a3b8] shadow-[0_2px_8px_rgba(9,9,11,0.04)] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/30"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium text-[#52525b] mb-1.5">
                      Judul kegiatan
                    </label>
                    <input
                      type="text"
                      placeholder="Judul kegiatan"
                      required
                      value={editActivityForm.title}
                      onChange={(e) => onEditFormChange("title", e.target.value)}
                      className="w-full px-3 py-2 text-[13px] rounded-xl bg-white text-[#09090b] placeholder:text-[#94a3b8] shadow-[0_2px_8px_rgba(9,9,11,0.04)] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/30"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#52525b] mb-1.5">
                    Deskripsi / hasil
                  </label>
                  <textarea
                    placeholder="Deskripsi kegiatan"
                    rows={2}
                    value={editActivityForm.description}
                    onChange={(e) => onEditFormChange("description", e.target.value)}
                    className="w-full px-3 py-2 text-[13px] rounded-xl bg-white text-[#09090b] placeholder:text-[#94a3b8] shadow-[0_2px_8px_rgba(9,9,11,0.04)] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/30 resize-none leading-relaxed"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onCancelEdit}
                    className="px-3.5 h-8 text-xs text-[#52525b] hover:text-[#09090b] bg-white hover:bg-[#eff4ff] rounded-xl font-medium cursor-pointer transition-colors duration-150"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isUpdatingActivity}
                    className="px-3.5 h-8 text-xs bg-[#0057FF] hover:bg-[#0046d5] text-white rounded-xl font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-60 transition-colors duration-150"
                  >
                    <Save className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>{isUpdatingActivity ? "Menyimpan" : "Simpan Perubahan"}</span>
                  </button>
                </div>
              </form>
            ) : (
              <div
                key={act.id}
                className="flex flex-col md:flex-row gap-3 p-4 rounded-2xl bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:shadow-[0_6px_18px_rgba(37,99,235,0.08)] transition-shadow duration-150 relative group"
              >
                <div className="flex items-center gap-2 md:flex-col md:items-start shrink-0">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-xl text-xs font-mono tabular-nums font-semibold bg-[#0057FF] text-white">
                    {act.time_range || "Sepanjang hari"}
                  </span>
                </div>

                <div className="flex-1 pr-16 min-w-0">
                  <h4 className="font-semibold text-[#0f172a] text-sm leading-snug">
                    {act.title}
                  </h4>
                  {act.description && (
                    <p className="text-[13px] text-[#475569] mt-1 whitespace-pre-wrap leading-relaxed">
                      {act.description}
                    </p>
                  )}
                </div>

                <div className="absolute right-3 top-3 flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onStartEdit(act)}
                    className="p-1.5 text-[#71717a] hover:text-[#0057FF] hover:bg-[#eff4ff] rounded-xl transition-colors duration-150 cursor-pointer"
                    title="Edit kegiatan"
                    aria-label="Edit kegiatan"
                  >
                    <Pencil className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveActivity(act.id)}
                    className="p-1.5 text-[#64748b] hover:text-[#e11d48] hover:bg-[#fff1f2] rounded-xl transition-colors duration-150 cursor-pointer"
                    title="Hapus kegiatan"
                    aria-label="Hapus kegiatan"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} />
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
