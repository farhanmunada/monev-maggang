import { Coffee } from "lucide-react";

export default function SundayShieldBanner() {
  return (
    <div className="border border-slate-200 bg-slate-50 rounded-xl p-3.5 flex items-center justify-between gap-3 text-slate-800 text-xs shadow-xs">
      <div className="flex items-center gap-2.5">
        <Coffee className="w-4 h-4 flex-shrink-0 text-indigo-600" />
        <span className="font-medium">
          Hari Minggu: Libur resmi mingguan. Pengisian jurnal bersifat opsional.
        </span>
      </div>
      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200">
        Libur Akhir Pekan
      </span>
    </div>
  );
}
