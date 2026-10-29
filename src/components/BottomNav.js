"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  CheckSquare,
  StickyNote,
} from "lucide-react";

export default function BottomNav() {
  const pathname = usePathname();

  const links = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Jurnal", href: "/daily-log", icon: BookOpen },
    { name: "Tasks", href: "/tasks", icon: CheckSquare },
    { name: "Catatan", href: "/notes", icon: StickyNote },
  ];

  return (
    <nav className="md:hidden fixed bottom-3 left-4 right-4 bg-white/90 backdrop-blur-xl border border-indigo-100/80 shadow-lg shadow-indigo-500/10 rounded-2xl flex justify-around items-center h-16 px-2 z-40">
      {links.map((link) => {
        const isActive =
          link.href === "/"
            ? pathname === "/"
            : pathname.startsWith(link.href);
        const Icon = link.icon;

        return (
          <Link
            key={link.name}
            href={link.href}
            className={`flex flex-col items-center justify-center flex-1 h-full py-1.5 transition-all ${
              isActive ? "text-indigo-600 font-bold scale-105" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <div
              className={`p-1.5 rounded-xl transition-all ${
                isActive
                  ? "bg-gradient-to-tr from-indigo-50 to-violet-100 text-indigo-600 shadow-xs"
                  : "text-slate-500"
              }`}
            >
              <Icon className="w-4 h-4" strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className="text-[10px] tracking-tight mt-0.5">
              {link.name}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
