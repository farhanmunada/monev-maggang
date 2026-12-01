import Link from "next/link";
import { CheckSquare, ArrowRight, CheckCircle2, Plus } from "lucide-react";

export default function ActiveTasksWidget({ tasks, loading, telemetry, onCompleteTask }) {
  const taskRate = telemetry?.tasks?.completionRate ?? 0;

  return (
    <div className="h-full bg-white rounded-3xl p-5 sm:p-6 shadow-[0_4px_24px_rgba(9,9,11,0.05)] flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#2BFF75] text-[#09090b] flex items-center justify-center">
              <CheckSquare className="w-4 h-4" strokeWidth={2} />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#09090b]">
                Task Prioritas
              </h2>
              <p className="text-xs text-[#71717a] tabular-nums">
                {taskRate}% selesai
              </p>
            </div>
          </div>
          <Link
            href="/tasks"
            className="text-xs font-semibold text-[#09090b] hover:bg-[#2BFF75] flex items-center gap-1 px-2.5 py-1.5 rounded-xl transition-colors duration-150"
          >
            <span>Kanban</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </Link>
        </div>

        {loading ? (
          <div className="space-y-2.5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-14 bg-[#eff4ff] rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-8 px-4 text-[#52525b] rounded-2xl text-xs bg-[#eff4ff]/50 flex flex-col items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#0057FF]" strokeWidth={1.75} />
            <p className="font-medium text-[#09090b]">Tidak ada task prioritas aktif</p>
            <Link
              href="/tasks"
              className="mt-1 inline-flex items-center gap-1.5 h-8 px-3 rounded-xl bg-[#2BFF75] hover:bg-[#19e862] text-[#09090b] text-xs font-semibold transition-colors duration-150"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2} />
              <span>Buat Task Baru</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-3 rounded-2xl hover:bg-[#eff4ff]/70 transition-colors duration-150"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => onCompleteTask(task.id)}
                    className="w-6 h-6 rounded-lg bg-[#eff4ff] hover:bg-[#2BFF75] flex items-center justify-center cursor-pointer transition-colors duration-150 shrink-0 group/check"
                    title="Tandai selesai"
                    aria-label={`Tandai ${task.title} selesai`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0057FF] group-hover/check:text-[#09090b] transition-colors duration-150" strokeWidth={1.75} />
                  </button>
                  <div className="min-w-0">
                    <p className="font-medium text-[13px] text-[#09090b] truncate">
                      {task.title}
                    </p>
                    {task.content && (
                      <p className="text-xs text-[#71717a] truncate mt-0.5">
                        {task.content}
                      </p>
                    )}
                  </div>
                </div>

                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-lg ml-2 shrink-0 ${
                    task.status === "in_progress"
                      ? "bg-[#0057FF] text-white"
                      : "bg-[#09090b] text-[#2BFF75]"
                  }`}
                >
                  {task.status === "in_progress" ? "Proses" : "To Do"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
