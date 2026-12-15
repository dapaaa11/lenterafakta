import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Tag } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { MOCK_LITERACY_MODULES } from '@/lib/mock-data';
import type { LiteracyModule } from '@/types/database';

async function getLiteracyModules(): Promise<LiteracyModule[]> {
  const supabase = await createClient();
  if (!supabase) {
    return MOCK_LITERACY_MODULES;
  }

  const { data, error } = await supabase
    .from('literacy_modules')
    .select('*')
    .order('created_at', { ascending: false });

  if (error || !data) {
    return MOCK_LITERACY_MODULES;
  }

  return data as LiteracyModule[];
}

async function LiteracyList() {
  const modules = await getLiteracyModules();

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {modules.map((mod) => (
        <article
          key={mod.id}
          className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
        >
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-blue-900">
                <Tag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{mod.category}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{mod.read_time_minutes} menit baca</span>
              </span>
            </div>

            <h2 className="mb-2 text-xl font-bold leading-snug text-slate-950">
              <Link
                href={`/literasi/${mod.id}`}
                className="hover:text-blue-800 focus:outline-none focus:underline"
              >
                {mod.title}
              </Link>
            </h2>

            <p className="mb-5 text-base text-slate-700">{mod.summary}</p>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <Link
              href={`/literasi/${mod.id}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
            >
              <span>Baca Panduan Lengkap</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function LiterasiPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <header className="mb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3.5 py-1 text-sm font-bold text-blue-950">
          <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Pendampingan Literasi Digital</span>
        </div>
        <h1 className="mb-2 text-2xl font-extrabold text-slate-950 sm:text-3xl">
          Modul Panduan Praktis Anti-Hoaks &amp; Keamanan Digital
        </h1>
        <p className="max-w-3xl text-base text-slate-700">
          Bacaan singkat dan mudah dipahami untuk melindungi diri serta keluarga dari
          penipuan digital, tautan phishing, dan penyebaran disinformasi.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-base text-slate-600">
            Memuat modul literasi digital...
          </div>
        }
      >
        <LiteracyList />
      </Suspense>
    </div>
  );
}
