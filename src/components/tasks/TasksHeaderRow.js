import { Plus, CheckSquare, X, Search } from "lucide-react";
import ThreeBentoObject from "@/components/ui/ThreeBentoObject";

export default function TasksHeaderRow({
  totalTasks,
  doneTasks,
  inProgressTasks,
  todoTasks,
  completionRate,
  searchQuery,
  onSearchChange,
  onOpenNewTask,
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <header className="lg:col-span-6 relative bg-[#0057FF] rounded-3xl p-6 sm:p-7 text-white flex flex-col justify-between gap-4 overflow-visible shadow-[0_14px_34px_rgba(0,87,255,0.24)] pr-24 sm:pr-44">
        <div className="space-y-3 relative z-10">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-[#2BFF75] text-[#09090b]">
              Papan Kerja
            </span>
            <span className="text-xs text-white/80">Manajemen tugas harian</span>
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Papan Tugas Harian
            </h1>
            <p className="text-sm text-white/85 mt-1 leading-relaxed max-w-md">
              Seret kartu antar kolom atau tambah prioritas kerja hari ini.
            </p>
          </div>
        </div>

        <div className="relative z-10 pt-1">
          <button
            type="button"
            onClick={onOpenNewTask}
            className="bg-[#2BFF75] hover:bg-[#19e862] text-[#09090b] text-[13px] h-10 px-4 rounded-xl font-semibold flex items-center gap-1.5 cursor-pointer w-fit transition-[background-color,transform] duration-150 active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" strokeWidth={2.25} />
            <span>Tambah Task</span>
          </button>
        </div>

        <div className="block absolute -right-2 -top-5 sm:top-auto sm:-bottom-5 sm:-right-4 lg:-right-5 lg:-bottom-6 z-20 pointer-events-none -rotate-[5deg]">
          <ThreeBentoObject variant="kanban" className="w-24 h-24 sm:w-40 sm:h-40 lg:w-44 lg:h-44" />
        </div>
      </header>

      <div className="lg:col-span-3 bg-[#2BFF75] text-[#09090b] rounded-3xl p-5 sm:p-6 shadow-[0_14px_34px_rgba(43,255,117,0.26)] flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-[#09090b] text-white">
              <CheckSquare className="w-3.5 h-3.5 text-[#2BFF75]" strokeWidth={1.75} />
              <span>Progres</span>
            </span>
            <span className="text-xs font-mono font-semibold tabular-nums text-[#09090b]/85">
              {doneTasks}/{totalTasks} selesai
            </span>
          </div>
          <p className="mt-3 text-4xl font-semibold font-mono tabular-nums leading-none">
            {completionRate}%
          </p>
        </div>

        <div className="space-y-3">
          <div className="w-full bg-white/60 rounded-full h-2 overflow-hidden">
            <div
              className="bg-[#09090b] h-full rounded-full transition-[width] duration-300"
              style={{ width: `${completionRate}%` }}
            />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap font-mono tabular-nums">
            <span className="inline-flex items-center px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-white text-[#09090b]">
              {todoTasks} To Do
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-[#0057FF] text-white">
              {inProgressTasks} Proses
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-[#09090b] text-[#2BFF75]">
              {doneTasks} Selesai
            </span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-3 bg-[#09090b] text-white rounded-3xl p-5 sm:p-6 shadow-[0_14px_34px_rgba(9,9,11,0.18)] flex flex-col justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-[#2BFF75] text-[#09090b] text-xs font-semibold">
            <Search className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Filter Task</span>
          </span>
          <p className="text-xs font-medium text-white/80 mt-2 leading-relaxed">
            Cari cepat berdasarkan judul atau deskripsi pekerjaan.
          </p>
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Cari judul atau deskripsi"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-white rounded-2xl text-[13px] text-[#09090b] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#2BFF75]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Hapus pencarian"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#71717a] hover:text-[#09090b] p-1 rounded-md cursor-pointer transition-colors duration-150"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
