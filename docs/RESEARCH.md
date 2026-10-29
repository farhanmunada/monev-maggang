# Riset: Redesign UI — Dari Neo-Brutalism ke Modern, Ringan, Cepat & Bebas Emoticon

## 1. Analisis Utang Desain Saat Ini (Brutalist Debt)

1. **Gaya Visual Brutalism yang Menghambat UX:**
   - `src/app/globals.css`: Penggunaan `* { border-color: #000000; }`, border tebal `2.5px - 3px solid #000000`, dan hard box-shadow pekat `3.5px 3.5px 0px 0px #000000` di setiap elemen.
   - Hover animations dengan transformasi fisik (`translate(-2px, -2px)`) dan marquee tak berujung (`animate-marquee`) yang membebani rendering browser dan mengganggu konsentrasi kerja.
   - Elemen gimmick visual: `WalkingCompanions.js` (karakter berjalan di bawah layar), banner teks marquee berjalan 26 detik, audio sirine & roasting popup pada `SarcasticEmergencyAlert.js`.
   - Warna kontras tinggi yang melelahkan mata: kombinasi hitam pekat (`#000000`), ungu (`#8b5cf6`), dan neon lime (`#a3e635`).

2. **Penggunaan Emoticon/Emoji yang Mengaburkan Hierarki:**
   - Ditemukan emoji di berbagai modul: `⚡`, `💻`, `🐞`, `🛠️`, `🖥️`, `🤝`, `🧪`, `🚨`, `✓`.
   - Emoji merusak estetika antarmuka kerja profesional dan inkonsisten antar sistem operasi (tampilan Windows vs macOS/Linux berbeda).

3. **Kebutuhan Pengguna (User Intent):**
   - Mengubah style brutalism menjadi **modern, ringan, cepat**.
   - **Tanpa emoticon** sama sekali (ganti dengan Lucide icons jika butuh penanda visual).
   - Mengutamakan **UX cepat** (akses aksi dalam 1-2 klik, responsif, tanpa animasi lambat/distraktif) dan **UI yang jelas** (tipografi terstruktur, kontras terukur, status badge terbaca instan).

---

## 2. Arah Desain Modern, Ringan & Cepat (Riset Skill `popular-web-designs`: Vercel & Linear)

Berdasarkan riset design system via skill `popular-web-designs` (template Vercel & Linear):
1. **Color Palette & Surfaces:**
   - Background: `#f8fafc` (Slate 50) dengan kartu putih bersih `#ffffff`.
   - Border: Garis hairline crisp (`1px solid #e2e8f0` / `border-slate-200/80`).
   - Shadows: Soft diffuse shadow (`shadow-xs` / `shadow-sm`), bukan hard black shadow offset.
   - Aksen Primer: Slate 900 untuk elemen netral tegas, dikombinasikan dengan Indigo modern (`#4f46e5` / `#6366f1`) untuk aksi primer dan interaktivitas.
   - Status Colors: Emerald (sukses/selesai), Amber (proses/pending), Rose (kendala/hapus), Slate (netral).

2. **Tipografi & Micro-interactions (Vercel/Linear Principle):**
   - 3 bobot строго: 400 (body), 500 (UI/interaktif/label), 600 (headings).
   - Menghilangkan `uppercase font-black tracking-widest` yang berlebihan dari neo-brutalism; gunakan tracking netral dan font-medium yang ramah mata.
   - Transisi cepat (`transition-all duration-150`), tanpa efek tilt/translate jumpy yang memperlambat respon sentuh/klik.

3. **Penyederhanaan Layout & UX:**
   - Hapus Marquee banner teks berjalan di bagian atas (menghemat ruang vertikal dan CPU).
   - Hapus animasi karakter `WalkingCompanions` di layar bawah agar area kerja lapang.
   - Hapus trigger sirine & sarcastic roasting button di navbar.
   - Sederhanakan tombol Speed-Log melayang menjadi trigger minimalis modern di kanan bawah.
   - Modal dialog dengan overlay halus `bg-slate-900/40 backdrop-blur-xs`, bukan modal tebal berbayang keras.

4. **Audit Penggantian Emoticon ke Lucide Icons:**
   - `⚡ STANDUP` -> Lucide `Clock` / `MessageSquare` + teks "Standup"
   - `💻 DEV` -> Lucide `Code` + teks "Development"
   - `🐞 BUGFIX` -> Lucide `Bug` + teks "Bug Fix"
   - `🛠️ MAINT` -> Lucide `Wrench` + teks "Maintenance"
   - `🖥️ HW-CHECK` -> Lucide `Monitor` + teks "Hardware"
   - `🤝 MEETING` -> Lucide `Users` + teks "Meeting"
   - `🧪 TESTING` -> Lucide `CheckCircle2` + teks "Testing"
   - `⚡ WIP` -> Badge teks "Dalam Proses"
   - `✓ DONE` -> Badge teks "Selesai"
   - `🚨 LOGBOOK` -> Lucide `AlertCircle`
