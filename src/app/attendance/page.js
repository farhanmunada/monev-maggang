"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CalendarCheck2, Loader2 } from "lucide-react";

export default function AttendanceRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/daily-log?view=calendar");
  }, [router]);

  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center text-center p-6 space-y-3">
      <div className="w-10 h-10 rounded-xl bg-[#2BFF75] text-[#09090b] flex items-center justify-center shadow-[0_6px_16px_rgba(43,255,117,0.24)]">
        <CalendarCheck2 className="w-5 h-5" strokeWidth={1.5} />
      </div>
      <div>
        <h2 className="text-sm font-medium text-[#1e293b]">
          Mengalihkan ke Kalender Presensi
        </h2>
        <p className="text-xs text-[#64748b] mt-1">
          Modul presensi terintegrasi di halaman Jurnal dan Laporan
        </p>
      </div>
      <div className="pt-2">
        <Link
          href="/daily-log?view=calendar"
          className="inline-flex items-center gap-2 h-9 px-4 rounded-xl text-xs font-semibold bg-[#0057FF] hover:bg-[#0046d5] text-white shadow-[0_6px_16px_rgba(0,87,255,0.24)] transition-colors duration-150"
        >
          <Loader2 className="w-3.5 h-3.5 animate-spin" strokeWidth={1.5} />
          <span>Buka Kalender Presensi</span>
        </Link>
      </div>
    </div>
  );
}
