import { NextResponse } from "next/server";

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

    const systemPrompt = `Kamu membantu merapikan catatan kerja harian menjadi ringkasan laporan yang natural, humanis, jelas, dan langsung ke intinya.

Pedoman Penulisan:
1. GAYA BAHASA NATURAL & TO THE POINT:
   - Gunakan bahasa Indonesia yang rapi, sopan, mengalir, dan terasa ditulis oleh manusia (bukan bahasa korporat kaku, bukan template robot, dan tidak berlebihan/lebay).
   - Sampaikan inti pekerjaan secara ringkas dan jelas tanpa basa-basi atau memanjangkan kalimat jika memang singkat.
   - Tetap setia pada fakta catatan input; jangan mengarang pekerjaan atau detail fiktif.

2. STRUKTUR PER BAGIAN:
   - Uraian Kegiatan (expandedActivities): Rangkum aktivitas yang dikerjakan secara runtut, jelas, dan enak dibaca.
   - Pembelajaran (expandedLearning): Tuliskan poin pembelajaran atau hal baru yang didapat secara membumi dan langsung ke intinya. Jika belum ada catatan pembelajaran, rangkum singkat hal praktis yang relevan dari kegiatan yang ada.
   - Kendala (expandedObstacle): Jelaskan kendala secara jujur dan ringkas. Jika tidak ada kendala atau tertulis tidak ada kendala, cukup tulis kalimat singkat yang natural seperti: "Tidak ada kendala berarti, seluruh pekerjaan berjalan lancar."

Keluarkan hasil HANYA dalam format JSON berikut:
{
  "expandedActivities": "Ringkasan kegiatan yang rapi, natural, dan langsung ke intinya...",
  "expandedLearning": "Poin pembelajaran yang natural, ringkas, dan tidak kaku...",
  "expandedObstacle": "Penjelasan kendala secara singkat atau keterangan lancar tanpa hambatan..."
}`;

    const userMessage = `Rapikan catatan log kerja berikut menjadi laporan yang natural, humanis, dan to the point:
- Kegiatan Harian: ${activities}
- Pembelajaran: ${learning || "Belum ada catatan."}
- Kendala: ${obstacle || "Tidak ada."}

Tulis dengan kalimat yang mengalir alami, ringkas, tidak bertele-tele, dan tidak kaku.`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${groqApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "qwen/qwen3.8-27b",
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage }
        ],
        temperature: 0.4,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Groq API Error:", errorData);
      try {
        const parsedError = JSON.parse(errorData);
        return NextResponse.json({ error: parsedError.error.message || "Gagal memproses data dengan Groq API." }, { status: 500 });
      } catch (e) {
        return NextResponse.json({ error: errorData || "Gagal memproses data dengan Groq API." }, { status: 500 });
      }
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    const result = JSON.parse(content);

    // Strip wrapping quotes and markdown bold markers while keeping natural sentence flow
    const sanitizeReportText = (text) => {
      if (!text) return "";
      let cleaned = text
        .replace(/^["'""]+|["'""]+$/g, "")
        .replace(/\*\*/g, "")
        .trim();

      if (cleaned.length > 0) {
        cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
      }
      return cleaned;
    };

    return NextResponse.json({
      expandedActivities: sanitizeReportText(result.expandedActivities),
      expandedLearning: sanitizeReportText(result.expandedLearning),
      expandedObstacle: sanitizeReportText(result.expandedObstacle)
    });
  } catch (error) {
    console.error("Error in generate-report route:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan internal server." },
      { status: 500 }
    );
  }
}
