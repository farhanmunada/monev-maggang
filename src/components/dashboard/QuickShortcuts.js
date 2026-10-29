import Link from "next/link";
import { BookOpen, CalendarCheck2, Sparkles, CheckSquare, StickyNote, ArrowUpRight, Compass } from "lucide-react";

export default function QuickShortcuts() {
  const tools = [
    {
      title: "Jurnal Harian",
      desc: "Log aktivitas jam kerja & refleksi harian",
      href: "/daily-log",
      icon: BookOpen,
      gradient: "from-indigo-500 to-violet-600",
      bgHover: "hover:border-indigo-200 hover:shadow-indigo-500/10",
      pillColor: "text-indigo-600 bg-indigo-50",
    },
    {
      title: "Kalender Presensi",
      desc: "Rekap kehadiran bulanan & cetak laporan",
      href: "/daily-log?view=calendar",
      icon: CalendarCheck2,
      gradient: "from-emerald-500 to-teal-600",
      bgHover: "hover:border-emerald-200 hover:shadow-emerald-500/10",
      pillColor: "text-emerald-600 bg-emerald-50",
    },
    {
      title: "Laporan AI",
      desc: "Formulasi narasi formal instan",
      href: "/daily-log?action=report",
      icon: Sparkles,
      gradient: "from-violet-500 to-pink-500",
      bgHover: "hover:border-pink-200 hover:shadow-pink-500/10",
      pillColor: "text-pink-600 bg-pink-50",
    },
    {
      title: "Task Kanban",
      desc: "Kelola status eksekusi tugas harian",
      href: "/tasks",
      icon: CheckSquare,
      gradient: "from-amber-500 to-orange-500",
      bgHover: "hover:border-amber-200 hover:shadow-amber-500/10",
      pillColor: "text-amber-600 bg-amber-50",
    },
    {
      title: "Knowledge Vault",
      desc: "Arsip materi, meeting, & catatan",
      href: "/notes",
      icon: StickyNote,
      gradient: "from-sky-500 to-blue-600",
      bgHover: "hover:border-sky-200 hover:shadow-sky-500/10",
      pillColor: "text-sky-600 bg-sky-50",
    },
  ];

  return (
    <div className="bg-white/95 border border-indigo-100/80 rounded-3xl p-6 sm:p-7 shadow-xs hover:shadow-md transition-all">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100 shadow-2xs">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 tracking-tight">
              Pintasan Workspace
            </h2>
            <p className="text-xs text-slate-500">Akses cepat seluruh modul aplikasi</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link
              key={tool.title}
              href={tool.href}
              className={`p-4 rounded-2xl border border-slate-100 bg-white ${tool.bgHover} flex flex-col justify-between group transition-all duration-200 hover:-translate-y-1 hover:shadow-md cursor-pointer`}
            >
              <div className="flex items-center justify-between mb-3.5">
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${tool.gradient} text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform`}>
                  <Icon className="w-4 h-4" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {tool.title}
                </h3>
                <p className="text-[11px] text-slate-500 mt-1 leading-snug line-clamp-2">
                  {tool.desc}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
