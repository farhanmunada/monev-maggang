"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  LayoutDashboard,
  BookOpen,
  CheckSquare,
  StickyNote,
  Sparkles,
} from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Jurnal & Laporan", href: "/daily-log", icon: BookOpen },
    { name: "Tasks", href: "/tasks", icon: CheckSquare },
    { name: "Catatan", href: "/notes", icon: StickyNote },
  ];

  return (
    <header className="sticky top-0 left-0 right-0 z-40 w-full bg-white/75 backdrop-blur-xl border-b border-indigo-100/60 py-3 transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left: Brand */}
        <div className="flex-1 flex items-center justify-start">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl overflow-hidden border border-indigo-200/80 bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center p-1.5 shadow-sm shadow-indigo-500/20 group-hover:scale-105 group-hover:shadow-indigo-500/30 transition-all">
              <Image
                src="/icon.png"
                alt="WorkTrack Logo"
                width={24}
                height={24}
                className="object-contain brightness-0 invert"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 bg-clip-text text-transparent tracking-tight">
                WorkTrack
              </span>
              <span className="bg-gradient-to-r from-indigo-50 to-violet-50 text-indigo-700 border border-indigo-200/60 hidden sm:inline-flex text-[11px] font-semibold px-2 py-0.5 rounded-full shadow-2xs">
                v2.0
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Desktop Navigation Links (Rounded Pill Floating Bar) */}
        <div className="hidden md:flex flex-2 justify-center">
          <nav className="flex items-center gap-1.5 bg-slate-100/80 p-1 rounded-full border border-slate-200/70 shadow-xs">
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
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-white text-indigo-600 shadow-sm shadow-indigo-100/80 border border-indigo-100"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${isActive ? "text-indigo-600" : "text-slate-500"}`}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: Cheerful Live Status Pill */}
        <div className="hidden md:flex flex-1 items-center justify-end gap-2.5">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50/80 border border-emerald-200/80 text-emerald-700 text-xs font-semibold shadow-2xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Online & Siap</span>
          </span>
        </div>
      </div>
    </header>
  );
}
