import Link from 'next/link';
import { ArrowRight, Calendar, Tag } from 'lucide-react';
import type { FactCheck } from '@/types/database';
import { formatIndonesianDate } from '@/lib/utils';
import StatusBadge from './StatusBadge';

interface FactCheckCardProps {
  item: FactCheck;
}

export default function FactCheckCard({ item }: FactCheckCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <StatusBadge status={item.status} />
          <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
            <Tag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{item.category}</span>
          </span>
        </div>

        <h3 className="mb-2 text-lg font-bold leading-snug text-slate-900">
          <Link
            href={`/cek-fakta/${item.id}`}
            className="hover:text-blue-800 focus:outline-none focus:underline"
          >
            {item.title}
          </Link>
        </h3>

        <p className="mb-4 line-clamp-3 text-base text-slate-700">
          {item.claim_text}
        </p>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
          <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{formatIndonesianDate(item.created_at)}</span>
        </span>

        <Link
          href={`/cek-fakta/${item.id}`}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-900 transition-colors hover:bg-blue-100"
        >
          <span>Baca Klarifikasi</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
