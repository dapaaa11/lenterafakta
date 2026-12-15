import Link from 'next/link';
import { Lock, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <div>
            <div className="mb-2 flex items-center gap-2 text-blue-950">
              <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="text-base font-bold">LenteraFakta</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-700">
              Aplikasi pendampingan literasi digital dan cek fakta hoaks untuk
              masyarakat umum. Membantu warga menyaring informasi sebelum
              membagikan ke grup keluarga maupun media sosial.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-1.5 flex items-center gap-2 text-sm font-bold text-slate-900">
              <Lock className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>Komitmen Privasi &amp; Pelindungan Data (UU No. 27/2022)</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-700">
              LenteraFakta menerapkan prinsip minimisasi data: akses publik tidak
              memerlukan login, pelaporan hoaks dapat dilakukan secara anonim tanpa
              NIK, email, atau nomor HP, serta tanpa pelacakan lokasi GPS maupun
              cookies iklan.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 text-sm text-slate-600">
          <p>&copy; 2026 LenteraFakta — Mata Kuliah Sosio Informatika.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/" className="inline-flex min-h-[44px] items-center hover:text-blue-900 hover:underline">
              Katalog Cek Fakta
            </Link>
            <Link href="/lapor" className="inline-flex min-h-[44px] items-center hover:text-blue-900 hover:underline">
              Lapor Hoaks
            </Link>
            <Link href="/literasi" className="inline-flex min-h-[44px] items-center hover:text-blue-900 hover:underline">
              Modul Literasi
            </Link>
            <Link href="/kuis" className="inline-flex min-h-[44px] items-center hover:text-blue-900 hover:underline">
              Kuis Interaktif
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
