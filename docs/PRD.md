\# Product Requirements Document (PRD)

\## LenteraFakta — Aplikasi Pendampingan Literasi Digital dan Cek Fakta Hoaks Berbasis Web bagi Masyarakat Umum



\### 1. Ringkasan Proyek

\* \*\*Nama Aplikasi:\*\* LenteraFakta

\* \*\*Judul Akademik:\*\* Aplikasi Pendampingan Literasi Digital dan Cek Fakta Hoaks Berbasis Web bagi Masyarakat Umum

\* \*\*Target Pengguna:\*\* Masyarakat umum (pengguna media sosial \& grup pesan instan) serta Admin/Verifikator (tim pengelola).

\* \*\*Tujuan Utama:\*\* Menyediakan platform verifikasi informasi yang cepat, ringan, aksesibel, dan minim hambatan privasi untuk menekan penyebaran hoaks serta meningkatkan literasi digital masyarakat.

\* \*\*Tech Stack:\*\* Next.js (App Router, TypeScript), Tailwind CSS, Supabase (PostgreSQL \& Auth), Vercel (Deployment).



\---



\### 2. Kebutuhan Fungsional (Functional Requirements)



\#### A. Pengguna Publik (Masyarakat Umum — Tanpa Login)

1\. \*\*FR-01 Katalog \& Pencarian Cek Fakta (`/`)\*\*

&#x20;  \* Menampilkan daftar klaim/informasi yang telah diverifikasi dalam bentuk kartu (\*card\*) ringkas.

&#x20;  \* Mendukung pencarian kata kunci (\*real-time\* atau \*server-side query\*) pada judul dan isi klaim.

&#x20;  \* Mendukung filter kategori: `Semua`, `Kesehatan`, `Penipuan \& Phishing`, `Bantuan Sosial`, `Politik \& Publik`, `Umum`.

&#x20;  \* Menampilkan badge status berwarna kontras tinggi:

&#x20;    \* `HOAKS` (Merah)

&#x20;    \* `DISINFORMASI / SEBAGIAN BENAR` (Kuning/Amber)

&#x20;    \* `FAKTA` (Hijau)

2\. \*\*FR-02 Detail Klarifikasi Cek Fakta (`/cek-fakta/\[id]`)\*\*

&#x20;  \* Menampilkan judul klaim, narasi klaim yang beredar, status verifikasi, tanggal terbit, penjelasan fakta pelurus, dan tautan sumber rujukan resmi (Komdigi, TurnBackHoax, media kredibel).

&#x20;  \* Tombol salin ringkasan klarifikasi ("Bagikan ke WhatsApp") agar pengguna mudah meneruskan klarifikasi ke grup keluarga/warga.

3\. \*\*FR-03 Lapor Cek Fakta \& Lacak Tiket (`/lapor`)\*\*

&#x20;  \* \*\*Form Pengajuan:\*\* Input teks klaim/pesan berantai, tautan bukti (opsional), kategori, dan nama pelapor (opsional/anonim — tidak wajib mengisi NIK, email, atau nomor HP).

&#x20;  \* Saat berhasil dikirim, sistem menghasilkan kode tiket unik (contoh: `LF-2026-8492`) yang ditampilkan secara jelas untuk pelacakan.

&#x20;  \* \*\*Lacak Tiket:\*\* Input kode tiket untuk melihat status pemeriksaan (`MENUNGGU VERIFIKASI`, `SEDANG DIPERIKSA`, `SELESAI - TERVERIFIKASI`, atau `DITOLAK / TIDAK RELEVAN`) beserta catatan admin.

4\. \*\*FR-04 Modul Literasi Digital (`/literasi` \& `/literasi/\[id]`)\*\*

&#x20;  \* Menampilkan daftar panduan praktis berformat ringkas dan mudah dibaca (contoh: \*Cara Mengenali Tautan Phishing APK\*, \*Langkah Saring Sebelum Sharing\*, \*Ciri Akun Penipuan Mengatasnamakan Instansi\*).

5\. \*\*FR-05 Kuis Interaktif "Fakta atau Hoaks?" (`/kuis`)\*\*

