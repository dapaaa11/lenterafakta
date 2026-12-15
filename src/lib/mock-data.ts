import type {
  FactCheck,
  LiteracyModule,
  QuizQuestion,
  Report,
} from '@/types/database';

export const MOCK_FACT_CHECKS: FactCheck[] = [
  {
    id: 'fc-1',
    title: 'Tautan Pendaftaran Bansos PKH Rp2,4 Juta via Aplikasi Pesan',
    claim_text:
      'Beredar pesan berantai di WhatsApp berisi tautan pendaftaran Bantuan Sosial PKH tahap terbaru senilai Rp2,4 juta yang meminta warga memasukkan nomor HP, kode OTP, dan data KTP.',
    category: 'Bantuan Sosial',
    status: 'HOAKS',
    explanation:
      'Kementerian Sosial RI menegaskan bahwa pendaftaran dan pengecekan penerima Program Keluarga Harapan (PKH) tidak pernah dilakukan melalui tautan acak di pesan berantai atau meminta kode OTP. Informasi resmi penerima bansos hanya tersedia melalui situs cekbansos.kemensos.go.id atau aplikasi resmi Cek Bansos di Play Store.',
    reference_url: 'https://cekbansos.kemensos.go.id',
    reference_name: 'Kementerian Sosial RI (Cek Bansos)',
    created_at: '2026-12-10T08:00:00Z',
  },
  {
    id: 'fc-2',
    title: 'Undangan Pernikahan Format .APK yang Menguras Saldo Rekening',
    claim_text:
      'Beredar pesan dari nomor tidak dikenal mengaku kerabat lama dan mengirimkan file bertuliskan "Undangan_Pernikahan.apk" untuk segera dibuka.',
    category: 'Penipuan & Phishing',
    status: 'HOAKS',
    explanation:
      'File berformat .apk bukan dokumen gambar atau PDF, melainkan aplikasi Android berbahaya (malware). Jika diinstal, pelaku dapat membaca SMS masuk termasuk kode OTP perbankan dan mengambil alih akun mobile banking korban. Jangan pernah mengunduh atau memasang file .apk dari pesan pribadi.',
    reference_url: 'https://turnbackhoax.id',
    reference_name: 'MAFINDO / TurnBackHoax',
    created_at: '2026-12-09T10:30:00Z',
  },
  {
    id: 'fc-3',
    title: 'Minum Air Es Setelah Makan Menyebabkan Kanker Usus',
    claim_text:
      'Unggahan di media sosial mengklaim bahwa meminum air dingin atau air es sesaat setelah makan akan membekukan lemak makanan di usus dan memicu kanker.',
    category: 'Kesehatan',
    status: 'HOAKS',
    explanation:
      'Secara medis, air yang diminum akan segera menyesuaikan dengan suhu tubuh manusia sekitar 37 derajat Celsius saat melewati kerongkongan dan lambung. Lemak makanan dicerna oleh enzim dan asam lambung, bukan dibekukan oleh suhu air. Klaim ini tidak memiliki dasar ilmiah.',
    reference_url: 'https://kemkes.go.id',
    reference_name: 'Kementerian Kesehatan RI',
    created_at: '2026-12-08T14:15:00Z',
  },
  {
    id: 'fc-4',
    title: 'Pemutihan Pajak Kendaraan Bermotor Berlaku Nasional Sepanjang Tahun',
    claim_text:
      'Beredar informasi bahwa seluruh provinsi di Indonesia memberlakukan program pemutihan denda pajak kendaraan bermotor tanpa batas waktu.',
    category: 'Politik & Publik',
    status: 'SEBAGIAN_BENAR',
    explanation:
      'Program pemutihan atau penghapusan denda pajak kendaraan bermotor memang ada, tetapi kebijakan, syarat, dan jadwal berlakunya berbeda-beda di setiap pemerintah provinsi (Bapenda/Samsat masing-masing daerah) dan selalu memiliki periode waktu terbatas, bukan berlaku nasional tanpa batas waktu.',
    reference_url: 'https://komdigi.go.id',
    reference_name: 'Kementerian Komunikasi dan Digital RI',
    created_at: '2026-12-07T09:00:00Z',
  },
  {
    id: 'fc-5',
    title: 'Layanan Darurat Nasional 112 Gratis dan Dapat Dihubungi Tanpa Pulsa',
    claim_text:
      'Informasi yang beredar di grup warga menyebutkan bahwa nomor panggilan darurat 112 dapat dihubungi secara gratis bahkan saat ponsel tidak memiliki pulsa.',
    category: 'Umum',
    status: 'FAKTA',
    explanation:
      'Benar. Layanan panggilan darurat 112 adalah nomor tunggal panggilan darurat nasional yang dikelola pemerintah daerah bekerja sama dengan Komdigi. Masyarakat dapat menghubungi 112 secara gratis tanpa pulsa untuk melaporkan kebakaran, kecelakaan, kondisi medis darurat, atau gangguan keamanan.',
    reference_url: 'https://komdigi.go.id',
    reference_name: 'Kementerian Komunikasi dan Digital RI',
    created_at: '2026-12-06T11:45:00Z',
  },
  {
    id: 'fc-6',
    title: 'Pesan Peringatan Akun Diblokir dari Nomor Mengatasnamakan Bank Resmi',
    claim_text:
      'Warga menerima pesan SMS atau WhatsApp berlogo bank yang menyatakan rekening akan diblokir jika tidak mengklik tautan pembaruan tarif transfer dalam 24 jam.',
    category: 'Penipuan & Phishing',
    status: 'HOAKS',
    explanation:
      'Modus ini adalah rekayasa sosial (phishing) yang memancing kepanikan korban agar mengisi PIN, kata sandi, atau kode OTP di situs palsu. Bank resmi tidak pernah mengirimkan tautan pembaruan tarif melalui WhatsApp pribadi atau meminta data rahasia nasabah.',
    reference_url: 'https://ojk.go.id',
    reference_name: 'Otoritas Jasa Keuangan (OJK)',
    created_at: '2026-12-05T16:20:00Z',
  },
];

