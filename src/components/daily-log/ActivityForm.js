import { Clock, Check } from "lucide-react";

export default function ActivityForm({
  isOpen,
  newActivity,
  isSubmittingActivity,
  onChange,
  onSubmit,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <form
      onSubmit={onSubmit}
      className="bg-white/95 p-5 md:p-6 rounded-3xl border border-indigo-100/90 shadow-md shadow-indigo-500/5 space-y-4 mt-4 animate-in fade-in zoom-in-98 duration-150"
    >
      <div className="flex justify-between items-center">
        <h4 className="font-bold text-xs sm:text-sm text-slate-900 flex items-center gap-2">
          <Clock className="w-4 h-4 text-indigo-600" />
          <span>Input Kegiatan Baru</span>
        </h4>
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/80">
          Waktu Otomatis
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        <div className="md:col-span-1">
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Waktu
          </label>
          <input
            type="text"
            placeholder="Misal: 07:00 - 08:30"
            value={newActivity.time_range}
            onChange={(e) => onChange("time_range", e.target.value)}
            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Judul Kegiatan
          </label>
          <input
            type="text"
            placeholder="Misal: Implementasi API auth, maintenance hardware lab"
            required
            value={newActivity.title}
            onChange={(e) => onChange("title", e.target.value)}
            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
          Deskripsi / Deliverable
        </label>
        <textarea
          placeholder="Rincian teknis, deliverable yang dihasilkan, atau link PR/commit..."
          rows={3}
          value={newActivity.description}
          onChange={(e) => onChange("description", e.target.value)}
          className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 resize-none leading-relaxed"
        />
      </div>

      <div className="flex justify-end gap-2.5 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-xs text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-slate-50 rounded-full font-semibold cursor-pointer transition-colors"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={isSubmittingActivity}
          className="px-5 py-2 text-xs bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white rounded-full font-bold shadow-sm shadow-indigo-500/20 flex items-center gap-2 cursor-pointer disabled:opacity-60 transition-all active:scale-95"
        >
          <Check className="w-4 h-4" />
          {isSubmittingActivity ? "Menyimpan..." : "Tambahkan ke Jurnal"}
        </button>
      </div>
    </form>
  );
}
