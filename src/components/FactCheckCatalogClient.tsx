'use client';

import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { FACT_CHECK_CATEGORIES, type FactCheck } from '@/types/database';
import FactCheckCard from './FactCheckCard';

interface FactCheckCatalogClientProps {
  initialItems: FactCheck[];
}

export default function FactCheckCatalogClient({
  initialItems,
}: FactCheckCatalogClientProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return initialItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Semua' || item.category === selectedCategory;
      if (!matchesCategory) return false;

      if (!normalizedQuery) return true;
      return (
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.claim_text.toLowerCase().includes(normalizedQuery) ||
        item.explanation.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [initialItems, query, selectedCategory]);

  return (
    <section aria-labelledby="katalog-heading" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id="katalog-heading" className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              Katalog Cek Fakta Terbaru
            </h2>
            <p className="text-sm text-slate-600">
              Cari kata kunci pesan berantai atau pilih kategori untuk melihat klarifikasi resmi.
            </p>
          </div>
          <span className="inline-flex self-start rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-700">
            Menampilkan {filteredItems.length} dari {initialItems.length} klarifikasi
          </span>
        </div>

        {/* Kolom Pencarian */}
        <div className="relative">
          <label htmlFor="cari-klaim" className="sr-only">
            Cari judul atau isi klaim
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <input
            id="cari-klaim"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ketik kata kunci (contoh: bansos, undangan apk, pajak, air es)..."
            className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-slate-50 pl-12 pr-12 text-base text-slate-900 placeholder:text-slate-500 focus:border-blue-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Hapus kata kunci pencarian"
              className="absolute right-1.5 top-1/2 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-200"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Filter Kategori */}
        <div
          role="group"
          aria-label="Filter kategori cek fakta"
          className="flex flex-wrap gap-2"
        >
          {FACT_CHECK_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'border-blue-900 bg-blue-900 text-white'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Daftar Kartu */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="mb-2 text-lg font-bold text-slate-900">
            Klarifikasi tidak ditemukan
          </p>
          <p className="mb-5 text-base text-slate-600">
            Belum ada hasil untuk kata kunci atau kategori yang dipilih. Anda dapat mengajukan
            pemeriksaan klaim tersebut kepada tim kami.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('Semua');
            }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Reset Pencarian
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <FactCheckCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
