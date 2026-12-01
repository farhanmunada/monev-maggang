"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  CheckSquare,
  StickyNote,
  Plus,
  CalendarCheck2,
  LogOut,
} from "lucide-react";
import toast from "react-hot-toast";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  if (pathname === "/login") {
    return null;
  }

  const links = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Jurnal & Laporan", href: "/daily-log", icon: BookOpen },
    { name: "Tasks", href: "/tasks", icon: CheckSquare },
    { name: "Catatan", href: "/notes", icon: StickyNote },
  ];

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await fetch("/api/auth/logout", { method: "POST" });
      toast.success("Berhasil keluar");
      router.replace("/login");
      router.refresh();
    } catch {
      toast.error("Gagal keluar dari sesi");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-40 w-full bg-gradient-to-b from-white via-[#fcfdff]/95 to-[#f6f9ff]/85 backdrop-blur-md py-3">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-3">
          {/* Tile 1: Brand Bento Tile */}
          <div className="md:col-span-3 flex items-center justify-between md:justify-start">
            <Link
              href="/"
              className="inline-flex items-center gap-3 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-[0_4px_20px_rgba(9,9,11,0.06)] hover:shadow-[0_6px_24px_rgba(0,87,255,0.14)] transition-shadow duration-150"
            >
              <div className="w-8 h-8 rounded-xl overflow-hidden bg-[#eff4ff] flex items-center justify-center shrink-0">
                <Image
                  src="/favicon_io/android-chrome-192x192.png"
                  alt="WorkTrack Logo"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <span className="block font-semibold text-[15px] text-[#09090b] tracking-tight">
                  WorkTrack
                </span>
                <span className="hidden sm:block text-[11px] font-medium text-[#52525b]">
                  Jurnal &amp; Presensi
                </span>
              </div>
            </Link>

            {/* Mobile right quick status + logout */}
            <div className="flex md:hidden items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2BFF75] text-[#09090b] text-xs font-semibold shadow-[0_4px_12px_rgba(43,255,117,0.28)]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#09090b]" />
                <span>Live</span>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                aria-label="Keluar"
                title="Keluar"
                className="w-9 h-9 rounded-xl bg-[#09090b] text-white hover:bg-[#18181b] shadow-[0_4px_14px_rgba(9,9,11,0.14)] flex items-center justify-center cursor-pointer disabled:opacity-50"
              >
                <LogOut className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Tile 2: Center Navigation Bento Dock */}
          <div className="hidden md:flex md:col-span-6 justify-center">
            <nav
              aria-label="Navigasi utama"
              className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-md p-1.5 rounded-2xl shadow-[0_4px_24px_rgba(9,9,11,0.06)]"
            >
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
                    className={`flex items-center gap-2 h-9 px-3.5 lg:px-4 rounded-xl text-[13px] font-semibold transition-colors duration-150 ${
                      isActive
                        ? "bg-[#0057FF] text-white shadow-[0_4px_14px_rgba(0,87,255,0.28)]"
                        : "text-[#3f3f46] hover:text-[#0057FF] hover:bg-[#eff4ff]"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${isActive ? "text-[#2BFF75]" : "text-[#71717a]"}`}
                      strokeWidth={1.75}
                    />
                    <span className="whitespace-nowrap">{link.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Tile 3: Right Bento Utility Tiles (Neon Green + Black CTA/Text + Electric Blue) */}
          <div className="hidden md:flex md:col-span-3 items-center justify-end gap-2">
            <Link
              href="/daily-log?view=calendar"
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-2xl bg-[#2BFF75] hover:bg-[#19e862] text-[#09090b] text-xs font-semibold shadow-[0_4px_16px_rgba(43,255,117,0.28)] transition-colors duration-150 whitespace-nowrap"
              title="Buka Kalender Presensi"
            >
              <CalendarCheck2 className="w-3.5 h-3.5 shrink-0 text-[#09090b]" strokeWidth={2} />
              <span>Presensi</span>
            </Link>

            <Link
              href="/daily-log"
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-2xl bg-[#09090b] hover:bg-[#18181b] text-white text-xs font-semibold shadow-[0_4px_16px_rgba(9,9,11,0.18)] transition-colors duration-150 whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5 shrink-0 text-[#2BFF75]" strokeWidth={2.25} />
              <span>Isi Jurnal</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              aria-label="Keluar dari sesi"
              title="Keluar"
              className="w-10 h-10 rounded-2xl bg-white hover:bg-[#fff1f2] text-[#52525b] hover:text-[#e11d48] shadow-[0_4px_16px_rgba(9,9,11,0.06)] flex items-center justify-center transition-colors duration-150 cursor-pointer disabled:opacity-50 shrink-0"
            >
              <LogOut className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
