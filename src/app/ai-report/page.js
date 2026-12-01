"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FileText, Loader2 } from "lucide-react";

export default function AIReportRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/daily-log?action=report");
  }, [router]);

  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center text-center p-6 space-y-3">
      <div className="w-10 h-10 rounded-xl bg-[#0057FF] text-white flex items-center justify-center shadow-[0_6px_16px_rgba(0,87,255,0.24)]">
        <FileText className="w-5 h-5" strokeWidth={1.5} />
      </div>
      <div>
        <h2 className="text-sm font-medium text-[#1e293b]">
          Mengalihkan ke Generator Laporan AI
        </h2>
        <p className="text-xs text-[#64748b] mt-1">
          Generator laporan dapat diakses langsung dari halaman Jurnal dan Laporan
        </p>
      </div>
      <div className="pt-2">
        <Link
          href="/daily-log?action=report"
          className="inline-flex items-center gap-2 h-9 px-4 rounded-xl text-xs font-semibold bg-[#0057FF] hover:bg-[#0046d5] text-white shadow-[0_6px_16px_rgba(0,87,255,0.24)] transition-colors duration-150"
        >
          <Loader2 className="w-3.5 h-3.5 animate-spin" strokeWidth={1.5} />
          <span>Buka Laporan AI</span>
        </Link>
      </div>
    </div>
  );
}
