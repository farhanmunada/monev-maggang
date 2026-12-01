import { Coffee } from "lucide-react";

export default function SundayShieldBanner() {
  return (
    <div className="bg-[#eff4ff] rounded-2xl p-3.5 flex items-center justify-between gap-3 text-[#09090b] text-xs">
      <div className="flex items-center gap-2.5">
        <Coffee className="w-4 h-4 shrink-0 text-[#0057FF]" strokeWidth={1.75} />
        <span className="font-medium">
          Hari Minggu adalah libur mingguan. Pengisian jurnal bersifat opsional
        </span>
      </div>
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-[#0057FF] text-white shrink-0">
        Libur akhir pekan
      </span>
    </div>
  );
}
