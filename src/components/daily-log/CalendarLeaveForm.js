import { Wand2, Loader2 } from "lucide-react";

export default function CalendarLeaveForm({
  leaveType,
  leaveReason,
  isSubmittingLeave,
  isGeneratingExcuse,
  onLeaveTypeChange,
  onLeaveReasonChange,
  onGenerateExcuse,
  onCancel,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-[#52525b] mb-1.5">
          Tipe ketidakhadiran
        </label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { value: "Izin", label: "Izin Resmi" },
            { value: "Sakit", label: "Kondisi Sakit" },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onLeaveTypeChange(opt.value)}
              className={`h-9 px-3 rounded-xl text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                leaveType === opt.value
                  ? "bg-[#0057FF] text-white"
                  : "bg-[#eff4ff] text-[#0057FF] hover:bg-[#dbeafe]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-medium text-[#52525b]">
            Alasan / keterangan
          </label>
          <button
            type="button"
            onClick={onGenerateExcuse}
            disabled={isGeneratingExcuse}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold text-[#09090b] bg-[#2BFF75] hover:bg-[#19e862] transition-colors duration-150 cursor-pointer"
          >
            {isGeneratingExcuse ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" strokeWidth={1.75} />
                <span>Memproses</span>
              </>
            ) : (
              <>
                <Wand2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Saran Alasan AI</span>
              </>
            )}
          </button>
        </div>

        <textarea
          rows={3}
          value={leaveReason}
          onChange={(e) => onLeaveReasonChange(e.target.value)}
          placeholder={`Jelaskan alasan ${leaveType.toLowerCase()} secara singkat`}
          className="w-full bg-[#f8fbff] rounded-xl p-3 text-[13px] text-[#09090b] placeholder:text-[#94a3b8] shadow-[0_2px_8px_rgba(9,9,11,0.04)] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0057FF]/30 resize-none leading-relaxed"
          required
        />
      </div>

      <div className="flex gap-2 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 h-9 rounded-xl bg-[#eff4ff] hover:bg-[#dbeafe] text-[#0057FF] font-semibold text-xs cursor-pointer transition-colors duration-150"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={isSubmittingLeave}
          className="flex-1 h-9 rounded-xl bg-[#0057FF] hover:bg-[#0046d5] text-white font-semibold text-xs cursor-pointer disabled:opacity-60 flex items-center justify-center gap-1.5 transition-colors duration-150"
        >
          {isSubmittingLeave ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" strokeWidth={1.75} />
              <span>Menyimpan</span>
            </>
          ) : (
            <span>Simpan {leaveType}</span>
          )}
        </button>
      </div>
    </form>
  );
}
