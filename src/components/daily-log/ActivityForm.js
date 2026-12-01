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
      className="bg-[#eff4ff]/60 p-5 rounded-2xl space-y-4 mt-4"
    >
      <div className="flex justify-between items-center">
        <h4 className="font-semibold text-sm text-[#09090b] flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#0057FF]" strokeWidth={1.75} />
          <span>Input Kegiatan Baru</span>
        </h4>
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-[#2BFF75] text-[#09090b]">
          Waktu otomatis
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="md:col-span-1">
          <label className="block text-xs font-medium text-[#52525b] mb-1.5">
            Waktu
          </label>
          <input
            type="text"
            placeholder="07:00 - 08:30"
            value={newActivity.time_range}
            onChange={(e) => onChange("time_range", e.target.value)}
            className="w-full px-3 py-2.5 text-[13px] font-mono tabular-nums rounded-xl bg-white text-[#09090b] placeholder:text-[#94a3b8] shadow-[0_2px_8px_rgba(9,9,11,0.04)] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/30"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-medium text-[#52525b] mb-1.5">
            Judul kegiatan
          </label>
          <input
            type="text"
            placeholder="Implementasi API auth atau maintenance hardware lab"
            required
            value={newActivity.title}
            onChange={(e) => onChange("title", e.target.value)}
            className="w-full px-3 py-2.5 text-[13px] rounded-xl bg-white text-[#09090b] placeholder:text-[#94a3b8] shadow-[0_2px_8px_rgba(9,9,11,0.04)] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/30"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#52525b] mb-1.5">
          Deskripsi / hasil
        </label>
        <textarea
          placeholder="Rincian teknis, hasil yang dikerjakan, atau tautan PR/commit"
          rows={3}
          value={newActivity.description}
          onChange={(e) => onChange("description", e.target.value)}
          className="w-full px-3 py-2.5 text-[13px] rounded-xl bg-white text-[#09090b] placeholder:text-[#94a3b8] shadow-[0_2px_8px_rgba(9,9,11,0.04)] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/30 resize-none leading-relaxed"
        />
      </div>

      <div className="flex justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 h-9 text-xs text-[#52525b] hover:text-[#09090b] bg-white hover:bg-[#eff4ff] rounded-xl font-medium cursor-pointer transition-colors duration-150"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={isSubmittingActivity}
          className="px-4 h-9 text-xs bg-[#0057FF] hover:bg-[#0046d5] text-white rounded-xl font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-60 transition-[background-color,transform] duration-150 active:scale-[0.98]"
        >
          <Check className="w-4 h-4 text-[#2BFF75]" strokeWidth={2} />
          <span>{isSubmittingActivity ? "Menyimpan" : "Tambahkan ke Jurnal"}</span>
        </button>
      </div>
    </form>
  );
}
