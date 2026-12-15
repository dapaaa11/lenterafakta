import type { FactCheck, ReportStatus } from '@/types/database';

/**
 * Menormalkan URL Supabase (menghapus trailing slash atau suffix /rest/v1 jika ada).
 */
export function normalizeSupabaseUrl(url: string | undefined): string {
  if (!url) return '';
  return url
    .trim()
    .replace(/\/rest\/v1\/?$/i, '')
    .replace(/\/+$/, '');
}

/**
 * Memeriksa apakah kredensial Supabase telah dikonfigurasi di environment variables.
 */
export function isSupabaseConfigured(): boolean {
  const url = normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  return Boolean(
    url &&
      key &&
      url.startsWith('http') &&
      !url.includes('your-project-id') &&
      !key.includes('your-anon-key')
  );
}

/**
 * Memformat tanggal ISO menjadi format Bahasa Indonesia yang mudah dibaca.
 */
export function formatIndonesianDate(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) {
    return dateString;
  }
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/**
 * Menghasilkan kode tiket unik berformat LF-YYYY-XXXX.
 */
export function generateTicketCode(): string {
  const year = new Date().getFullYear();
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `LF-${year}-${randomDigits}`;
}

/**
 * Memetakan status laporan database ke label Bahasa Indonesia yang jelas bagi masyarakat.
 */
export function getReportStatusMeta(status: ReportStatus): {
  label: string;
  description: string;
  badgeClass: string;
} {
  switch (status) {
    case 'MENUNGGU':
      return {
        label: 'MENUNGGU VERIFIKASI',
        description: 'Laporan Anda telah masuk ke antrean tim verifikator LenteraFakta.',
        badgeClass: 'bg-slate-100 text-slate-800 border-slate-300',
      };
    case 'DIPERIKSA':
      return {
        label: 'SEDANG DIPERIKSA',
        description: 'Tim verifikator sedang menelusuri bukti dan sumber resmi terkait klaim ini.',
        badgeClass: 'bg-amber-100 text-amber-900 border-amber-400',
      };
    case 'SELESAI':
      return {
        label: 'SELESAI - TERVERIFIKASI',
        description: 'Pemeriksaan telah selesai. Silakan baca catatan verifikasi di bawah ini.',
        badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-400',
      };
    case 'DITOLAK':
      return {
        label: 'DITOLAK / TIDAK RELEVAN',
        description: 'Laporan tidak dapat diproses lebih lanjut (informasi kurang jelas atau di luar cakupan).',
        badgeClass: 'bg-rose-100 text-rose-900 border-rose-400',
      };
  }
}

/**
 * Menyusun teks ringkasan klarifikasi yang siap disalin dan dibagikan ke WhatsApp.
 */
export function buildWhatsAppShareText(item: FactCheck, pageUrl?: string): string {
  const statusLabel =
    item.status === 'HOAKS'
      ? 'HOAKS (SALAH)'
      : item.status === 'SEBAGIAN_BENAR'
      ? 'DISINFORMASI / SEBAGIAN BENAR'
      : 'FAKTA (BENAR)';

  const lines = [
    `*[KLARIFIKASI LENTERAFAKTA]*`,
    `Status: *${statusLabel}*`,
    `Topik: ${item.title}`,
    ``,
    `Klaim yang beredar:`,
    `"${item.claim_text}"`,
    ``,
    `Fakta Pelurus:`,
    `${item.explanation}`,
  ];

  if (item.reference_name || item.reference_url) {
    lines.push(
      ``,
      `Sumber Rujukan: ${item.reference_name ?? 'Sumber Resmi'}${
        item.reference_url ? ` (${item.reference_url})` : ''
      }`
    );
  }

  if (pageUrl) {
    lines.push(``, `Baca selengkapnya: ${pageUrl}`);
  }

  return lines.join('\n');
}
