# Arsitektur: Redesign Antarmuka Modern, Ringan, Cepat & Bebas Emoticon

## 1. Pemecahan File (File Impact Breakdown)

1. `src/app/globals.css`:
   - Hapus rule global `* { border-color: #000; }`.
   - Normalisasi palette ke Slate netral (`--color-background: #f8fafc`, `--color-foreground: #0f172a`, aksen `--color-primary-600: #4f46e5`).
   - Ubah utility `.brutal-card`, `.glass-panel`, `.bento-card` menjadi kartu modern (`bg-white border border-slate-200/80 rounded-xl shadow-xs`).
   - Ubah `.brutal-btn` menjadi button modern (`bg-slate-900 text-white rounded-lg font-medium text-sm shadow-xs hover:bg-slate-800 transition-colors`).
   - Ubah `.brutal-input` menjadi input field modern (`bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500`).
   - Hapus keyframe animasi: `brutalMarquee`, `brutalWiggle`, `walkBob`.
   - Scrollbar ramping halus modern (`width: 6px`, thumb `#cbd5e1`).

2. `src/app/layout.js`:
   - Bersihkan background dot-grid kasar, ubah body ke `bg-slate-50 text-slate-900`.
   - Hapus banner marquee running text (`WORKTRACK SYS.V2 // ...`).
   - Hapus komponen `<WalkingCompanions />` (menghapus animasi loop berkelanjutan yang membebani CPU).
   - Nonaktifkan/hapus `<SarcasticEmergencyAlert />` atau ganti toast halus tanpa suara sirine audio.
   - Perbarui Toaster config: floating toast modern (`bg-slate-900 text-white border border-slate-800 rounded-xl shadow-lg`).

3. `src/components/Navbar.js`:
   - Header modern: `bg-white/90 backdrop-blur-md border-b border-slate-200/80 sticky top-0`.
   - Logo bersih tanpa shadow tebal, badge `v2.0` abu-abu halus.
   - Nav links: `text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg px-3 py-1.5 text-sm font-medium`, active state `bg-slate-100 text-slate-900 font-semibold`.
   - Hapus tombol `[TEST.ROAST]` dan siren trigger.
   - Status live dot minimalis (`w-2 h-2 rounded-full bg-emerald-500`).

4. `src/components/BottomNav.js`:
   - Navigasi mobile bawah bergaya modern minimalis (`bg-white/95 backdrop-blur-md border-t border-slate-200`).

5. `src/components/SpeedLogModal.js`:
   - Hapus semua emoji (`⚡`, `💻`, `🐞`, `🛠️`, `🖥️`, `🤝`, `🧪`).
   - Ganti preset chips menggunakan ikon Lucide (`Zap`, `Code`, `Bug`, `Wrench`, `Monitor`, `Users`, `CheckCircle2`).
   - Tombol floating modern di kanan bawah (`bg-slate-900 text-white hover:bg-slate-800 shadow-md rounded-full px-4 py-2.5 text-sm font-medium`).
   - Modal popup modern tanpa hard border 2.5px.

6. `src/components/dashboard/*`:
   - `BentoGreeting.js`: Banner selamat datang modern, ringkas, tipografi bersih tanpa warna neon.
   - `BentoTelemetry.js`: Kartu metrik 4-kolom modern, teks kontras jelas, border hairline.
   - `RecentLogsWidget.js`: Daftar log jurnal kartu bersih, pill status tanggal.
   - `ActiveTasksWidget.js`: Task item modern, checkbox responsive, hapus emoticon.
   - `QuickShortcuts.js`: Tombol shortcut modern dengan ikon Lucide.

7. Modul Halaman (`src/app/daily-log`, `src/app/tasks`, `src/app/attendance`, `src/app/notes`, `src/app/ai-report`):
   - Hapus teks emoji seperti `⚡ WIP`, `✓ DONE`, emoji pada toast (`⚡`, `🚨`).
   - Ganti badge status menjadi teks murni: "Dalam Proses", "Selesai".
   - Input dan card styling diselaraskan ke class modern.

---

## 2. Rencana Implementasi Bertahap

- **Tahap 1:** Fondasi CSS (`src/app/globals.css`) dan Root Layout (`src/app/layout.js`).
- **Tahap 2:** Navigasi (`src/components/Navbar.js` & `src/components/BottomNav.js`) dan Speed Log (`src/components/SpeedLogModal.js`).
- **Tahap 3:** Dashboard components (`src/components/dashboard/*`).
- **Tahap 4:** Pembersihan emoji dan styling form pada modul Daily Log, Tasks, Attendance, Notes, dan AI Report.
- **Tahap 5:** Verifikasi linter & build (`npm run lint`, `npm run build`), pastikan zero error dan zero emoticon.
