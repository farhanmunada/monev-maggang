# Arsitektur: Bento Grid Menyeluruh, 3D PBR Overlapping & Desktop Full-Fit

## 1. Dependensi
- Tetap menggunakan `three` (sudah terpasang, tanpa paket baru):
  - `three/examples/jsm/environments/RoomEnvironment.js` untuk *studio Image-Based Lighting* via `PMREMGenerator`.
  - `three/examples/jsm/geometries/RoundedBoxGeometry.js` untuk bentuk kartu, buku jurnal, dan blok kalender ber-bevel realistis.

---

## 2. Rencana Perubahan File (>= 3 File — Menunggu Approval Gerbang 2)

### Gelombang A — Engine 3D PBR Overlapping, Bento Navbar & Lebar Desktop Penuh
1. **`src/components/ui/ThreeBentoObject.js`**
   - Aktifkan `PCFSoftShadowMap`, `ACESFilmicToneMapping`, `RoomEnvironment` IBL, 3-point lighting ber-shadow (`castShadow` / `receiveShadow`), dan `MeshPhysicalMaterial` (`clearcoat`, `roughness`, `envMapIntensity`).
   - Implementasikan 4 varian 3D tematik sesuai fitur:
     - `journal`: Buku log harian ber-bevel + tumpukan kertas putih + pena emerald miring + lencana centang amber/biru mengambang.
     - `activity`: Podium cakram satin + 3 batang progres Capsule 3D menanjak (`#2563eb`, `#10b981`, `#ffffff`) + bola orbit glossy.
     - `kanban`: 3 kartu papan Kanban bertingkat (`#ffffff`, `#fbbf24`, `#10b981`) + kubus tugas selesai + bola centang emerald.
     - `notes`: 2 kartu arsip pengetahuan berlapis (`#ffffff`, `#fbbf24`) + silinder pembatas buku royal blue + prisma/bola catatan mengambang.
2. **`src/app/layout.js` & `src/app/globals.css`**
   - Ubah container utama `<main>` menjadi `w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8` dan tambahkan `overflow-x-clip` pada `body` agar 3D overlapping keluar card tidak memicu scrollbar horizontal.
3. **`src/components/Navbar.js`**
   - Desain ulang menjadi **Bento Header Grid** (`max-w-[1440px]`): 3 kelompok Bento tile (*Brand Bento Card*, *Navigation Bento Dock* dengan item aktif solid `#2563eb`, serta *Utility Bento Cluster* berisi pill status `#10b981` + tombol cepat `#fbbf24` ke Jurnal/Laporan).
4. **`src/components/dashboard/BentoGreeting.js` & `src/components/dashboard/BentoTelemetry.js`**
   - Ubah container menjadi `overflow-visible relative`, beri ruang aman pada konten kiri (`sm:pr-36`), dan posisikan `<ThreeBentoObject />` menjorok keluar sisi kanan/bawah kartu (`variant="journal"` & `variant="activity"`).

### Gelombang B — Bento Grid & 3 Warna Solid di Menu Lainnya
5. **`src/app/daily-log/page.js`, `src/components/daily-log/LogHeader.js`, `src/components/daily-log/ReflectionSection.js`, `src/components/daily-log/AttendanceCalendarView.js`**
   - `LogHeader.js`: Ubah menjadi Bento Top Row 12-kolom (`lg:col-span-7` Hero Jurnal solid `#2563eb` + 3D `journal` overlapping + switcher mode, dan `lg:col-span-5` Kartu Bento solid `#fbbf24` berisi kontrol tanggal/navigasi + CTA AI Report).
   - `daily-log/page.js` & `ReflectionSection.js`: Kartu Pembelajaran memakai aksen/header pill `#10b981`, kartu Kendala memakai aksen `#fbbf24`, tersusun dalam grid Bento penuh `12-kolom` (`lg:col-span-7` aktivitas, `lg:col-span-5` refleksi + aksi simpan).
   - `AttendanceCalendarView.js`: Terapkan Bento KPI Row 3 warna solid (`#10b981` Kehadiran, `#fbbf24` Ringkasan/Info Bulan, `#2563eb` Navigasi Bulan & CTA Cepat) di atas grid kalender penuh.
6. **`src/app/tasks/page.js`**
   - Terapkan Bento Top Row (`lg:col-span-6` Hero Kanban `#2563eb` + 3D `kanban` overlapping, `lg:col-span-3` KPI Selesai solid `#10b981`, `lg:col-span-3` Search & Antrian solid `#fbbf24`) di atas papan 3 kolom Bento.
7. **`src/app/notes/page.js`**
   - Terapkan Bento Top Row (`lg:col-span-6` Hero Catatan `#10b981` + 3D `notes` overlapping, `lg:col-span-3` Statistik Kategori solid `#2563eb`, `lg:col-span-3` Pencarian & Filter solid `#fbbf24`) di atas Bento Grid `xl:grid-cols-4`.

---

## 3. Verifikasi
- Jalankan `npm run lint` (0 errors) dan `npm run build` (`exit code 0`).
- Verifikasi tidak ada horizontal overflow dan seluruh 3D canvas dibersihkan saat unmount (`dispose`).


---

## Rencana Tambahan: Fitur Login Kode Akses (`0000`) (>= 3 File — Menunggu Approval)

### Daftar Berkas Baru & Terdampak
1. **`src/lib/auth.js`** *(Baru)*: Konstanta kredensial hardcode (`"0000"` / `"0000"`), helper pembuatan & verifikasi token sesi bertanda tangan (Web Crypto HMAC-SHA256), serta konstanta nama cookie (`worktrack_session`).
2. **`src/app/api/auth/login/route.js`** *(Baru)*: Validasi `username` & `password` (`0000`), lalu set cookie `httpOnly` (`SameSite=Lax`, 30 hari).
3. **`src/app/api/auth/logout/route.js`** *(Baru)*: Hapus cookie `worktrack_session`.
4. **`src/proxy.js`** *(Baru)*: Request boundary Next.js 16 untuk memeriksa cookie sesi valid, redirect ke `/login` bagi halaman privat, redirect ke `/` jika sudah login, serta return `401` untuk `/api/generate-*` tanpa sesi.
5. **`src/app/login/page.js`** *(Baru)*: Halaman login Bento Grid 2-kolom dengan kartu hero `#2563eb` + maskot 3D Pixar HD dan kartu form putih ber-shadow.
6. **`src/components/Navbar.js`, `src/components/BottomNav.js`, `src/components/SpeedLogModal.js`** *(Edit)*: Sembunyikan saat `pathname === "/login"`, dan tambahkan tombol `Keluar` di `Navbar.js`.
