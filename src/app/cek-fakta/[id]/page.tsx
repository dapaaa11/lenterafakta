import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, ExternalLink, Tag } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { MOCK_FACT_CHECKS } from '@/lib/mock-data';
import { formatIndonesianDate } from '@/lib/utils';
import type { FactCheck } from '@/types/database';
import StatusBadge from '@/components/StatusBadge';
import CopyShareButton from '@/components/CopyShareButton';

async function getFactCheckById(id: string): Promise<FactCheck | null> {
  const supabase = await createClient();
  if (!supabase) {
    return MOCK_FACT_CHECKS.find((item) => item.id === id) ?? null;
  }

  const { data, error } = await supabase
    .from('fact_checks')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) {
    return MOCK_FACT_CHECKS.find((item) => item.id === id) ?? null;
  }

  return data as FactCheck;
}

async function FactCheckDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await getFactCheckById(id);

  if (!item) {
    notFound();
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <StatusBadge status={item.status} size="md" />
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-700">
          <Tag className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{item.category}</span>
        </span>
        <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
          <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Terbit {formatIndonesianDate(item.created_at)}</span>
        </span>
      </div>

      <h1 className="mb-6 text-2xl font-extrabold leading-snug text-slate-950 sm:text-3xl">
        {item.title}
      </h1>

      <section
        aria-labelledby="klaim-heading"
        className="mb-6 rounded-xl border-l-4 border-slate-400 bg-slate-50 p-5"
      >
        <h2
          id="klaim-heading"
          className="mb-2 text-sm font-bold uppercase tracking-wider text-slate-600"
        >
          Narasi Klaim yang Beredar
        </h2>
        <p className="text-base leading-relaxed text-slate-900">
          &ldquo;{item.claim_text}&rdquo;
        </p>
      </section>

      <section aria-labelledby="penjelasan-heading" className="mb-6">
        <h2 id="penjelasan-heading" className="mb-2 text-lg font-bold text-slate-950">
          Penjelasan &amp; Fakta Pelurus
        </h2>
        <p className="whitespace-pre-line text-base leading-relaxed text-slate-800">
          {item.explanation}
        </p>
      </section>

      {(item.reference_name || item.reference_url) && (
        <section
          aria-labelledby="rujukan-heading"
          className="mb-8 rounded-xl border border-blue-200 bg-blue-50/70 p-4"
        >
          <h2 id="rujukan-heading" className="mb-1.5 text-sm font-bold text-blue-950">
            Sumber Rujukan Resmi
          </h2>
          <p className="text-base font-medium text-slate-900">
            {item.reference_name || 'Instansi / Media Kredibel'}
          </p>
          {item.reference_url && (
            <a
              href={item.reference_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-blue-800 underline hover:text-blue-950"
            >
              <span className="break-all">{item.reference_url}</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          )}
        </section>
      )}

      <div className="border-t border-slate-200 pt-6">
        <h2 className="mb-3 text-base font-bold text-slate-900">
          Bantu Lawan Hoaks — Bagikan Klarifikasi Ini
        </h2>
        <CopyShareButton item={item} />
      </div>
    </article>
  );
}

export default function FactCheckDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Link
        href="/"
        className="mb-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Kembali ke Katalog Cek Fakta</span>
      </Link>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-base text-slate-600">
            Memuat detail klarifikasi...
          </div>
        }
      >
        <FactCheckDetailContent params={params} />
      </Suspense>
    </div>
  );
}
