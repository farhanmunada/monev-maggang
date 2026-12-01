import { Plus, Edit2, Trash2, CheckCircle2, Circle } from "lucide-react";

export default function TaskColumn({
  col,
  tasks,
  isTarget,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragStart,
  onDragEnd,
  onOpenModal,
  onUpdateStatus,
  onDeleteTask,
}) {
  return (
    <div
      onDragOver={(e) => onDragOver(e, col.id)}
      onDragLeave={onDragLeave}
      onDrop={(e) => onDrop(e, col.id)}
      className={`rounded-3xl flex flex-col transition-colors duration-150 overflow-hidden p-4 ${
        isTarget ? col.dropHighlight : col.colBg
      }`}
    >
      <div className="px-1.5 py-2 mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold ${col.tagClass}`}>
            {col.tag}
          </span>
          <span className="text-xs font-mono tabular-nums font-medium text-[#71717a]">
            {tasks.length}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOpenModal(null, col.id)}
          className="p-1.5 rounded-xl text-[#71717a] hover:text-[#0057FF] hover:bg-[#eff4ff] transition-colors duration-150 cursor-pointer"
          title={`Tambah task ke ${col.title}`}
          aria-label={`Tambah task ke ${col.title}`}
        >
          <Plus className="w-4 h-4" strokeWidth={1.75} />
        </button>
      </div>

      <div className="space-y-3 flex-1 min-h-[260px]">
        {tasks.length === 0 ? (
          <div className="rounded-2xl bg-[#f8fbff] p-6 text-center text-xs text-[#71717a] h-28 flex flex-col items-center justify-center">
            <p className="font-medium">Kosong</p>
            <button
              type="button"
              onClick={() => onOpenModal(null, col.id)}
              className="mt-2.5 text-xs font-semibold text-[#0057FF] hover:text-[#0046d5] flex items-center gap-1 cursor-pointer transition-colors duration-150"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Tambah task</span>
            </button>
          </div>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              draggable
              onDragStart={(e) => onDragStart(e, task.id)}
              onDragEnd={onDragEnd}
              className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(9,9,11,0.05)] hover:shadow-[0_6px_18px_rgba(0,87,255,0.10)] transition-shadow duration-150 group cursor-grab active:cursor-grabbing flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex items-start gap-2.5 flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateStatus(task.id, task.status === "done" ? "todo" : "done")
                    }
                    className="mt-0.5 text-[#a1a1aa] hover:text-[#0057FF] transition-colors duration-150 cursor-pointer shrink-0"
                    title={task.status === "done" ? "Kembalikan ke To Do" : "Tandai selesai"}
                    aria-label={task.status === "done" ? "Kembalikan ke To Do" : "Tandai selesai"}
                  >
                    {task.status === "done" ? (
                      <CheckCircle2 className="w-4 h-4 text-[#0057FF]" strokeWidth={2} />
                    ) : (
                      <Circle className="w-4 h-4 text-[#cbd5e1] hover:text-[#71717a]" strokeWidth={1.5} />
                    )}
                  </button>

                  <h4
                    className={`text-[13px] font-medium leading-snug line-clamp-2 ${
                      task.status === "done" ? "line-through text-[#94a3b8]" : "text-[#09090b]"
                    }`}
                  >
                    {task.title}
                  </h4>
                </div>

                <div className="flex items-center gap-0.5 shrink-0 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                  <button
                    type="button"
                    onClick={() => onOpenModal(task)}
                    className="p-1 text-[#71717a] hover:text-[#0057FF] hover:bg-[#eff4ff] rounded-lg cursor-pointer transition-colors duration-150"
                    title="Edit task"
                    aria-label="Edit task"
                  >
                    <Edit2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteTask(task.id)}
                    className="p-1 text-[#71717a] hover:text-[#e11d48] hover:bg-[#fff1f2] rounded-lg cursor-pointer transition-colors duration-150"
                    title="Hapus task"
                    aria-label="Hapus task"
                  >
                    <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              {task.content && (
                <p className="text-xs text-[#52525b] line-clamp-2 mb-2.5 leading-relaxed pl-6">
                  {task.content}
                </p>
              )}

              <div className="flex items-center justify-between pt-2 mt-auto pl-6 text-[11px]">
                <span className="text-[#a1a1aa] font-mono tabular-nums">
                  {new Date(task.created_at).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "short",
                  })}
                </span>

                <div className="flex gap-1">
                  {col.id !== "todo" && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(task.id, "todo")}
                      className="px-2.5 py-1 rounded-lg bg-[#09090b] hover:bg-[#18181b] text-white text-[11px] font-semibold cursor-pointer transition-colors duration-150"
                    >
                      To Do
                    </button>
                  )}
                  {col.id !== "in_progress" && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(task.id, "in_progress")}
                      className="px-2.5 py-1 rounded-lg bg-[#0057FF] hover:bg-[#0046d5] text-white text-[11px] font-semibold cursor-pointer transition-colors duration-150"
                    >
                      Proses
                    </button>
                  )}
                  {col.id !== "done" && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(task.id, "done")}
                      className="px-2.5 py-1 rounded-lg bg-[#2BFF75] hover:bg-[#19e862] text-[#09090b] text-[11px] font-semibold cursor-pointer transition-colors duration-150"
                    >
                      Selesai
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
