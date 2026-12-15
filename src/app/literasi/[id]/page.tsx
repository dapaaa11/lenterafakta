import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, HelpCircle, Tag } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { MOCK_LITERACY_MODULES } from '@/lib/mock-data';
import { formatIndonesianDate } from '@/lib/utils';
import type { LiteracyModule } from '@/types/database';

async function getLiteracyModuleById(id: string): Promise<LiteracyModule | null> {
  const supabase = await createClient();
  if (!supabase) {
    return MOCK_LITERACY_MODULES.find((m) => m.id === id) ?? null;
  }

  const { data, error } = await supabase
    .from('literacy_modules')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) {
    return MOCK_LITERACY_MODULES.find((m) => m.id === id) ?? null;
  }

  return data as LiteracyModule;
}

async function LiterasiDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const mod = await getLiteracyModuleById(id);

  if (!mod) {
    notFound();
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-bold text-blue-900">
          <Tag className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{mod.category}</span>
        </span>
        <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
          <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{mod.read_time_minutes} menit baca</span>
        </span>
        <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
          <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{formatIndonesianDate(mod.created_at)}</span>
        </span>
      </div>

      <h1 className="mb-4 text-2xl font-extrabold leading-snug text-slate-950 sm:text-3xl">
        {mod.title}
      </h1>

      <p className="mb-6 rounded-xl border-l-4 border-blue-800 bg-slate-50 p-4 text-base font-medium text-slate-800">
        {mod.summary}
      </p>

      <div className="whitespace-pre-line text-base leading-relaxed text-slate-800">
        {mod.content}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
        <p className="text-sm font-medium text-slate-700">
          Sudah paham materinya? Uji ketelitian Anda lewat kuis singkat.
        </p>
        <Link
          href="/kuis"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-800"
        >
          <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Mulai Kuis Fakta atau Hoaks</span>
        </Link>
      </div>
    </article>
  );
}

export default function LiterasiDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Link
        href="/literasi"
        className="mb-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Kembali ke Daftar Modul Literasi</span>
      </Link>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-base text-slate-600">
            Memuat modul literasi...
          </div>
        }
      >
        <LiterasiDetailContent params={params} />
      </Suspense>
    </div>
  );
}
