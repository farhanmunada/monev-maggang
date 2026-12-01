import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { activities } = await req.json();

    const groqApiKey = process.env.GROQ_API_KEY;

    if (!groqApiKey) {
      return NextResponse.json(
        { error: "GROQ_API_KEY tidak ditemukan di environment variables." },
        { status: 500 }
      );
    }

    if (!activities || !activities.length) {
      return NextResponse.json(
        { error: "Daftar kegiatan kosong. Tambahkan kegiatan terlebih dahulu." },
        { status: 400 }
      );
    }

    // Format list kegiatan menjadi teks deskriptif
    const activitiesText = activities
      .map((act, index) => {
        const time = act.time_range ? `[${act.time_range}] ` : "";
        const desc = act.description ? ` - ${act.description}` : "";
        return `${index + 1}. ${time}${act.title}${desc}`;
      })
      .join("\n");

    const systemPrompt = `Kamu membantu menulis catatan refleksi pembelajaran harian untuk jurnal kerja.
Tuliskan rangkuman singkat hal yang dipelajari atau dipahami dari daftar kegiatan yang diberikan.

Aturan penulisan:
1. Gunakan bahasa Indonesia yang natural, humanis, santai tapi tetap rapi dan profesional (seperti ditulis sendiri oleh pekerja/anak magang, bukan bahasa robot atau korporat yang kaku).
2. Langsung to the point, tidak bertele-tele, dan tidak lebay/berlebihan. Hindari kalimat template kaku seperti "Pendalaman pemahaman terkait...", "Peningkatan kompetensi teknis dalam...", atau jargon korporat yang berputar-putar.
3. Cukup 1-2 kalimat padat dan jelas (sekitar 80-160 karakter jika konteksnya cukup), tanpa mengarang hal yang tidak ada di daftar kegiatan.
4. Keluarkan HANYA teks refleksinya saja, tanpa salam, tanpa pengantar/penutup, tanpa tanda kutip, dan tanpa format markdown.`;

    const userMessage = `Daftar kegiatan hari ini:\n${activitiesText}\n\nRangkumkan poin pembelajaran yang didapat dengan bahasa yang natural, singkat, dan langsung ke intinya:`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${groqApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "qwen/qwen3.8-27b",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage },
        ],
        temperature: 0.4,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Groq API Error in generate-learning:", errorData);
      try {
        const parsedError = JSON.parse(errorData);
        return NextResponse.json(
          { error: parsedError.error?.message || "Gagal memproses AI dengan Groq." },
          { status: 500 }
        );
      } catch {
        return NextResponse.json(
          { error: errorData || "Gagal memproses AI dengan Groq." },
          { status: 500 }
        );
      }
    }

    const data = await response.json();
    let learningText = data.choices?.[0]?.message?.content?.trim() || "";

    // Strip wrapping quotes and markdown bold markers while preserving natural wording
    learningText = learningText
      .replace(/^["'""]+|["'""]+$/g, "")
      .replace(/\*\*/g, "")
      .trim();

    if (learningText.length > 0) {
      learningText = learningText.charAt(0).toUpperCase() + learningText.slice(1);
    }

    return NextResponse.json({ learning: learningText });
  } catch (error) {
    console.error("Error in generate-learning route:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan internal server: " + error.message },
      { status: 500 }
    );
  }
}
