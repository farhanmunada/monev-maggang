import {
  Calendar as CalendarIcon,
  Clock,
  BookOpen,
  AlertCircle,
  X,
  Coins,
  ExternalLink,
  Plus,
} from "lucide-react";
import { formatIndonesianDate } from "@/lib/date";
import CalendarLeaveForm from "@/components/daily-log/CalendarLeaveForm";

function AttendanceBadge({ status }) {
  const badgeClass =
    status === "Hadir"
      ? "bg-[#2BFF75] text-[#09090b]"
      : status === "Izin"
      ? "bg-[#0057FF] text-white"
      : status === "Sakit"
      ? "bg-[#09090b] text-white"
      : "bg-[#e11d48] text-white";

  return (
    <span className={`px-2.5 py-0.5 rounded-lg text-xs font-semibold ${badgeClass}`}>
      {status}
    </span>
  );
}

export default function CalendarDayModal({
  selectedDateStr,
  todayStr,
  selectedLog,
  isLeaveModalMode,
  leaveType,
  leaveReason,
  isSubmittingLeave,
  isGeneratingExcuse,
  onClose,
  onOpenInEditor,
  onEnterLeaveMode,
  onExitLeaveMode,
  onLeaveTypeChange,
  onLeaveReasonChange,
  onGenerateExcuse,
  onSubmitLeave,
}) {
  if (!selectedDateStr) return null;

  return (
    <div
      className="fixed inset-0 bg-[#09090b]/40 backdrop-blur-xs flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-lg rounded-3xl shadow-[0_20px_50px_rgba(9,9,11,0.16)] flex flex-col max-h-[85vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-[#0057FF] text-white flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-white/80">
              Detail Jurnal dan Presensi
            </span>
            <h3 className="text-sm font-semibold mt-0.5">
              {formatIndonesianDate(selectedDateStr)}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail tanggal"
            className="text-white/80 hover:text-white p-1.5 rounded-xl hover:bg-white/15 transition-colors duration-150 cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {selectedDateStr.endsWith("-20") && (
            <div className="bg-[#2BFF75] rounded-2xl p-3.5 flex items-start gap-3 text-[#09090b]">
              <div className="p-2 bg-[#09090b] text-[#2BFF75] rounded-xl shrink-0">
                <Coins className="w-4 h-4" strokeWidth={1.75} />
              </div>
              <div className="text-xs space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Cutoff Periode dan Hari Gajian</span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-semibold bg-[#09090b] text-white">
                    Payroll Cutoff
                  </span>
                </div>
                <p className="text-xs text-[#09090b]/85 leading-relaxed">
                  Tanggal 20 menandai penutupan siklus evaluasi absensi bulanan.
                </p>
              </div>
            </div>
          )}

          {isLeaveModalMode ? (
            <CalendarLeaveForm
              leaveType={leaveType}
              leaveReason={leaveReason}
              isSubmittingLeave={isSubmittingLeave}
              isGeneratingExcuse={isGeneratingExcuse}
              onLeaveTypeChange={onLeaveTypeChange}
              onLeaveReasonChange={onLeaveReasonChange}
              onGenerateExcuse={onGenerateExcuse}
              onCancel={onExitLeaveMode}
              onSubmit={onSubmitLeave}
            />
          ) : selectedLog ? (
            <>
              <div className="flex items-center justify-between bg-[#f8fbff] p-3.5 rounded-2xl">
                <span className="text-xs font-medium text-[#52525b]">Status kehadiran</span>
                <div className="flex items-center gap-2">
                  <AttendanceBadge status={selectedLog.attendance} />
                  {(selectedLog.attendance === "Izin" || selectedLog.attendance === "Sakit") && (
                    <button
                      type="button"
                      onClick={() => onEnterLeaveMode(selectedLog.attendance, selectedLog.obstacle || "")}
                      className="px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-white text-[#0057FF] hover:bg-[#eff4ff] shadow-[0_1px_4px_rgba(9,9,11,0.06)] cursor-pointer transition-colors duration-150"
                    >
                      Ubah
                    </button>
                  )}
                </div>
              </div>

              {selectedLog.attendance === "Hadir" ? (
                <>
                  <div>
                    <h4 className="text-xs font-semibold text-[#09090b] mb-2 flex items-center gap-1.5 tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-[#0057FF]" strokeWidth={1.75} />
                      <span>Rincian Kegiatan ({selectedLog.activities ? selectedLog.activities.length : 0})</span>
                    </h4>
                    {!selectedLog.activities || selectedLog.activities.length === 0 ? (
                      <p className="text-xs text-[#71717a] bg-[#eff4ff]/50 p-3 rounded-xl text-center">
                        Tidak ada rincian kegiatan tercatat hari ini
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {selectedLog.activities.map((act) => (
                          <div
                            key={act.id}
                            className="p-3 bg-white shadow-[0_2px_10px_rgba(9,9,11,0.04)] rounded-2xl text-xs space-y-1"
                          >
                            <div className="flex items-center gap-2">
                              {act.time_range && (
                                <span className="text-[11px] bg-[#0057FF] text-white px-2 py-0.5 rounded-lg font-mono tabular-nums font-semibold">
                                  {act.time_range}
                                </span>
                              )}
                              <span className="font-semibold text-[#09090b]">{act.title}</span>
                            </div>
                            {act.description && (
                              <p className="text-xs text-[#52525b] leading-relaxed">{act.description}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="bg-[#eafff1] p-3.5 rounded-2xl">
                    <h5 className="text-xs font-semibold text-[#09090b] mb-1.5 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#09090b]" strokeWidth={1.75} />
                      <span>Pembelajaran</span>
                    </h5>
                    <p className="text-xs text-[#09090b] leading-relaxed whitespace-pre-wrap">
                      {selectedLog.learning || (
                        <span className="text-[#71717a]">Belum ada catatan pembelajaran</span>
                      )}
                    </p>
                  </div>

                  <div className="bg-[#eff4ff] p-3.5 rounded-2xl">
                    <h5 className="text-xs font-semibold text-[#0057FF] mb-1.5 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 text-[#0057FF]" strokeWidth={1.75} />
                      <span>Kendala</span>
                    </h5>
                    <p className="text-xs text-[#09090b] leading-relaxed whitespace-pre-wrap">
                      {selectedLog.obstacle || (
                        <span className="text-[#71717a]">Tidak ada kendala tercatat</span>
                      )}
                    </p>
                  </div>
                </>
              ) : (
                <div className="bg-[#f8fbff] p-4 rounded-2xl space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#09090b]">
                    <AlertCircle className="w-4 h-4 text-[#0057FF]" strokeWidth={1.75} />
                    <span>Keterangan Alasan {selectedLog.attendance}</span>
                  </div>
                  <p className="text-xs text-[#52525b] leading-relaxed whitespace-pre-wrap">
                    &ldquo;{selectedLog.obstacle || "Tidak ada rincian alasan tertulis"}&rdquo;
                  </p>
                  <p className="text-xs text-[#71717a] pt-1">
                    Dicatat melalui pengajuan status presensi.
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-8 space-y-3 bg-[#eff4ff]/60 rounded-2xl p-5">
              <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center mx-auto text-[#0057FF] shadow-[0_2px_8px_rgba(9,9,11,0.05)]">
                <CalendarIcon className="w-4 h-4" strokeWidth={1.75} />
              </div>
              <div>
                <h4 className="font-semibold text-[#09090b] text-sm">
                  {selectedDateStr < todayStr ? "Status: Alfa" : "Belum Ada Catatan"}
                </h4>
                <p className="text-xs text-[#71717a] mt-1 max-w-xs mx-auto leading-relaxed">
                  {selectedDateStr < todayStr
                    ? `Tidak ada catatan log maupun izin pada ${formatIndonesianDate(selectedDateStr)}.`
                    : `Pilih aksi presensi untuk ${formatIndonesianDate(selectedDateStr)}.`}
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenInEditor(selectedDateStr)}
                  className="bg-[#0057FF] hover:bg-[#0046d5] text-white h-9 px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 w-full sm:w-auto justify-center transition-colors duration-150 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Isi Jurnal (Hadir)</span>
                </button>

                <button
                  type="button"
                  onClick={() => onEnterLeaveMode("Izin", "")}
                  className="bg-[#2BFF75] hover:bg-[#19e862] text-[#09090b] h-9 px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 w-full sm:w-auto justify-center cursor-pointer transition-colors duration-150"
                >
                  <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Ajukan Izin / Sakit</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {selectedLog && !isLeaveModalMode && (
          <div className="px-5 py-3.5 bg-[#f8fbff] flex justify-end gap-2">
            <button
              type="button"
              onClick={() => onOpenInEditor(selectedDateStr)}
              className="bg-[#0057FF] hover:bg-[#0046d5] text-white h-9 px-3.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors duration-150 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Buka di Jurnal Harian</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
