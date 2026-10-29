import Link from "next/link";
import { CheckSquare, ArrowRight, CheckCircle2, Plus, Sparkles } from "lucide-react";

export default function ActiveTasksWidget({ tasks, loading, onCompleteTask }) {
  return (
    <div className="bg-white/95 border border-indigo-100/80 rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-md transition-all">
      <div>
        <div className="flex justify-between items-center mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100 shadow-2xs">
              <CheckSquare className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                Task Prioritas
              </h2>
              <p className="text-xs text-slate-500">Tugas aktif yang perlu diselesaikan</p>
            </div>
          </div>
          <Link
            href="/tasks"
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-indigo-50 transition-colors"
          >
            <span>Papan Kanban</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-slate-100 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-10 px-4 text-slate-500 border border-dashed border-amber-200/80 rounded-2xl text-xs bg-amber-50/20 flex flex-col items-center justify-center gap-2.5">
            <Sparkles className="w-6 h-6 text-amber-500" />
            <p className="font-semibold text-slate-700">Semua task prioritas tuntas!</p>
            <Link
              href="/tasks"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold shadow-xs hover:brightness-105 transition-all"
            >
              <Plus className="w-3.5 h-3.5" /> Buat Task Baru
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-100 bg-white hover:border-amber-200 hover:shadow-sm hover:-translate-y-0.5 transition-all group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => onCompleteTask(task.id)}
                    className="w-6 h-6 rounded-lg border border-slate-300 hover:border-emerald-500 hover:bg-emerald-50 flex items-center justify-center cursor-pointer transition-colors flex-shrink-0 group/check"
                    title="Tandai Selesai"
                  >
                    <CheckCircle2 className="w-4 h-4 text-slate-300 group-hover/check:text-emerald-600 transition-colors" />
                  </button>
                  <div className="min-w-0">
                    <p className="font-semibold text-xs text-slate-900 truncate">
                      {task.title}
                    </p>
                    {task.content && (
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {task.content}
                      </p>
                    )}
                  </div>
                </div>

                <span
                  className={`text-[11px] font-bold px-3 py-1 rounded-full ml-2 flex-shrink-0 shadow-2xs ${
                    task.status === "in_progress"
                      ? "bg-indigo-50 text-indigo-700 border border-indigo-200/80"
                      : "bg-slate-100 text-slate-700 border border-slate-200"
                  }`}
                >
                  {task.status === "in_progress" ? "WIP" : "Todo"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
