# WorkTrack

**WorkTrack** adalah aplikasi web pencatatan jurnal kerja harian, rekap presensi bulanan, manajemen tugas Kanban, dan arsip catatan teknis. Aplikasi ini dirancang dengan antarmuka Bento Grid modern menggunakan kombinasi palet solid (**White Base**, **Electric Blue**, **Neon Green**, dan **Deep Black**), lengkap dengan aset visual 3D serta penyusunan ringkasan laporan berbasis Groq AI.

---

## Fitur Utama

### 1. Dashboard Bento Grid
Menampilkan ringkasan status jurnal hari ini, kalender pekan berjalan beserta persentase kehadiran, total aktivitas harian, histori jurnal terbaru, dan daftar task prioritas yang dapat diselesaikan langsung dari beranda.

### 2. Jurnal Harian & Kalender Presensi
- **Editor Jurnal (`/daily-log`):** Mencatat kehadiran (Hadir, Izin, Sakit), daftar aktivitas berbasis jam lengkap dengan dropdown preset cepat, pembelajaran harian (termasuk rangkuman otomatis AI), dan catatan kendala/solusi.
- **Speed Log:** Modal catat cepat yang dapat diakses dari berbagai halaman untuk menambahkan aktivitas hari ini secara instan.
- **Kalender Presensi (`/daily-log?view=calendar`):** Rekap presensi bulanan interaktif dengan penanda status Hadir, Izin, Sakit, Alfa, cutoff payroll tanggal 20, pengajuan izin/sakit dengan saran alasan AI, serta dukungan cetak PDF.

### 3. Generator Laporan AI (`/daily-log?action=report`)
Mengompilasi catatan aktivitas, pembelajaran, dan kendala berdasarkan rentang 1 hari, 7 hari (pekan), atau siklus periode (tanggal 21 hingga 20), lalu menyusun ringkasan laporan yang ringkas dan siap disalin melalui Groq AI.

### 4. Papan Tugas Kanban (`/tasks`) & Catatan Teknis (`/notes`)
- **Papan Tugas (`/tasks`):** Pengelolaan tugas 3 kolom (`To Do`, `Dalam Proses`, `Selesai`) dengan dukungan *drag-and-drop*, pencarian, serta ringkasan progres.
- **Catatan Teknis (`/notes`):** Arsip catatan berkategori (`Materi`, `Meeting`, `Keyword`, `Snippet`) lengkap dengan filter kategori, pencarian, dan pratinjau cepat.

### 5. Autentikasi Akses Pribadi (`/login`) & PWA
Dilindungi oleh gerbang autentikasi berbasis cookie `httpOnly` bertanda tangan HMAC-SHA256 melalui Next.js 16 `proxy.js`, serta dilengkapi Web App Manifest (`manifest.js`) dan ikon aplikasi pada `public/favicon_io/`.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Proxy) & React 19
- **Styling & Tipografi:** Tailwind CSS v4, `Outfit`, `Plus Jakarta Sans`, `JetBrains Mono`
- **Database:** Supabase (PostgreSQL)
- **AI Integration:** Groq API
- **UI & Ikon:** Lucide React, React Hot Toast

---

## Panduan Instalasi Lokal

1. **Clone repositori:**
   ```bash
   git clone https://github.com/farhanmunada/monev-maggang.git
   cd monev_maggang-v2
   ```

2. **Instal dependensi:**
   ```bash
   npm install
   ```

3. **Atur variabel lingkungan (`.env.local`):**
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   GROQ_API_KEY=your_groq_api_key
   AUTH_SECRET=your_optional_session_signing_secret
   ```

4. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000` di browser. Anda akan diarahkan ke `/login` terlebih dahulu sebelum mengakses ruang kerja.

---

## Verifikasi Kualitas

```bash
npm run lint
npm run build
```
