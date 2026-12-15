import { Suspense } from 'react';
import Link from 'next/link';
import { BookOpen, FileWarning, HelpCircle, ShieldCheck } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { MOCK_FACT_CHECKS } from '@/lib/mock-data';
import type { FactCheck } from '@/types/database';
import FactCheckCatalogClient from '@/components/FactCheckCatalogClient';

async function getFactChecks(): Promise<{ items: FactCheck[]; usingMock: boolean }> {
  const supabase = await createClient();
  if (!supabase) {
    return { items: MOCK_FACT_CHECKS, usingMock: true };
  }

  const { data, error } = await supabase
    .from('fact_checks')
    .select('*')
    .order('created_at', { ascending: false });

  if (error || !data) {
    return { items: MOCK_FACT_CHECKS, usingMock: true };
  }

  return { items: data as FactCheck[], usingMock: false };
}

async function CatalogSection() {
  const { items, usingMock } = await getFactChecks();

  return (
    <>
      {usingMock && (
        <div className="mx-auto mt-6 max-w-6xl px-4 sm:px-6">
          <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950">
            <strong>Mode Simulasi Lokal:</strong> Kredensial Supabase belum diatur di{' '}
            <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-xs">
              .env.local
            </code>
            , sehingga katalog menampilkan data contoh Bahasa Indonesia.
          </div>
        </div>
      )}

      <FactCheckCatalogClient initialItems={items} />
    </>
  );
}

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-blue-950 to-blue-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-800/80 px-4 py-1.5 text-sm font-semibold text-blue-100">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Gratis, Tanpa Login, &amp; Ramah Privasi</span>
            </div>

            <h1 className="mb-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              Saring Sebelum Sharing. Periksa Kebenaran Informasi di Sini.
            </h1>

            <p className="mb-7 text-base leading-relaxed text-blue-100 sm:text-lg">
              LenteraFakta membantu masyarakat memeriksa klaim pesan berantai, tautan
              mencurigakan, dan kabar viral dengan penjelasan yang jelas serta
              rujukan sumber resmi.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/lapor"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-base font-bold text-slate-950 transition-colors hover:bg-amber-300"
              >
                <FileWarning className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Laporkan Dugaan Hoaks</span>
              </Link>

              <Link
                href="/kuis"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-blue-300/60 bg-blue-800/60 px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-blue-800"
              >
                <HelpCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Ikuti Kuis Fakta atau Hoaks</span>
              </Link>

              <Link
                href="/literasi"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-blue-300/60 bg-transparent px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-blue-800/50"
              >
                <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Baca Panduan Literasi</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-4 py-8 text-base text-slate-600 sm:px-6">
            Memuat katalog cek fakta...
          </div>
        }
      >
        <CatalogSection />
      </Suspense>
    </div>
  );
}
