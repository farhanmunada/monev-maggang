# PRD: Redesign Antarmuka Modern, Ringan, Cepat & Zero Emoticon

## 1. Tujuan (Objectives)
1. **Modern & Clean Aesthetic:** Mengganti total visual neo-brutalism (border tebal 3px, hard black offset shadow, aksen neon lime/violet) menjadi antarmuka modern, bersih, profesional, berbasis palet Slate, kartu putih, hairline border subtle (`border-slate-200`), dan soft shadow (`shadow-xs` / `shadow-sm`).
2. **Zero Emoticon / Emoji:** Menghapus seluruh karakter emoticon/emoji di seluruh antarmuka dan menggantinya dengan ikon SVG Lucide yang konsisten, tajam, dan elegan.
3. **Performa & UX Cepat:**
   - Menghilangkan gimmick visual berat: animasi ticker marquee, animasi karakter berjalan (`WalkingCompanions`), dan popup suara sirine `SarcasticEmergencyAlert`.
   - Mengoptimalkan interaktivitas agar setiap input, tombol, dan transisi terasa instan tanpa delay animasi atau efek tilt/translate kasar.
4. **Kejelasan Informasi (High Visual Clarity):**
   - Mengganti teks `uppercase font-black` yang padat menjadi tipografi terstruktur dengan bobot proporsional.
   - Status badge informatif dengan warna fungsional yang mudah dipindai mata (Emerald, Amber, Rose, Slate).

---

## 2. Cakupan Perubahan (Scope)

### A. Fondasi Desain (`src/app/globals.css`)
- Hapus rule global `* { border-color: #000000; }`.
- Ganti token tema: hilangkan warna neon lime `#a3e635`, gunakan Indigo/Blue modern (`#4f46e5` / `#3b82f6`) dan Slate neutral.
- Refaktor utility classes:
  - `.brutal-card`, `.glass-panel`, `.bento-card` -> Menjadi card modern: `background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.05);`
  - `.brutal-btn` -> Menjadi button modern: `border: 1px solid transparent; border-radius: 8px; font-weight: 500; font-size: 0.875rem; transition: all 0.15s ease;`
  - `.brutal-input` -> Menjadi input modern: `border: 1px solid #cbd5e1; border-radius: 8px;`
  - `.pixel-badge`, `.brutal-badge` -> Menjadi modern badge: `border-radius: 6px; font-size: 0.75rem; font-weight: 500; border: 1px solid #e2e8f0;`
- Hapus keyframe animasi: `brutalMarquee`, `brutalWiggle`, `walkBob`.
- Ganti gaya scrollbar tebal hitam/ungu menjadi scrollbar ramping halus (`width: 6px; background: transparent; thumb: #cbd5e1;`).

### B. Layout & Navigasi (`src/app/layout.js`, `src/components/Navbar.js`, `src/components/BottomNav.js`)
- `layout.js`: Hapus dot-grid kasar, hapus banner marquee berjalan, hapus `<WalkingCompanions />`, rapikan metadata title ("WorkTrack - Monitoring & Evaluasi Kerja"). Ubah styling Toast ke modern dark/light card.
- `Navbar.js`: Ubah border bawah menjadi hairline `border-b border-slate-200`, latar `bg-white/80 backdrop-blur-md`, nav links modern dengan active state berlatar halus, hapus tombol roasting `[TEST.ROAST]`, ganti live badge jadi indikator status minimalis.
- `BottomNav.js`: Tampilan navigasi mobile modern yang bersih dengan border halus.

### C. Pembersihan Emoticon & Modernisasi SpeedLog (`src/components/SpeedLogModal.js`)
- Hapus semua emoji (`⚡`, `💻`, `🐞`, `🛠️`, `🖥️`, `🤝`, `🧪`).
- Ganti chip preset menggunakan ikon Lucide: `Zap`, `Code`, `Bug`, `Wrench`, `Monitor`, `Users`, `CheckCircle2`.
- Modal styling modern: modal bersih, border halus, tombol aksi kontras tanpa hard shadow.

### D. Modernisasi Dashboard (`src/components/dashboard/*`)
- `BentoGreeting.js`: Banner selamat datang modern, ringkas, tipografi bersih.
- `BentoTelemetry.js`: Kartu metrik 4-kolom yang rapi, angka terbaca jelas, label terstruktur.
- `RecentLogsWidget.js`: Daftar jurnal terbaru dengan layout kartu bersih dan tanggal jelas.
- `ActiveTasksWidget.js`: Daftar task dengan checkbox modern, status badge jelas, tanpa hard border.
- `QuickShortcuts.js`: Tombol aksi cepat modern.

### E. Modernisasi Modul Form & List (`src/app/daily-log`, `src/app/tasks`, `src/app/attendance`, `src/app/notes`, `src/app/ai-report`)
- Hapus sisa emoji seperti `⚡ WIP`, `✓ DONE`, dan emoji dalam toast.
- Gunakan badge status jelas: "Dalam Proses", "Selesai", "Tertunda".
- Input field, select box, dan textarea dengan fokus ring halus.

---

## 3. Kriteria Penerimaan (Acceptance Criteria)
1. Seluruh hard border 2.5px-3px hitam dan hard shadow 4px hitam neo-brutalist hilang dari seluruh halaman.
2. Tidak ada satu pun emoticon/emoji yang tampil di UI maupun toast.
3. Banner marquee teks dan karakter walking companions tidak lagi muncul.
4. Linter (`npm run lint`) dan build (`npm run build`) sukses tanpa error.
5. UI tampil bersih, modern, responsif, dan terasa cepat saat berinteraksi.