&#x20;  \* Menyajikan 5–10 soal studi kasus pesan berantai/berita dengan pilihan jawaban (`Fakta` atau `Hoaks`).

&#x20;  \* Menampilkan umpan balik/penjelasan langsung setelah pengguna menjawab setiap soal dan skor total di akhir sesi (tanpa menyimpan data identitas pengguna ke server).



\#### B. Admin / Verifikator (Wajib Login — `/admin`)

6\. \*\*FR-06 Autentikasi Admin (`/admin/login`)\*\*

&#x20;  \* Login menggunakan Email dan Password via Supabase Auth (disediakan akun demo untuk kebutuhan penilaian laporan).

7\. \*\*FR-07 Manajemen Laporan Masyarakat (`/admin/laporan`)\*\*

&#x20;  \* Melihat daftar laporan masuk beserta kode tiket dan waktu kirim.

&#x20;  \* Mengubah status laporan dan menambahkan catatan verifikasi.

&#x20;  \* Fitur \*\*"Promosikan ke Katalog Cek Fakta"\*\* (1-klik menyalin isi laporan ke form publikasi cek fakta).

8\. \*\*FR-08 CRUD Katalog Cek Fakta \& Modul Literasi (`/admin/cek-fakta`, `/admin/literasi`)\*\*

&#x20;  \* Tambah, ubah, dan hapus data klarifikasi cek fakta serta artikel modul literasi digital.



\---



\### 3. Kebutuhan Non-Fungsional \& Kepatuhan Etika (Socio-Informatics)

1\. \*\*NFR-01 Pelindungan Data Pribadi (UU No. 27 Tahun 2022):\*\*

&#x20;  \* Menerapkan prinsip \*data minimization\*: akses publik tidak memerlukan registrasi/login, pelaporan bersifat anonim/opsional, dan sistem tidak melacak lokasi GPS maupun cookies iklan.

2\. \*\*NFR-02 Aksesibilitas \& Inklusivitas Digital:\*\*

&#x20;  \* Desain \*mobile-first\* dengan ukuran font dasar minimal `16px`, kontras warna memenuhi standar WCAG AA, tombol sentuh minimal `44x44px`, dan label teks eksplisit (tidak hanya mengandalkan ikon) agar ramah bagi pengguna awam maupun lanjut usia.

3\. \*\*NFR-03 Performa Ringan:\*\*

&#x20;  \* Optimal pada jaringan seluler lambat (3G/4G standar) dengan meminimalkan aset gambar berat dan memanfaatkan Server Components Next.js.



\---



\### 4. Skema Database (Supabase PostgreSQL)



```sql

\-- 1. Tabel Katalog Cek Fakta

create table fact\_checks (

&#x20; id uuid default gen\_random\_uuid() primary key,

&#x20; title text not null,

&#x20; claim\_text text not null,

&#x20; category text not null,

&#x20; status text not null check (status in ('HOAKS', 'FAKTA', 'SEBAGIAN\_BENAR')),

&#x20; explanation text not null,

&#x20; reference\_url text,

&#x20; reference\_name text,

&#x20; created\_at timestamp with time zone default timezone('utc'::text, now()) not null

);



\-- 2. Tabel Laporan Masyarakat

create table reports (

&#x20; id uuid default gen\_random\_uuid() primary key,

&#x20; ticket\_code text unique not null,

&#x20; reporter\_name text default 'Anonim',

&#x20; claim\_content text not null,

&#x20; evidence\_url text,

&#x20; category text not null,

&#x20; status text not null default 'MENUNGGU' check (status in ('MENUNGGU', 'DIPERIKSA', 'SELESAI', 'DITOLAK')),

&#x20; admin\_note text,

&#x20; created\_at timestamp with time zone default timezone('utc'::text, now()) not null

);



\-- 3. Tabel Modul Literasi Digital

create table literacy\_modules (

&#x20; id uuid default gen\_random\_uuid() primary key,

&#x20; title text not null,

&#x20; category text not null,

&#x20; summary text not null,

&#x20; content text not null,

&#x20; read\_time\_minutes int default 3,

&#x20; created\_at timestamp with time zone default timezone('utc'::text, now()) not null

);

