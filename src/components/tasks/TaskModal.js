import { X } from "lucide-react";

export default function TaskModal({
  isOpen,
  columns,
  formData,
  isSubmitting,
  onClose,
  onChange,
  onSubmit,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-[#09090b]/40 backdrop-blur-xs flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-md rounded-3xl shadow-[0_20px_50px_rgba(9,9,11,0.16)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-[#2BFF75] text-[#09090b] flex justify-between items-center">
          <h2 className="text-sm font-semibold text-[#09090b]">
            {formData.id ? "Edit Task" : "Tambah Task Baru"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal task"
            className="text-[#09090b]/80 hover:text-[#09090b] p-1.5 rounded-xl hover:bg-white/60 transition-colors duration-150 cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-5 flex flex-col gap-4">
          <div>
            <label className="block text-xs font-medium text-[#52525b] mb-2">
              Kolom status
            </label>
            <div className="grid grid-cols-3 gap-2">
              {columns.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => onChange("status", col.id)}
                  className={`h-9 px-3 rounded-xl text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                    formData.status === col.id
                      ? "bg-[#0057FF] text-white shadow-[0_4px_12px_rgba(0,87,255,0.22)]"
                      : "bg-white shadow-[0_2px_10px_rgba(9,9,11,0.05)] text-[#52525b] hover:text-[#0057FF]"
                  }`}
                >
                  {col.title}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#52525b] mb-1.5">
              Judul task
            </label>
            <input
              type="text"
              required
              autoFocus
              value={formData.title}
              onChange={(e) => onChange("title", e.target.value)}
              placeholder="Perbaiki tata letak responsif mobile"
              className="w-full bg-white shadow-[0_2px_10px_rgba(9,9,11,0.06)] rounded-xl px-3.5 py-2.5 text-[13px] text-[#09090b] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/30"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#52525b] mb-1.5">
              Deskripsi / catatan teknis
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => onChange("content", e.target.value)}
              placeholder="Rincian pekerjaan, link referensi, atau catatan"
              rows={3}
              className="w-full bg-white shadow-[0_2px_10px_rgba(9,9,11,0.06)] rounded-xl px-3.5 py-2.5 text-[13px] text-[#09090b] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/30 resize-none leading-relaxed"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-10 rounded-xl bg-[#0057FF] hover:bg-[#0046d5] text-white font-semibold text-[13px] shadow-[0_6px_16px_rgba(0,87,255,0.24)] transition-[background-color,transform] duration-150 active:scale-[0.98] disabled:opacity-60 cursor-pointer"
          >
            {isSubmitting ? "Menyimpan" : "Simpan Task"}
          </button>
        </form>
      </div>
    </div>
  );
}
