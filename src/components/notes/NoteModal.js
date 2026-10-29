import { X } from "lucide-react";

export default function NoteModal({ isOpen, onClose, formData, onChange, onSubmit, isSubmitting }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl flex flex-col max-h-[90vh] border border-indigo-100 animate-in zoom-in-95 duration-150 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-indigo-50/50 to-violet-50/50">
          <h2 className="text-sm font-bold text-slate-900">
            {formData.id ? "Edit Catatan" : "Tambah Catatan Baru"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-6 overflow-y-auto flex-1 flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              Kategori Catatan
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {["keyword", "materi", "meeting", "snippet"].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => onChange("type", type)}
                  className={`py-2 px-3 rounded-full text-xs font-bold capitalize border transition-all cursor-pointer ${
                    formData.type === type
                      ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-transparent shadow-xs"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Judul Catatan</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => onChange("title", e.target.value)}
              placeholder="Misal: Rangkuman arsitektur database, snippet fungsi auth..."
              className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
            />
          </div>

          <div className="flex-1 flex flex-col">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Isi Catatan</label>
            <textarea
              value={formData.content}
              onChange={(e) => onChange("content", e.target.value)}
              placeholder="Tuliskan rincian, instruksi, rumus, atau link referensi di sini..."
              rows={6}
              className="w-full flex-1 bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 resize-none leading-relaxed"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold text-xs shadow-md shadow-indigo-500/25 transition-all active:scale-95 disabled:opacity-60 cursor-pointer mt-1"
          >
            {isSubmitting ? "Menyimpan..." : "Simpan Catatan"}
          </button>
        </form>
      </div>
    </div>
  );
}
