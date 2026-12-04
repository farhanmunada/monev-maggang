import { NextResponse } from "next/server";
import {
  MIN_FORMAL_CHARS,
  callGroqChat,
  ensureMinFormalLength,
  hasCasualMarkers,
  sanitizeFormalText,
} from "@/lib/ai";

const SYSTEM_PROMPT = `Anda adalah penyusun evaluasi kompetensi dan pembelajaran teknis untuk laporan kerja resmi instansi/korporat.
Tugas Anda merangkum hasil pembelajaran teknis dari daftar kegiatan kerja yang diberikan.

ATURAN MUTLAK PENULISAN:
1. GAYA BAHASA: Gunakan Bahasa Indonesia baku, formal, objektif, dan teknikal (gunakan istilah teknis yang relevan dengan aktivitas, seperti integrasi sistem, mekanisme autentikasi, konfigurasi endpoint, validasi skema, atau alur data).
2. LARANGAN KERAS:
   - DILARANG menggunakan kata atau frasa naratif/santai seperti: "hari ini", "kali ini", "pada hari ini", "sekarang", "ternyata", "belajar cara", "cukup rapi", "cukup efisien", "menarik", "seru", "mudah".
   - DILARANG menggunakan subjek personal: "saya", "kami", "aku", "kita".
   - DILARANG menggunakan kata hubung kasual ("kemudian", "lalu", "setelah itu") dan singkatan ("dll", "dsb", "yg", "dgn").
3. STRUKTUR KALIMAT: Awali langsung dengan nomina atau frasa kompetensi teknis formal, misalnya: "Pemahaman teknis mengenai...", "Penguasaan mekanisme...", "Analisis arsitektur...", atau "Implementasi standar...".
4. PANJANG KARAKTER (WAJIB):
   - Panjang teks HARUS minimal ${MIN_FORMAL_CHARS} karakter (DILARANG keras kurang dari ${MIN_FORMAL_CHARS} karakter).
   - Jaga agar ringkas, padat, dan tidak bertele-tele pada kisaran 110-170 karakter (maksimal 200 karakter).
5. FORMAT OUTPUT: Keluarkan HANYA 1-2 kalimat teks pembelajaran tanpa salam, tanda kutip, bullet, atau markdown.

Contoh transformasi:
- Input: "Integrasi sistem SDM ke SSO"
- SALAH: "Belajar cara integrasi sistem SDM ke SSO, prosesnya ternyata cukup rapi dan efisien."
- BENAR: "Pemahaman teknis mengenai mekanisme integrasi sistem SDM dengan Single Sign-On (SSO), mencakup alur autentikasi serta sinkronisasi data pengguna."`;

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

    const activitiesText = activities
      .map((act, index) => {
        const time = act.time_range ? `[${act.time_range}] ` : "";
        const desc = act.description ? ` - ${act.description}` : "";
        return `${index + 1}. ${time}${act.title}${desc}`;
      })
      .join("\n");

    const userMessage = `Daftar kegiatan kerja:\n${activitiesText}\n\nSusun 1-2 kalimat rangkuman pembelajaran teknis formal untuk laporan resmi (WAJIB minimal ${MIN_FORMAL_CHARS} karakter, target 110-170 karakter, tanpa kata santai/opini/subjek personal).`;

    const rawFirst = await callGroqChat({
      apiKey: groqApiKey,
      systemPrompt: SYSTEM_PROMPT,
      userMessage,
    });

    let learningText = sanitizeFormalText(rawFirst);

    // Retry once with explicit character count feedback if too short or still casual
    if (learningText.length < MIN_FORMAL_CHARS || hasCasualMarkers(learningText)) {
      const retryPrompt = `Teks sebelumnya tidak memenuhi standar laporan resmi (${learningText.length} karakter):
"${learningText}"

Daftar kegiatan asli:
${activitiesText}

Perbaiki agar 100% formal, teknikal, bebas kata santai ("hari ini", "kali ini", "ternyata", "saya", "cukup rapi", "belajar cara"), dan panjangnya WAJIB antara 115 sampai 170 karakter (dilarang di bawah ${MIN_FORMAL_CHARS} karakter). Keluarkan hanya teks finalnya.`;

      const rawRetry = await callGroqChat({
        apiKey: groqApiKey,
        systemPrompt: SYSTEM_PROMPT,
        userMessage: retryPrompt,
      });

      const retried = sanitizeFormalText(rawRetry);
      if (retried) {
        learningText = retried;
      }
    }

    learningText = ensureMinFormalLength(
      learningText,
      "sesuai standar arsitektur dan prosedur operasional teknis yang berlaku."
    );

    return NextResponse.json({ learning: learningText });
  } catch (error) {
    console.error("Error in generate-learning route:", error);
    return NextResponse.json(
      { error: "Gagal memproses rangkuman pembelajaran: " + error.message },
      { status: 500 }
    );
  }
}
