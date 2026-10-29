import { BookOpen, Sparkles, AlertCircle } from "lucide-react";

export default function ReflectionSection({
  learning,
  obstacle,
  onChange,
  onGenerateLearning,
  isGeneratingLearning,
}) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Learning Reflection Card */}
      <div className="bg-white/95 border border-indigo-100/90 rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-md transition-all">
        <div>
          <div className="flex items-center justify-between mb-3.5 gap-2 flex-wrap">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-violet-50 text-violet-700 border border-violet-200/70 shadow-2xs">
                Refleksi
              </span>
              <label className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-900">
                <BookOpen className="w-4 h-4 text-violet-600" />
                Pembelajaran Hari Ini
              </label>
            </div>
            <button
              type="button"
              onClick={onGenerateLearning}
              disabled={isGeneratingLearning}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-full bg-violet-50 hover:bg-violet-100/80 text-violet-700 border border-violet-200/80 disabled:opacity-50 transition-all cursor-pointer shadow-2xs"
              title="Rangkum refleksi dari daftar kegiatan menggunakan AI"
            >
              <Sparkles className={`w-3.5 h-3.5 text-violet-600 ${isGeneratingLearning ? "animate-spin" : ""}`} />
              <span>{isGeneratingLearning ? "Menganalisis..." : "Rangkum AI"}</span>
            </button>
          </div>
          <textarea
            name="learning"
            value={learning}
            onChange={onChange}
            rows={5}
            placeholder="Insight teknis, konsep arsitektur, atau pemahaman baru yang dipelajari hari ini..."
            className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 resize-none text-xs leading-relaxed"
          />
        </div>
        <div className="flex justify-between items-center mt-3.5 pt-3 border-t border-slate-100 text-xs text-slate-500 font-medium">
          <span>Target min. 80 karakter</span>
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold border shadow-2xs ${
              learning.length >= 80
                ? "bg-emerald-50 text-emerald-700 border-emerald-200/80"
                : "bg-slate-100 text-slate-600 border-slate-200"
            }`}
          >
            {learning.length} Karakter
          </span>
        </div>
      </div>

      {/* Obstacles / Blockers Card */}
      <div className="bg-white/95 border border-amber-100/90 rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-md transition-all">
        <div>
          <div className="flex items-center justify-between mb-3.5 gap-2">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200/70 shadow-2xs">
                Kendala
              </span>
              <label className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-900">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                Hambatan & Solusi
              </label>
            </div>
          </div>
          <textarea
            name="obstacle"
            value={obstacle}
            onChange={onChange}
            rows={5}
            placeholder="Kendala teknis, bug rumit, atau hambatan koordinasi yang dihadapi (kosongkan jika kegiatan lancar)..."
            className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/25 focus:border-amber-500 resize-none text-xs leading-relaxed"
          />
        </div>
        <div className="mt-3.5 pt-3 border-t border-slate-100 text-xs text-slate-400">
          Opsional: kosongkan jika aktivitas berjalan lancar tanpa kendala
        </div>
      </div>
    </section>
  );
}
