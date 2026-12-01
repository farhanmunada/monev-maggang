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

  if (pathname === "/login") {
    return null;
  }

  const links = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Jurnal", href: "/daily-log", icon: BookOpen },
    { name: "Tasks", href: "/tasks", icon: CheckSquare },
    { name: "Catatan", href: "/notes", icon: StickyNote },
  ];

  return (
    <nav className="md:hidden fixed bottom-3 left-4 right-4 bg-white/95 backdrop-blur-sm shadow-[0_8px_28px_rgba(15,23,42,0.1)] rounded-2xl flex justify-around items-center h-15 px-2 z-40">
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
            className={`flex flex-col items-center justify-center flex-1 py-1.5 rounded-xl transition-colors duration-150 ${
              isActive ? "text-[#09090b] font-semibold" : "text-[#71717a] hover:text-[#09090b]"
            }`}
          >
            <div
              className={`px-3.5 py-1 rounded-xl transition-colors duration-150 ${
                isActive ? "bg-[#0057FF] text-white" : "text-[#71717a]"
              }`}
            >
              <Icon className="w-4 h-4" strokeWidth={1.5} />
            </div>
            <span className="text-[11px] leading-none mt-1">
              {link.name}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
