import { Copy, Check } from "lucide-react";

export default function AIReportResult({ aiReport, copiedKey, onCopy }) {
  const blocks = [
    { key: "act", label: "Uraian Kegiatan", badge: "bg-[#0057FF] text-white", text: aiReport.expandedActivities },
    { key: "learn", label: "Pembelajaran", badge: "bg-[#2BFF75] text-[#09090b]", text: aiReport.expandedLearning },
    { key: "obs", label: "Kendala dan Solusi", badge: "bg-[#09090b] text-white", text: aiReport.expandedObstacle },
  ];

  return (
    <div className="space-y-3">
      {blocks.map((block) => (
        <div
          key={block.key}
          className="bg-white rounded-2xl p-4 space-y-2 shadow-[0_2px_12px_rgba(9,9,11,0.05)]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold ${block.badge}`}>
                {block.label}
              </span>
              <span
                className={`px-2 py-0.5 rounded-md text-[11px] font-mono tabular-nums font-semibold ${
                  (block.text || "").length >= 100
                    ? "bg-[#2BFF75]/25 text-[#09090b]"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {(block.text || "").length} karakter
              </span>
            </div>
            <button
              type="button"
              onClick={() => onCopy(block.text, block.key)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#eff4ff] text-[#0057FF] hover:bg-[#0057FF] hover:text-white transition-colors duration-150 cursor-pointer"
            >
              {copiedKey === block.key ? (
                <Check className="w-3.5 h-3.5" strokeWidth={1.75} />
              ) : (
                <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
              )}
              <span>{copiedKey === block.key ? "Tersalin" : "Salin"}</span>
            </button>
          </div>
          <p className="text-[13px] text-[#09090b] leading-relaxed whitespace-pre-wrap">
            {block.text}
          </p>
        </div>
      ))}
    </div>
  );
}
