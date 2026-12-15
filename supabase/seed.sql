-- ============================================================
-- LenteraFakta — Data Awal (Seed Data) Bahasa Indonesia
-- Jalankan setelah supabase/schema.sql
-- ============================================================

-- 1. Seed Data Katalog Cek Fakta
insert into fact_checks (title, claim_text, category, status, explanation, reference_url, reference_name) values
(
  'Tautan Pendaftaran Bansos PKH Rp2,4 Juta via Aplikasi Pesan',
  'Beredar pesan berantai di WhatsApp berisi tautan pendaftaran Bantuan Sosial PKH tahap terbaru senilai Rp2,4 juta yang meminta warga memasukkan nomor HP, kode OTP, dan data KTP.',
  'Bantuan Sosial',
  'HOAKS',
  'Kementerian Sosial RI menegaskan bahwa pendaftaran dan pengecekan penerima Program Keluarga Harapan (PKH) tidak pernah dilakukan melalui tautan acak di pesan berantai atau meminta kode OTP. Informasi resmi penerima bansos hanya tersedia melalui situs cekbansos.kemensos.go.id atau aplikasi resmi Cek Bansos di Play Store.',
  'https://cekbansos.kemensos.go.id',
  'Kementerian Sosial RI (Cek Bansos)'
),
(
  'Undangan Pernikahan Format .APK yang Menguras Saldo Rekening',
  'Beredar pesan dari nomor tidak dikenal mengaku kerabat lama dan mengirimkan file bertuliskan "Undangan_Pernikahan.apk" untuk segera dibuka.',
  'Penipuan & Phishing',
  'HOAKS',
  'File berformat .apk bukan dokumen gambar atau PDF, melainkan aplikasi Android berbahaya (malware). Jika diinstal, pelaku dapat membaca SMS masuk termasuk kode OTP perbankan dan mengambil alih akun mobile banking korban. Jangan pernah mengunduh atau memasang file .apk dari pesan pribadi.',
  'https://turnbackhoax.id',
  'MAFINDO / TurnBackHoax'
),
(
  'Minum Air Es Setelah Makan Menyebabkan Kanker Usus',
  'Unggahan di media sosial mengklaim bahwa meminum air dingin atau air es sesaat setelah makan akan membekukan lemak makanan di usus dan memicu kanker.',
  'Kesehatan',
  'HOAKS',
  'Secara medis, air yang diminum akan segera menyesuaikan dengan suhu tubuh manusia sekitar 37 derajat Celsius saat melewati kerongkongan dan lambung. Lemak makanan dicerna oleh enzim dan asam lambung, bukan dibekukan oleh suhu air. Klaim ini tidak memiliki dasar ilmiah.',
  'https://kemkes.go.id',
  'Kementerian Kesehatan RI'
),
(
  'Pemutihan Pajak Kendaraan Bermotor Berlaku Nasional Sepanjang Tahun',
  'Beredar informasi bahwa seluruh provinsi di Indonesia memberlakukan program pemutihan denda pajak kendaraan bermotor tanpa batas waktu.',
  'Politik & Publik',
  'SEBAGIAN_BENAR',
  'Program pemutihan atau penghapusan denda pajak kendaraan bermotor memang ada, tetapi kebijakan, syarat, dan jadwal berlakunya berbeda-beda di setiap pemerintah provinsi (Bapenda/Samsat masing-masing daerah) dan selalu memiliki periode waktu terbatas, bukan berlaku nasional tanpa batas waktu.',
  'https://komdigi.go.id',
  'Kementerian Komunikasi dan Digital RI'
),
(
  'Layanan Darurat Nasional 112 Gratis dan Dapat Dihubungi Tanpa Pulsa',
  'Informasi yang beredar di grup warga menyebutkan bahwa nomor panggilan darurat 112 dapat dihubungi secara gratis bahkan saat ponsel tidak memiliki pulsa.',
  'Umum',
  'FAKTA',
  'Benar. Layanan panggilan darurat 112 adalah nomor tunggal panggilan darurat nasional yang dikelola pemerintah daerah bekerja sama dengan Komdigi. Masyarakat dapat menghubungi 112 secara gratis tanpa pulsa untuk melaporkan kebakaran, kecelakaan, kondisi medis darurat, atau gangguan keamanan.',
  'https://komdigi.go.id',
  'Kementerian Komunikasi dan Digital RI'
),
(
  'Pesan Peringatan Akun Diblokir dari Nomor Mengatasnamakan Bank Resmi',
  'Warga menerima pesan SMS atau WhatsApp berlogo bank yang menyatakan rekening akan diblokir jika tidak mengklik tautan pembaruan tarif transfer dalam 24 jam.',
  'Penipuan & Phishing',
  'HOAKS',
  'Modus ini adalah rekayasa sosial (phishing) yang memancing kepanikan korban agar mengisi PIN, kata sandi, atau kode OTP di situs palsu. Bank resmi tidak pernah mengirimkan tautan pembaruan tarif melalui WhatsApp pribadi atau meminta data rahasia nasabah.',
  'https://ojk.go.id',
  'Otoritas Jasa Keuangan (OJK)'
);

