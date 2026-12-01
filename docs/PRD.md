# PRD: Bento Grid Menyeluruh, 3D PBR Overlapping & Desktop Full-Fit

## 1. Tujuan Penyempurnaan (Revision Objectives)
1. **Objek 3D Realistis (PBR), Overlapping & Fitur-Spesifik:**
   - Meningkatkan kualitas render `ThreeBentoObject.js` menjadi 3D satin/clay realistis (*IBL `RoomEnvironment`*, *soft shadows*, *beveled `RoundedBoxGeometry`*, `MeshPhysicalMaterial` + `ACESFilmicToneMapping`) — bukan bentuk geometris datar.
   - Objek 3D dibuat spesifik sesuai domain tiap modul (`journal` untuk Jurnal/Hero, `activity` untuk Log Kegiatan/Analytics, `kanban` untuk Task Board, `notes` untuk Catatan Teknis) dan diposisikan **overlapping keluar dari tepi kartu Bento** (`overflow-visible`) mengikuti gaya referensi visual.
2. **Bento Modular Navbar (`Navbar.js`):**
   - Mengubah header atas menjadi **Bento Dock Navbar** yang terdiri dari 3 klaster tile Bento (*Brand Tile*, *Navigation Dock Tile*, *Sync Status & Quick Action Bento Cluster*) sehingga selaras penuh dengan desain Bento Grid aplikasi.
3. **Full-Desktop Layout (`max-w-[1440px]`):**
   - Menghilangkan ruang kosong berlebihan di kiri dan kanan layar desktop dengan memperluas container utama dari `max-w-6xl` ke `max-w-[1440px] w-full` di `Navbar`, `layout.js`, dan seluruh halaman, sambil menjaga `overflow-x-clip` agar 3D overlapping tetap rapi.
4. **Bento Grid & Kombinasi 3 Warna Solid di Semua Menu:**
   - **Dashboard (`/`):** Full Bento Grid `max-w-[1440px]` dengan 3D overlapping di Hero (`#2563eb`) & Highlight Log Kegiatan (`#fbbf24`).
   - **Jurnal Harian (`/daily-log`):** Bento Row atas (`col-span-7` Hero `#2563eb` + 3D `journal` overlapping, `col-span-5` Status Presensi & AI Report Bento Card `#fbbf24` / putih) + Bento Row utama (`col-span-7` Aktivitas Harian putih, `col-span-5` Refleksi dengan aksen header solid `#10b981` & `#fbbf24`).
   - **Kalender Presensi (`/daily-log?view=calendar`):** Bento Summary Row (`#10b981` Persentase Kehadiran, `#fbbf24` Ringkasan Bulan, `#2563eb` Quick Log Hari Ini + switcher mode putih) di atas grid kalender Bento penuh.
   - **Tasks / Kanban (`/tasks`):** Bento Top Row (`col-span-6` Hero `#2563eb` + 3D `kanban` overlapping, `col-span-3` KPI Penyelesaian solid `#10b981`, `col-span-3` Antrian & Pencarian solid `#fbbf24`) di atas 3 kolom Kanban Bento yang simetris penuh.
   - **Catatan (`/notes`):** Bento Top Row (`col-span-6` Hero `#10b981` + 3D `notes` overlapping, `col-span-3` Statistik Catatan solid `#2563eb`, `col-span-3` Filter & Pencarian solid `#fbbf24`) di atas Bento Grid Catatan hingga 4 kolom di desktop (`xl:grid-cols-4`).

---

## 2. Kriteria Penerimaan (Acceptance Criteria)
1. Objek 3D memiliki kedalaman cahaya studio (`RoomEnvironment`), bayangan nyata, sudut bevel halus, tematik sesuai fitur, dan menjorok keluar batas tepi kartu (*overlapping*) tanpa merusak keterbacaan teks.
2. Navbar tampil sebagai susunan Bento tile modular di bagian atas halaman.
3. Pada layar desktop, grid halaman memanfaatkan `max-w-[1440px]` tanpa margin kosong 25% di sisi kiri dan kanan.
4. Halaman `Dashboard`, `Jurnal Harian`, `Kalender Presensi`, `Tasks`, dan `Catatan` semuanya menerapkan komposisi Bento Grid dan palet 3 warna solid (`#2563eb`, `#10b981`, `#fbbf24`) + kartu putih bersih.
5. `npm run lint` dan `npm run build` lulus tanpa error.


---

## Fitur Tambahan: Login Kode Akses (`0000`)

### 1. Spesifikasi Fungsional
1. **Kredensial Hardcode:**
   - `Username`: `0000`
   - `Password`: `0000`
   - Validasi dilakukan di server (`POST /api/auth/login`) dan menyimpan cookie sesi `httpOnly` (`worktrack_session`, masa berlaku 30 hari).
2. **Proteksi Rute (`src/proxy.js`):**
   - Seluruh halaman aplikasi (`/`, `/daily-log`, `/tasks`, `/notes`, `/attendance`, `/ai-report`, `/history`, `/report`) mewajibkan sesi valid; jika belum login otomatis diarahkan ke `/login`.
   - Endpoint `/api/generate-*` mengembalikan `401 Unauthorized` jika tidak memiliki sesi valid.
   - Jika sudah login dan membuka `/login`, pengguna otomatis diarahkan ke `/`.
3. **Halaman Login Bento (`src/app/login/page.js`):**
   - Mengikuti desain Bento Grid + 3 warna solid (`#2563eb`, `#10b981`, `#fbbf24`) + objek 3D Cartoon Pixar HD (`ThreeBentoObject`), tanpa `Navbar`, `BottomNav`, dan `SpeedLogModal`.
   - Dilengkapi input `Username`, input `Password` (dengan tombol lihat/sembunyikan), serta feedback toast saat berhasil/gagal.
4. **Tombol Keluar (Logout):**
   - Tersedia tombol `Keluar` di `Navbar.js` (desktop & mobile header) yang memanggil `POST /api/auth/logout` dan mengarahkan ke `/login`.