export const MOCK_LITERACY_MODULES: LiteracyModule[] = [
  {
    id: 'lm-1',
    title: 'Cara Mengenali Tautan Phishing dan File .APK Berbahaya',
    category: 'Keamanan Digital',
    summary:
      'Pelajari ciri-ciri pesan penipuan berkedok undangan, paket kurir, atau surat tilang yang menyertakan file .apk atau tautan palsu.',
    content: `Penipuan digital melalui pesan instan sering memanfaatkan rasa panik atau penasaran penerima. Pelaku biasanya mengaku sebagai kurir ekspedisi, kerabat yang mengundang pernikahan, atau petugas bank.

Langkah pencegahan yang wajib dilakukan:
1. Periksa ekstensi file: Dokumen undangan atau resi asli umumnya berformat .pdf atau gambar (.jpg/.png), BUKAN .apk.
2. Jangan terburu-buru mengeklik tautan singkat atau domain aneh yang bukan situs resmi pemerintah (.go.id) atau perusahaan terkait.
3. Jangan pernah memberikan kode OTP, PIN, atau kata sandi kepada siapa pun, termasuk pihak yang mengaku petugas resmi.
4. Jika telanjur mengunduh file .apk, segera hapus sebelum dipasang. Jika sudah terpasang, matikan koneksi internet, copot aplikasi tersebut, dan segera hubungi bank untuk pemblokiran sementara.`,
    read_time_minutes: 4,
    created_at: '2026-12-01T08:00:00Z',
  },
  {
    id: 'lm-2',
    title: 'Langkah Saring Sebelum Sharing di Grup Keluarga',
    category: 'Etika & Verifikasi',
    summary:
      'Panduan praktis 3 langkah cepat sebelum meneruskan pesan berantai atau berita menghebohkan ke grup WhatsApp.',
    content: `Informasi hoaks paling cepat menyebar melalui grup keluarga dan lingkungan karena adanya rasa percaya antaranggota grup. Sebelum menekan tombol teruskan (forward), terapkan prinsip Saring Sebelum Sharing:

1. Cek Sumbernya: Apakah pesan mencantumkan sumber resmi yang jelas, atau hanya bertuliskan "Info dari grup sebelah"?
2. Cek Nadanya: Pesan hoaks sering memakai huruf kapital berlebihan, kalimat memaksa ("Sebarkan ke 10 orang!"), atau memicu emosi marah dan takut.
3. Cek Kebenarannya: Gunakan fitur pencarian di LenteraFakta, situs turnbackhoax.id, atau situs berita tepercaya untuk memastikan kebenaran klaim tersebut.`,
    read_time_minutes: 3,
    created_at: '2026-12-02T09:00:00Z',
  },
  {
    id: 'lm-3',
    title: 'Ciri Akun Penipuan yang Mengatasnamakan Instansi Resmi',
    category: 'Perlindungan Konsumen',
    summary:
      'Ketahui perbedaan akun resmi instansi pemerintah/bank dengan akun palsu yang sering digunakan untuk penipuan.',
    content: `Banyak pelaku penipuan membuat akun media sosial atau WhatsApp yang memakai logo instansi pemerintah, BUMN, atau bank ternama.

Perhatikan ciri-ciri berikut untuk membedakannya:
1. Nomor Pribadi vs Akun Bisnis Terverifikasi: Akun resmi instansi atau bank memiliki centang verifikasi resmi dan tidak memakai nomor seluler biasa untuk meminta transfer uang.
2. Alamat Situs Web: Situs resmi pemerintah Indonesia selalu berakhiran .go.id. Waspadai situs tiruan seperti .blogspot.com, .xyz, atau domain gratisan lainnya.
3. Permintaan Biaya Administrasi: Pendaftaran bantuan sosial resmi maupun rekrutmen BUMN resmi tidak pernah memungut biaya pendaftaran melalui rekening pribadi.`,
    read_time_minutes: 3,
    created_at: '2026-12-03T10:00:00Z',
  },
  {
    id: 'lm-4',
    title: 'Menjaga Data Pribadi Sesuai Prinsip Perlindungan Data',
    category: 'Privasi Digital',
    summary:
      'Mengapa kita tidak boleh sembarangan mengunggah foto KTP, KK, atau kode OTP di formulir online yang tidak jelas.',
    content: `Data kependudukan seperti NIK, foto KTP, swafoto memegang KTP, nomor rekening, dan kode OTP merupakan data pribadi sensitif yang dilindungi oleh UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.

Tips melindungi data pribadi Anda:
1. Hindari mengisi formulir daring dari tautan tidak resmi yang meminta NIK, nomor kartu ATM, atau foto KTP.
2. Gunakan platform cek fakta atau layanan publik yang menerapkan prinsip minimisasi data (tidak meminta data pribadi jika tidak diperlukan).
3. Aktifkan verifikasi dua langkah (Two-Step Verification) di aplikasi WhatsApp dan email Anda agar akun tidak mudah dibajak.`,
    read_time_minutes: 4,
    created_at: '2026-12-04T11:00:00Z',
  },
];

