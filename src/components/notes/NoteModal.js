import { X } from "lucide-react";

export default function NoteModal({ isOpen, onClose, formData, onChange, onSubmit, isSubmitting }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-[#1e293b]/30 backdrop-blur-xs flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-lg rounded-3xl shadow-[0_20px_50px_rgba(15,23,42,0.12)] flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-[#2BFF75] text-[#09090b] flex justify-between items-center">
          <h2 className="text-sm font-semibold text-[#09090b]">
            {formData.id ? "Edit Catatan" : "Tambah Catatan Baru"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal catatan"
            className="text-[#09090b]/80 hover:text-[#09090b] p-1.5 rounded-xl hover:bg-white/60 transition-colors duration-150 cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-5 overflow-y-auto flex-1 flex flex-col gap-4">
          <div>
            <label className="block text-xs font-medium text-[#52525b] mb-2">
              Kategori catatan
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {[
                { id: "keyword", label: "Keyword" },
                { id: "materi", label: "Materi" },
                { id: "meeting", label: "Meeting" },
                { id: "snippet", label: "Snippet" },
              ].map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => onChange("type", type.id)}
                  className={`h-9 px-3 rounded-xl text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                    formData.type === type.id
                      ? "bg-[#0057FF] text-white shadow-[0_4px_12px_rgba(0,87,255,0.22)]"
                      : "bg-white shadow-[0_2px_10px_rgba(9,9,11,0.05)] text-[#52525b] hover:text-[#0057FF]"
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#52525b] mb-1.5">Judul catatan</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => onChange("title", e.target.value)}
              placeholder="Rangkuman arsitektur database atau snippet fungsi auth"
              className="w-full bg-white shadow-[0_2px_10px_rgba(9,9,11,0.06)] rounded-xl px-3.5 py-2.5 text-[13px] text-[#09090b] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/30"
            />
          </div>

          <div className="flex-1 flex flex-col">
            <label className="block text-xs font-medium text-[#52525b] mb-1.5">Isi catatan</label>
            <textarea
              value={formData.content}
              onChange={(e) => onChange("content", e.target.value)}
              placeholder="Tuliskan rincian, instruksi, atau referensi"
              rows={6}
              className="w-full flex-1 bg-white shadow-[0_2px_10px_rgba(9,9,11,0.06)] rounded-xl px-3.5 py-2.5 text-[13px] text-[#09090b] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/30 resize-none leading-relaxed"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-10 rounded-xl bg-[#0057FF] hover:bg-[#0046d5] text-white font-semibold text-[13px] shadow-[0_6px_16px_rgba(0,87,255,0.24)] transition-[background-color,transform] duration-150 active:scale-[0.98] disabled:opacity-60 cursor-pointer mt-1"
          >
            {isSubmitting ? "Menyimpan" : "Simpan Catatan"}
          </button>
        </form>
      </div>
    </div>
  );
}
