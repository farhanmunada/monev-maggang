import { NextResponse } from "next/server";
import {
  DEFAULT_NO_OBSTACLE_FORMAL,
  MIN_FORMAL_CHARS,
  callGroqChat,
  ensureMinFormalLength,
  hasCasualMarkers,
  parseGroqJson,
  sanitizeFormalText,
} from "@/lib/ai";

const SYSTEM_PROMPT = `Anda adalah asisten penyusun narasi laporan kinerja resmi yang bertugas merangkum log aktivitas kerja menjadi laporan formal, baku, objektif, dan teknikal.

PEDOMAN PENULISAN MUTLAK:
1. GAYA BAHASA FORMAL & TEKNIKAL:
   - Gunakan Bahasa Indonesia baku dan terminologi teknis yang tepat sesuai konteks pekerjaan.
   - DILARANG KERAS memakai kata santai/naratif seperti: "hari ini", "kali ini", "pada hari ini", "sekarang", "ternyata", "cukup rapi", "cukup efisien", "seru", "lancar jaya", "belajar cara".
   - DILARANG KERAS memakai subjek orang pertama ("saya", "kami", "aku", "kita"), kata hubung kasual ("kemudian", "lalu", "setelah itu", "selanjutnya"), dan singkatan ("dll", "dsb", "yg", "dgn").
   - Tetap faktual terhadap catatan input; jangan mengarang pekerjaan fiktif.

2. STRUKTUR PER FIELD JSON:
   - expandedActivities: Awali dengan kata kerja aktif formal (contoh: "Melaksanakan...", "Mengimplementasikan...", "Melakukan konfigurasi dan pengujian...", "Menyusun dokumentasi..."). Rangkum aktivitas teknis secara runtut dan objektif.
   - expandedLearning: Awali dengan frasa kompetensi/teknis formal (contoh: "Pemahaman teknis mengenai...", "Penguasaan mekanisme...", "Peningkatan kapabilitas dalam...").
   - expandedObstacle: Paparkan hambatan teknis/operasional secara objektif. Apabila tidak ada kendala atau tertulis tidak ada, gunakan kalimat formal standar: "${DEFAULT_NO_OBSTACLE_FORMAL}"

3. KETENTUAN PANJANG KARAKTER (KETAT):
   - SETIAP FIELD (expandedActivities, expandedLearning, expandedObstacle) WAJIB memiliki panjang MINIMAL ${MIN_FORMAL_CHARS} karakter (DILARANG kurang dari ${MIN_FORMAL_CHARS} karakter).
   - Jaga agar ringkas, padat, dan tidak bertele-tele pada kisaran 110-185 karakter per field.

Keluarkan hasil HANYA dalam format JSON valid:
{
  "expandedActivities": "Uraian kegiatan formal dan teknikal (110-185 karakter)...",
  "expandedLearning": "Uraian pembelajaran teknis formal (110-185 karakter)...",
  "expandedObstacle": "Uraian kendala formal atau pernyataan tanpa kendala (110-185 karakter)..."
}`;

function normalizeReportPayload(rawResult, hasObstacleInput) {
  const expandedActivities = sanitizeFormalText(rawResult?.expandedActivities);
  const expandedLearning = sanitizeFormalText(rawResult?.expandedLearning);
  let expandedObstacle = sanitizeFormalText(rawResult?.expandedObstacle);

  if (!expandedObstacle || (!hasObstacleInput && expandedObstacle.length < MIN_FORMAL_CHARS)) {
    expandedObstacle = DEFAULT_NO_OBSTACLE_FORMAL;
  }

  return { expandedActivities, expandedLearning, expandedObstacle };
}

function needsReportRetry(report) {
  const fields = [report.expandedActivities, report.expandedLearning, report.expandedObstacle];
  return fields.some((value) => value.length < MIN_FORMAL_CHARS || hasCasualMarkers(value));
}

export async function POST(req) {
  try {
    const { activities, learning, obstacle } = await req.json();
    const groqApiKey = process.env.GROQ_API_KEY;

    if (!groqApiKey) {
      return NextResponse.json(
        { error: "GROQ_API_KEY tidak ditemukan di environment variables." },
        { status: 500 }
      );
    }

    const obstacleInput = (obstacle || "").trim();
    const hasObstacleInput =
      Boolean(obstacleInput) && !/^(?:tidak ada(?:\s+kendala(?:\s+berarti)?)?\.?|-)$/i.test(obstacleInput);

    const userMessage = `Susun ringkasan laporan kerja formal dan teknikal berdasarkan catatan berikut:
- Kegiatan Harian: ${activities}
- Pembelajaran: ${learning || "Belum ada catatan pembelajaran spesifik."}
- Kendala: ${obstacleInput || "Tidak ada."}

WAJIB: Setiap field JSON minimal ${MIN_FORMAL_CHARS} karakter (target 110-185 karakter), Bahasa Indonesia baku dan teknikal, tanpa kata "hari ini", "kali ini", "ternyata", "saya", "kami", "kemudian", atau "lalu".`;

    const rawFirst = await callGroqChat({
      apiKey: groqApiKey,
      systemPrompt: SYSTEM_PROMPT,
      userMessage,
      jsonMode: true,
    });

    let report = normalizeReportPayload(parseGroqJson(rawFirst), hasObstacleInput);

    if (needsReportRetry(report)) {
      const retryMessage = `Hasil JSON sebelumnya masih ada yang kurang dari ${MIN_FORMAL_CHARS} karakter atau mengandung diksi non-formal:
- expandedActivities (${report.expandedActivities.length} karakter): "${report.expandedActivities}"
- expandedLearning (${report.expandedLearning.length} karakter): "${report.expandedLearning}"
- expandedObstacle (${report.expandedObstacle.length} karakter): "${report.expandedObstacle}"

Data asli:
- Kegiatan Harian: ${activities}
- Pembelajaran: ${learning || "Belum ada catatan pembelajaran spesifik."}
- Kendala: ${obstacleInput || "Tidak ada."}

Perbaiki JSON agar SELURUH field 100% formal, teknikal, bebas kata kasual, dan masing-masing panjangnya 115-180 karakter (WAJIB >= ${MIN_FORMAL_CHARS} karakter).`;

      const rawRetry = await callGroqChat({
        apiKey: groqApiKey,
        systemPrompt: SYSTEM_PROMPT,
        userMessage: retryMessage,
        jsonMode: true,
      });

      const retried = normalizeReportPayload(parseGroqJson(rawRetry), hasObstacleInput);
      report = {
        expandedActivities: retried.expandedActivities || report.expandedActivities,
        expandedLearning: retried.expandedLearning || report.expandedLearning,
        expandedObstacle: retried.expandedObstacle || report.expandedObstacle,
      };
    }

    return NextResponse.json({
      expandedActivities: ensureMinFormalLength(
        report.expandedActivities,
        "sesuai target pekerjaan dan standar operasional teknis yang ditetapkan."
      ),
      expandedLearning: ensureMinFormalLength(
        report.expandedLearning,
        "dalam mendukung ketepatan implementasi teknis serta keandalan sistem."
      ),
      expandedObstacle: hasObstacleInput
        ? ensureMinFormalLength(
            report.expandedObstacle,
            "yang ditangani melalui evaluasi teknis dan penyesuaian konfigurasi sistem."
          )
        : ensureMinFormalLength(report.expandedObstacle, DEFAULT_NO_OBSTACLE_FORMAL),
    });
  } catch (error) {
    console.error("Error in generate-report route:", error);
    return NextResponse.json(
      { error: "Gagal menyusun laporan formal AI: " + error.message },
      { status: 500 }
    );
  }
}