export const MOCK_REPORTS: Report[] = [
  {
    id: 'rep-1',
    ticket_code: 'LF-2026-8492',
    reporter_name: 'Warga RT 04',
    claim_content:
      'Ada pesan berantai di grup keluarga tentang pembagian kuota internet gratis 50GB dari pemerintah dengan syarat klik link tertentu dan bagikan ke 10 grup.',
    evidence_url: 'https://contoh-tautan-mencurigakan.example',
    category: 'Penipuan & Phishing',
    status: 'SELESAI',
    admin_note:
      'Sudah diverifikasi sebagai HOAKS/Phishing. Pemerintah tidak mengadakan pembagian kuota dengan syarat menyebarkan pesan ke grup. Jangan klik tautan tersebut.',
    created_at: '2026-12-11T09:15:00Z',
  },
  {
    id: 'rep-2',
    ticket_code: 'LF-2026-3105',
    reporter_name: 'Anonim',
    claim_content:
      'Kabar bahwa puskesmas keliling gratis akan datang ke kelurahan setiap hari Minggu tanpa membawa KTP.',
    evidence_url: null,
    category: 'Kesehatan',
    status: 'DIPERIKSA',
    admin_note:
      'Tim verifikator sedang mengonfirmasi jadwal resmi ke Dinas Kesehatan setempat.',
    created_at: '2026-12-12T13:40:00Z',
  },
  {
    id: 'rep-3',
    ticket_code: 'LF-2026-5721',
    reporter_name: 'Ibu Sari',
    claim_content:
      'Info lowongan kerja BUMN tanpa tes melalui jalur WhatsApp berbayar biaya administrasi Rp250.000.',
    evidence_url: null,
    category: 'Penipuan & Phishing',
    status: 'MENUNGGU',
    admin_note: null,
    created_at: '2026-12-13T15:10:00Z',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    caseTitle: 'Pesan Undangan Nikah .APK',
    claimText:
      'Nomor tidak dikenal mengirim pesan: "Mohon maaf mengganggu, ini undangan pernikahan adik saya minggu depan. Silakan buka file Undangan_Resmi.apk berikut."',
    category: 'Penipuan & Phishing',
    correctAnswer: 'HOAKS',
    explanation:
      'File berekstensi .apk adalah aplikasi Android berbahaya (malware) yang dapat mencuri SMS berisi kode OTP perbankan. Undangan digital asli biasanya berupa tautan web resmi, gambar (.jpg/.png), atau PDF.',
    sourceHint: 'MAFINDO / TurnBackHoax & Polri Cyber Crime',
  },
  {
    id: 'q2',
    caseTitle: 'Nomor Darurat Nasional 112',
    claimText:
      'Warga dapat menghubungi nomor panggilan darurat 112 secara gratis tanpa pulsa untuk melaporkan kebakaran, kecelakaan, atau kondisi medis darurat.',
    category: 'Umum',
    correctAnswer: 'FAKTA',
    explanation:
      'Benar. Layanan 112 adalah nomor tunggal panggilan darurat nasional dari Komdigi dan pemerintah daerah yang dapat dihubungi gratis, bahkan saat ponsel tidak memiliki pulsa.',
    sourceHint: 'Kementerian Komunikasi dan Digital RI',
  },
  {
    id: 'q3',
    caseTitle: 'Link Bansos Cair Hari Ini Wajib Isi OTP',
    claimText:
      '"SELAMAT! Anda terpilih menerima Bansos Tunai Rp2.400.000. Segera klaim di bit.ly/bansos-cepat dan masukkan kode OTP yang dikirim ke HP Anda!"',
    category: 'Bantuan Sosial',
    correctAnswer: 'HOAKS',
    explanation:
      'Penyaluran bansos resmi Kemensos tidak pernah menggunakan tautan pemendek acak (bit.ly) dan tidak pernah meminta kode OTP. Cek penerima resmi hanya di cekbansos.kemensos.go.id.',
    sourceHint: 'Kementerian Sosial RI',
  },
  {
    id: 'q4',
    caseTitle: 'Air Es Membekukan Lemak di Usus',
    claimText:
      'Minum air dingin setelah makan makanan berlemak akan membuat lemak membeku di usus dan langsung menyebabkan kanker usus.',
    category: 'Kesehatan',
    correctAnswer: 'HOAKS',
    explanation:
      'Suhu air yang diminum akan segera menyesuaikan dengan suhu tubuh (~37°C). Pencernaan lemak dilakukan oleh enzim dan asam lambung, sehingga air es tidak membekukan lemak di usus.',
    sourceHint: 'Kementerian Kesehatan RI',
  },
  {
    id: 'q5',
    caseTitle: 'Domain Resmi Pemerintah Berakhiran .go.id',
    claimText:
      'Situs web resmi instansi pemerintah pusat maupun daerah di Indonesia menggunakan domain resmi berakhiran .go.id.',
    category: 'Keamanan Digital',
    correctAnswer: 'FAKTA',
    explanation:
      'Benar. Domain .go.id dikelola secara resmi dan hanya diberikan kepada lembaga pemerintah Indonesia. Situs layanan publik yang memakai domain gratisan (.blogspot, .xyz) patut dicurigai.',
    sourceHint: 'PANDI & Komdigi RI',
  },
  {
    id: 'q6',
    caseTitle: 'Pesan Ancaman Blokir Rekening Bank',
    claimText:
      'Pesan WhatsApp dari nomor HP biasa berfoto profil logo bank: "Rekening Anda akan diblokir permanen hari ini karena perubahan tarif. Klik link ini dan masukkan PIN ATM Anda."',
    category: 'Penipuan & Phishing',
    correctAnswer: 'HOAKS',
    explanation:
      'Ini adalah modus phishing. Bank resmi tidak pernah meminta nasabah memasukkan PIN, kata sandi, atau kode OTP melalui tautan di pesan WhatsApp dari nomor pribadi.',
    sourceHint: 'Otoritas Jasa Keuangan (OJK)',
  },
];
