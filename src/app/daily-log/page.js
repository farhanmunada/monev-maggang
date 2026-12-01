"use client";

import { Suspense } from "react";
import { Save, Check, Loader2, AlertCircle } from "lucide-react";
import { useDailyLog } from "@/hooks/useDailyLog";

import LogHeader from "@/components/daily-log/LogHeader";
import SundayShieldBanner from "@/components/daily-log/SundayShieldBanner";
import ActivityList from "@/components/daily-log/ActivityList";
import ActivityForm from "@/components/daily-log/ActivityForm";
import ReflectionSection from "@/components/daily-log/ReflectionSection";
import AttendanceCalendarView from "@/components/daily-log/AttendanceCalendarView";
import AIReportModal from "@/components/daily-log/AIReportModal";

function DailyLogContent() {
  const {
    selectedDate,
    setSelectedDate,
    activeView,
    setActiveView,
    isReportModalOpen,
    setIsReportModalOpen,
    isLoading,
    isSaving,
    isSubmittingActivity,
    isGeneratingLearning,
    logId,
    lastSavedAt,
    logData,
    setLogData,
    activities,
    isAddingActivity,
    setIsAddingActivity,
    newActivity,
    setNewActivity,
    editingActivityId,
    editActivityForm,
    setEditActivityForm,
    isUpdatingActivity,
    isSunday,
    isToday,
    formattedDate,
    handlePrevDay,
    handleNextDay,
    handleToday,
    handleLogChange,
    addActivity,
    handleStartEdit,
    handleCancelEdit,
    handleUpdateActivity,
    removeActivity,
    handleSelectTemplate,
    handleToggleAddActivity,
    handleGenerateLearning,
    handleSwitchToHadir,
    handleSaveAll,
  } = useDailyLog();

  if (isLoading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-xs text-[#71717a] gap-2">
        <Loader2 className="w-5 h-5 animate-spin text-[#0057FF]" strokeWidth={1.75} />
        <span>Memuat jurnal {formattedDate}</span>
      </div>
    );
  }

  return (
    <div className="space-y-5 pb-28 md:pb-16">
      <LogHeader
        selectedDate={selectedDate}
        formattedDate={formattedDate}
        attendance={logData.attendance}
        onAttendanceChange={(status) => setLogData((prev) => ({ ...prev, attendance: status }))}
        isSunday={isSunday}
        isToday={isToday}
        hasExistingLog={!!logId}
        onPrevDay={handlePrevDay}
        onNextDay={handleNextDay}
        onToday={handleToday}
        onDateChange={(newDate) => {
          setSelectedDate(newDate);
          setActiveView("editor");
        }}
        activeView={activeView}
        onViewChange={setActiveView}
        onOpenReportModal={() => setIsReportModalOpen(true)}
      />

      {activeView === "calendar" ? (
        <AttendanceCalendarView
          onSwitchToEditor={(dateStr) => {
            setSelectedDate(dateStr);
            setActiveView("editor");
          }}
        />
      ) : (
        <>
          {isSunday && <SundayShieldBanner />}

          {(logData.attendance === "Izin" || logData.attendance === "Sakit") && (
            <div className="bg-[#2BFF75] p-5 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[#09090b] shadow-[0_8px_24px_rgba(43,255,117,0.22)]">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-[#09090b] text-[#2BFF75]">
                  <AlertCircle className="w-4 h-4" strokeWidth={1.75} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-[#09090b] text-white">
                      Status: {logData.attendance}
                    </span>
                    <span className="text-xs text-[#09090b]/80 font-medium">Tercatat di presensi</span>
                  </div>
                  <p className="text-xs font-semibold text-[#09090b] leading-relaxed">
                    Alasan: &ldquo;{logData.obstacle || "Tidak ada rincian alasan tertulis"}&rdquo;
                  </p>
                  <p className="text-xs text-[#09090b]/75 mt-0.5">
                    Pengisian aktivitas tidak diwajibkan saat berstatus izin atau sakit.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSwitchToHadir}
                disabled={isSaving}
                className="bg-[#09090b] hover:bg-[#18181b] text-white text-xs h-9 px-4 rounded-xl font-semibold shrink-0 cursor-pointer transition-colors duration-150"
              >
                Ubah ke Hadir dan Isi Log
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start pb-4">
            <section className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 shadow-[0_4px_24px_rgba(9,9,11,0.05)]">
              <ActivityList
                activities={activities}
                editingActivityId={editingActivityId}
                editActivityForm={editActivityForm}
                isUpdatingActivity={isUpdatingActivity}
                onStartEdit={handleStartEdit}
                onCancelEdit={handleCancelEdit}
                onUpdateActivity={handleUpdateActivity}
                onEditFormChange={(key, val) => setEditActivityForm((prev) => ({ ...prev, [key]: val }))}
                onRemoveActivity={removeActivity}
                onSelectTemplate={handleSelectTemplate}
                onToggleAdd={handleToggleAddActivity}
                isAddingActivity={isAddingActivity}
              />

              <ActivityForm
                isOpen={isAddingActivity}
                newActivity={newActivity}
                isSubmittingActivity={isSubmittingActivity}
                onChange={(key, val) => setNewActivity((prev) => ({ ...prev, [key]: val }))}
                onSubmit={addActivity}
                onCancel={() => setIsAddingActivity(false)}
              />
            </section>

            <div className="lg:col-span-5">
              <ReflectionSection
                learning={logData.learning}
                obstacle={logData.obstacle}
                onChange={handleLogChange}
                onGenerateLearning={handleGenerateLearning}
                isGeneratingLearning={isGeneratingLearning}
              />
            </div>
          </div>

          <div className="sticky bottom-20 md:bottom-6 z-30 mt-6 mb-4 flex items-center justify-between bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-[0_8px_28px_rgba(9,9,11,0.09)]">
            <div className="text-xs text-[#52525b] hidden sm:flex items-center gap-2">
              {lastSavedAt ? (
                <span className="inline-flex items-center gap-1.5 text-[#09090b] bg-[#2BFF75] px-3 py-1 rounded-xl font-semibold font-mono tabular-nums">
                  <Check className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>Tersimpan pukul {lastSavedAt} WIB</span>
                </span>
              ) : (
                <span className="text-[#71717a] text-xs">Siap disimpan ke database</span>
              )}
            </div>

            <button
              type="button"
              onClick={handleSaveAll}
              disabled={isSaving}
              className="bg-[#0057FF] hover:bg-[#0046d5] text-white w-full sm:w-auto h-10 px-5 rounded-xl font-semibold text-[13px] flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer ml-auto transition-[background-color,transform] duration-150 active:scale-[0.98]"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                  <span>Menyimpan</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 text-white/90" strokeWidth={1.5} />
                  <span className="font-mono tabular-nums">Simpan Jurnal ({selectedDate})</span>
                </>
              )}
            </button>
          </div>
        </>
      )}

      <AIReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        defaultDate={selectedDate}
      />
    </div>
  );
}

export default function DailyLogPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[50vh] flex items-center justify-center text-xs text-[#71717a]">
          Memuat jurnal
        </div>
      }
    >
      <DailyLogContent />
    </Suspense>
  );
}
