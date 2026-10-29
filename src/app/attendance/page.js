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
      <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-200 shadow-2xs">
        <CalendarCheck2 className="w-5 h-5 animate-pulse" />
      </div>
      <div>
        <h2 className="text-sm font-semibold text-slate-900">
          Mengalihkan ke Kalender Presensi Terpadu...
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Modul presensi kini terintegrasi langsung di menu Jurnal & Laporan.
        </p>
      </div>
      <div className="pt-2">
        <Link
          href="/daily-log?view=calendar"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 hover:bg-slate-800 text-white shadow-xs transition-colors"
        >
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          <span>Klik di sini jika tidak beralih otomatis</span>
        </Link>
      </div>
    </div>
  );
}
