# Riset UI/UX: Simple Bento Grid, 3D Objek, Solid Colors & Custom Controls

## 1. Evaluasi Desain Sebelumnya (Root Cause Feedback)
1. **Layout belum berupa Bento Grid sejati:** Dashboard saat ini menumpuk 5 baris penuh secara vertikal (`BentoGreeting`, `WeekStrip`, `BentoTelemetry`, `RecentLogs + ActiveTasks`, `QuickShortcuts`), terasa panjang dan berulang.
2. **Dominasi warna abu-abu (`#f4f6f8`):** Kontainer berlatar abu-abu kusam di berbagai modul memberi kesan belum selesai digarap dan kurang kontras terhadap latar putih.
3. **Warna pastel kurang berkarakter:** Tint pastel pucat membuat hierarki visual melemah.
4. **Dropdown bawaan browser:** `<select>` pada `Preset cepat` di `ActivityList.js` dan `<input type="date">` di `AIReportModal.js` memunculkan popup bawaan Chrome yang tidak selaras dengan desain aplikasi.
5. **Font belum ter-load nyata:** `Plus Jakarta Sans` / `Inter` hanya tertulis di CSS tanpa loader `next/font/google`, sehingga browser jatuh ke font sistem Windows.

---

## 2. Hasil Riset UX & Teknis (`ui-ux-pro-max` + Web Research)

1. **Bento Box Grid (`ui-ux-pro-max` style `bento-box-grid`):**
   - Komposisi grid 12 kolom asimetris dengan variasi ukuran kartu (`col-span-7` + `col-span-5` di baris atas; `col-span-4` × 3 di baris bawah) agar seluruh informasi inti Dashboard terbaca dalam 1–2 layar tanpa tumpukan baris berulang.
   - Kartu netral memakai **Putih bersih (`#ffffff`)** dengan soft elevation shadow (`0 4px 24px rgba(15, 23, 42, 0.05)`) di atas latar **gradasi putih sangat halus** (`#ffffff` → `#f2f6fc`), menghilangkan kontainer abu-abu kusam.
2. **3 Warna Solid Tajam (Tanpa Gradasi Kartu & Tanpa Base Hitam Aktif):**
   - **Royal Cobalt (`#2563eb`):** Hero card, tab/hari aktif, tombol aksi primer (teks putih, kontras > 4.5:1).
   - **Solid Emerald (`#10b981` / `#059669`):** Tingkat kehadiran, progres selesai, refleksi pembelajaran.
   - **Warm Amber (`#fbbf24`):** Kartu highlight aktivitas/task & aksen pengingat dengan teks gelap `#111827` (kontras tinggi, hangat, modern seperti kartu highlight di referensi).
3. **Integrasi Objek 3D Dekoratif (`three.js` vs 3D PNG):**
   - Referensi menampilkan objek 3D geometris matte (*stacked cylinders/rings* & *tilted geometric spheres*) di sudut kartu.
   - Penggunaan **`three` (`three.js`)** dengan komponen `<ThreeAccent />` berlatar transparan (`alpha: true`) menghasilkan objek 3D matte interaktif ber-lighting studio yang menyatu mulus di atas kartu warna solid apa pun (`#2563eb`, `#fbbf24`, `#ffffff`) tanpa ketergantungan aset eksternal atau pinggiran kotak gambar.
   - Alternatif tanpa paket baru: mengunduh aset PNG CC0 dari `3dicons.co` atau generate PNG lokal ke `public/3d/`. (Rekomendasi utama: `three` dengan izin instalasi paket.)
4. **Tipografi (`ui-ux-pro-max` typography):**
   - Muat font Google nyata via `next/font/google`: **`Outfit`** (heading geometris bersih), **`Plus_Jakarta_Sans`** (UI/body rapi), dan **`JetBrains_Mono`** (angka `tabular-nums`, jam, dan tanggal).
5. **Custom Dropdown & Date Picker:**
   - Ganti `<select>` di `ActivityList.js` dengan komponen `CustomSelect.js` berdesain aplikasi (popover putih `rounded-2xl`, shadow lembut, hover/aktif biru solid `#2563eb`).
   - Ganti `<input type="date">` di `AIReportModal.js` dengan popover kalender kustom yang konsisten dengan `LogHeader.js`.


---

## Riset Tambahan — Revisi Bento Penuh, 3D PBR Realistis & Full Desktop Layout
1. **Penyebab 3D Terlihat Flat & Kaku:**
   - `MeshStandardMaterial` tanpa Environment Map (*IBL*) dan tanpa *shadow casting* menghasilkan shading rata.
   - Paket `three` terpasang sudah menyediakan `RoomEnvironment` (`three/examples/jsm/environments/RoomEnvironment.js`) dan `RoundedBoxGeometry` (`three/examples/jsm/geometries/RoundedBoxGeometry.js`).
   - Kombinasi **`PMREMGenerator` + `RoomEnvironment` + `ACESFilmicToneMapping` + `PCFSoftShadowMap` + `MeshPhysicalMaterial` (`clearcoat`, `roughness`, `envMapIntensity`)** menghasilkan render *soft-clay / satin 3D* dengan pantulan studio dan bayangan nyata antar objek tanpa aset eksternal berat.
   - Agar menyerupai referensi UI, kontainer card hero/highlight harus memakai `overflow-visible` dengan kanvas 3D diposisikan *overlapping* melewati tepi card (`-right-4` / `-bottom-5`) dan `<main>` menggunakan `overflow-x-clip`.
2. **Proporsi Layar Desktop (`max-w-6xl` vs `max-w-[1440px]`):**
   - Lebar `max-w-6xl` (`1152px`) menyisakan ruang kosong terlalu lebar (~25% kiri-kanan) pada layar desktop `1440px–1920px`. Menaikkan batas container menjadi `max-w-[1440px] w-full` dengan padding adaptif membuat Bento Grid terasa penuh, lapang, dan proporsional.
3. **Bento Modular Navbar & Konsistensi Semua Menu:**
   - Navbar dibangun sebagai baris Bento paling atas yang terdiri dari tile modular (*Brand Bento Tile*, *Navigation Bento Dock*, dan *Status + Quick CTA Bento Cluster*), bukan sekadar bar teks datar.
   - Seluruh halaman sekunder (`daily-log`, `calendar`, `tasks`, `notes`) disusun dengan arsitektur Bento Grid 12-kolom dan kombinasi 3 warna solid (`#2563eb`, `#10b981`, `#fbbf24`) + putih bersih.


---

## Riset Tambahan — Fitur Login Kode Akses (`0000`) di Next.js 16
1. **Konvensi Next.js 16 (`src/proxy.js` vs `src/middleware.js`):**
   - Pada Next.js 16 (`16.3.5`), konvensi `middleware.js` resmi digantikan oleh **`src/proxy.js`** dengan ekspor fungsi `proxy(request)` + `export const config = { matcher: [...] }`.
2. **Mekanisme Sesi Sederhana Tanpa Dependensi Baru:**
   - Menggunakan cookie `httpOnly` (`worktrack_session`) yang diset oleh `POST /api/auth/login` dan dihapus oleh `POST /api/auth/logout`.
   - Verifikasi kredensial hardcode (`username === "0000"` dan `password === "0000"`) di sisi server (`src/lib/auth.js`), serta penandatanganan token sesi menggunakan Web Crypto HMAC-SHA256 agar kompatibel penuh di `proxy.js` dan Node API route tanpa paket tambahan.
3. **Isolasi Tampilan Login:**
   - `Navbar.js`, `BottomNav.js`, dan `SpeedLogModal.js` disembunyikan otomatis ketika `pathname === "/login"`.