-- 2. Seed Data Laporan Masyarakat
insert into reports (ticket_code, reporter_name, claim_content, evidence_url, category, status, admin_note) values
(
  'LF-2026-8492',
  'Warga RT 04',
  'Ada pesan berantai di grup keluarga tentang pembagian kuota internet gratis 50GB dari pemerintah dengan syarat klik link tertentu dan bagikan ke 10 grup.',
  'https://contoh-tautan-mencurigakan.example',
  'Penipuan & Phishing',
  'SELESAI',
  'Sudah diverifikasi sebagai HOAKS/Phishing. Pemerintah tidak mengadakan pembagian kuota dengan syarat menyebarkan pesan ke grup. Jangan klik tautan tersebut.'
),
(
  'LF-2026-3105',
  'Anonim',
  'Kabar bahwa puskesmas keliling gratis akan datang ke kelurahan setiap hari Minggu tanpa membawa KTP.',
  null,
  'Kesehatan',
  'DIPERIKSA',
  'Tim verifikator sedang mengonfirmasi jadwal resmi ke Dinas Kesehatan setempat.'
),
(
  'LF-2026-5721',
  'Ibu Sari',
  'Info lowongan kerja BUMN tanpa tes melalui jalur WhatsApp berbayar biaya administrasi Rp250.000.',
  null,
  'Penipuan & Phishing',
  'MENUNGGU',
  null
);

-- 3. Seed Data Modul Literasi Digital
insert into literacy_modules (title, category, summary, content, read_time_minutes) values
(
  'Cara Mengenali Tautan Phishing dan File .APK Berbahaya',
  'Keamanan Digital',
  'Pelajari ciri-ciri pesan penipuan berkedok undangan, paket kurir, atau surat tilang yang menyertakan file .apk atau tautan palsu.',
  'Penipuan digital melalui pesan instan sering memanfaatkan rasa panik atau penasaran penerima. Pelaku biasanya mengaku sebagai kurir ekspedisi, kerabat yang mengundang pernikahan, atau petugas bank.

Langkah pencegahan yang wajib dilakukan:
1. Periksa ekstensi file: Dokumen undangan atau resi asli umumnya berformat .pdf atau gambar (.jpg/.png), BUKAN .apk.
2. Jangan terburu-buru mengeklik tautan singkat atau domain aneh yang bukan situs resmi pemerintah (.go.id) atau perusahaan terkait.
3. Jangan pernah memberikan kode OTP, PIN, atau kata sandi kepada siapa pun, termasuk pihak yang mengaku petugas resmi.
4. Jika telanjur mengunduh file .apk, segera hapus sebelum dipasang. Jika sudah terpasang, matikan koneksi internet, copot aplikasi tersebut, dan segera hubungi bank untuk pemblokiran sementara.',
  4
),
(
  'Langkah Saring Sebelum Sharing di Grup Keluarga',
  'Etika & Verifikasi',
  'Panduan praktis 3 langkah cepat sebelum meneruskan pesan berantai atau berita menghebohkan ke grup WhatsApp.',
  'Informasi hoaks paling cepat menyebar melalui grup keluarga dan lingkungan karena adanya rasa percaya antaranggota grup. Sebelum menekan tombol teruskan (forward), terapkan prinsip Saring Sebelum Sharing:

1. Cek Sumbernya: Apakah pesan mencantumkan sumber resmi yang jelas, atau hanya bertuliskan "Info dari grup sebelah"?
2. Cek Nadanya: Pesan hoaks sering memakai huruf kapital berlebihan, kalimat memaksa ("Sebarkan ke 10 orang!"), atau memicu emosi marah dan takut.
3. Cek Kebenarannya: Gunakan fitur pencarian di LenteraFakta, situs turnbackhoax.id, atau situs berita tepercaya untuk memastikan kebenaran klaim tersebut.',
  3
),
(
  'Ciri Akun Penipuan yang Mengatasnamakan Instansi Resmi',
  'Perlindungan Konsumen',
  'Ketahui perbedaan akun resmi instansi pemerintah/bank dengan akun palsu yang sering digunakan untuk penipuan.',
  'Banyak pelaku penipuan membuat akun media sosial atau WhatsApp yang memakai logo instansi pemerintah, BUMN, atau bank ternama.

Perhatikan ciri-ciri berikut untuk membedakannya:
1. Nomor Pribadi vs Akun Bisnis Terverifikasi: Akun resmi instansi atau bank memiliki centang verifikasi resmi dan tidak memakai nomor seluler biasa untuk meminta transfer uang.
2. Alamat Situs Web: Situs resmi pemerintah Indonesia selalu berakhiran .go.id. Waspadai situs tiruan seperti .blogspot.com, .xyz, atau domain gratisan lainnya.
3. Permintaan Biaya Administrasi: Pendaftaran bantuan sosial resmi maupun rekrutmen BUMN resmi tidak pernah memungut biaya pendaftaran melalui rekening pribadi.',
  3
),
(
  'Menjaga Data Pribadi Sesuai Prinsip Perlindungan Data',
  'Privasi Digital',
  'Mengapa kita tidak boleh sembarangan mengunggah foto KTP, KK, atau kode OTP di formulir online yang tidak jelas.',
  'Data kependudukan seperti NIK, foto KTP, swafoto memegang KTP, nomor rekening, dan kode OTP merupakan data pribadi sensitif yang dilindungi oleh UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.

Tips melindungi data pribadi Anda:
1. Hindari mengisi formulir daring dari tautan tidak resmi yang meminta NIK, nomor kartu ATM, atau foto KTP.
2. Gunakan platform cek fakta atau layanan publik yang menerapkan prinsip minimisasi data (tidak meminta data pribadi jika tidak diperlukan).
3. Aktifkan verifikasi dua langkah (Two-Step Verification) di aplikasi WhatsApp dan email Anda agar akun tidak mudah dibajak.',
  4
);
