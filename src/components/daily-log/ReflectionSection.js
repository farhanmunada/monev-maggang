import { BookOpen, Wand2, AlertCircle, Loader2 } from "lucide-react";

export default function ReflectionSection({
  learning,
  obstacle,
  onChange,
  onGenerateLearning,
  isGeneratingLearning,
}) {
  return (
    <section className="grid grid-cols-1 gap-5">
      {/* Learning Reflection Card (White card + Neon Green icon + Black CTA button) */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-[0_4px_24px_rgba(9,9,11,0.05)] flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3 gap-2 flex-wrap">
            <label className="flex items-center gap-2.5 text-sm font-semibold text-[#09090b]">
              <span className="w-8 h-8 rounded-xl bg-[#2BFF75] text-[#09090b] flex items-center justify-center">
                <BookOpen className="w-4 h-4" strokeWidth={2} />
              </span>
              <span>Pembelajaran Hari Ini</span>
            </label>
            <button
              type="button"
              onClick={onGenerateLearning}
              disabled={isGeneratingLearning}
              className="flex items-center gap-1.5 h-8 px-3 text-xs font-semibold rounded-xl bg-[#09090b] hover:bg-[#18181b] text-white disabled:opacity-50 transition-colors duration-150 cursor-pointer"
              title="Rangkum pembelajaran dari daftar kegiatan menggunakan AI"
            >
              {isGeneratingLearning ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#2BFF75]" strokeWidth={1.75} />
              ) : (
                <Wand2 className="w-3.5 h-3.5 text-[#2BFF75]" strokeWidth={1.75} />
              )}
              <span>{isGeneratingLearning ? "Merangkum" : "Rangkum AI"}</span>
            </button>
          </div>
          <textarea
            name="learning"
            value={learning}
            onChange={onChange}
            rows={5}
            placeholder="Hal baru, konsep teknis, atau pengalaman yang didapat hari ini"
            className="w-full px-3.5 py-3 rounded-2xl bg-[#eff4ff]/50 text-[#09090b] placeholder:text-[#94a3b8] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#2BFF75] resize-none text-[13px] leading-relaxed transition-colors duration-150"
          />
        </div>
        <div className="flex justify-between items-center mt-3 text-xs text-[#71717a]">
          <span>Target minimal 100 karakter</span>
          <span
            className={`px-2.5 py-0.5 rounded-lg text-xs font-mono tabular-nums font-semibold ${
              learning.length >= 100
                ? "bg-[#2BFF75] text-[#09090b]"
                : "bg-[#eff4ff] text-[#0057FF]"
            }`}
          >
            {learning.length} karakter
          </span>
        </div>
      </div>

      {/* Obstacles / Blockers Card (White card + Electric Blue icon accent) */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-[0_4px_24px_rgba(9,9,11,0.05)] flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3 gap-2">
            <label className="flex items-center gap-2.5 text-sm font-semibold text-[#09090b]">
              <span className="w-8 h-8 rounded-xl bg-[#0057FF] text-white flex items-center justify-center">
                <AlertCircle className="w-4 h-4" strokeWidth={1.75} />
              </span>
              <span>Kendala dan Solusi</span>
            </label>
          </div>
          <textarea
            name="obstacle"
            value={obstacle}
            onChange={onChange}
            rows={5}
            placeholder="Kendala teknis atau hambatan koordinasi yang dihadapi (kosongkan jika lancar)"
            className="w-full px-3.5 py-3 rounded-2xl bg-[#eff4ff]/50 text-[#09090b] placeholder:text-[#94a3b8] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0057FF]/30 resize-none text-[13px] leading-relaxed transition-colors duration-150"
          />
        </div>
        <div className="mt-3 text-xs text-[#71717a]">
          Opsional: kosongkan jika pekerjaan berjalan lancar tanpa kendala
        </div>
      </div>
    </section>
  );
}
