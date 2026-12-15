'use client';

import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Copy,
  FileWarning,
  Lock,
  Search,
  Send,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { MOCK_REPORTS } from '@/lib/mock-data';
import {
  formatIndonesianDate,
  generateTicketCode,
  getReportStatusMeta,
} from '@/lib/utils';
import { REPORT_CATEGORIES, type Report } from '@/types/database';

const LOCAL_STORAGE_KEY = 'lenterafakta_local_reports';

function getLocalReports(): Report[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Report[]) : [];
  } catch {
    return [];
  }
}

function saveLocalReport(report: Report) {
  if (typeof window === 'undefined') return;
  try {
    const existing = getLocalReports();
    window.localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify([report, ...existing])
    );
  } catch {
    // Abaikan jika penyimpanan lokal penuh
  }
}

export default function LaporPage() {
  // State Form Pengajuan
  const [claimContent, setClaimContent] = useState('');
  const [evidenceUrl, setEvidenceUrl] = useState('');
  const [category, setCategory] = useState<string>(REPORT_CATEGORIES[0]);
  const [reporterName, setReporterName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [createdTicket, setCreatedTicket] = useState<string | null>(null);
  const [copiedTicket, setCopiedTicket] = useState(false);

  // State Lacak Tiket
  const [ticketQuery, setTicketQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [trackedReport, setTrackedReport] = useState<Report | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (claimContent.trim().length < 15) {
      setSubmitError(
        'Mohon tuliskan isi klaim atau pesan berantai minimal 15 karakter agar tim dapat memeriksanya.'
      );
      return;
    }

    setSubmitting(true);
    const ticketCode = generateTicketCode();
    const cleanReporter = reporterName.trim() || 'Anonim';
    const cleanEvidence = evidenceUrl.trim() || null;

    const supabase = createClient();
    if (supabase) {
      const { error } = await supabase.from('reports').insert({
        ticket_code: ticketCode,
        reporter_name: cleanReporter,
        claim_content: claimContent.trim(),
        evidence_url: cleanEvidence,
        category,
        status: 'MENUNGGU',
      });

      if (error) {
        setSubmitError(
          `Gagal mengirim laporan ke server (${error.code ?? 'ERROR'}): ${error.message}`
        );
        setSubmitting(false);
        return;
      }
    } else {
      // Mode simulasi lokal
      saveLocalReport({
        id: `local-${Date.now()}`,
        ticket_code: ticketCode,
        reporter_name: cleanReporter,
        claim_content: claimContent.trim(),
        evidence_url: cleanEvidence,
        category,
        status: 'MENUNGGU',
        admin_note: null,
        created_at: new Date().toISOString(),
      });
    }

    setCreatedTicket(ticketCode);
    setTicketQuery(ticketCode);
    setClaimContent('');
    setEvidenceUrl('');
    setReporterName('');
    setSubmitting(false);
  };

  const handleCopyTicket = async () => {
    if (!createdTicket) return;
    try {
      await navigator.clipboard.writeText(createdTicket);
      setCopiedTicket(true);
      setTimeout(() => setCopiedTicket(false), 2000);
    } catch {
      // Abaikan jika clipboard dibatasi
    }
  };

  const handleTrackTicket = async (e: FormEvent) => {
    e.preventDefault();
    setSearchError(null);
    setTrackedReport(null);

    const code = ticketQuery.trim().toUpperCase();
    if (!code) {
      setSearchError('Masukkan kode tiket terlebih dahulu (contoh: LF-2026-8492).');
      return;
    }

    setSearching(true);
    const supabase = createClient();

    if (supabase) {
      const { data, error } = await supabase
        .from('reports')
        .select('*')
        .eq('ticket_code', code)
        .maybeSingle();

      if (error) {
        setSearchError(
          `Terjadi kendala saat mencari tiket (${error.code ?? 'ERROR'}): ${error.message}`
        );
      } else if (!data) {
        setSearchError(`Tiket dengan kode "${code}" tidak ditemukan.`);
      } else {
        setTrackedReport(data as Report);
      }
    } else {
      const combined = [...getLocalReports(), ...MOCK_REPORTS];
      const found = combined.find(
        (r) => r.ticket_code.toUpperCase() === code
      );
      if (!found) {
        setSearchError(`Tiket dengan kode "${code}" tidak ditemukan.`);
      } else {
        setTrackedReport(found);
      }
    }

    setSearching(false);
  };

  const statusMeta = trackedReport
    ? getReportStatusMeta(trackedReport.status)
    : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <header className="mb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3.5 py-1 text-sm font-bold text-amber-950">
          <FileWarning className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Pelaporan Anonim &amp; Pelacakan Tiket</span>
        </div>
        <h1 className="mb-2 text-2xl font-extrabold text-slate-950 sm:text-3xl">
          Lapor Dugaan Hoaks &amp; Lacak Status Pemeriksaan
        </h1>
        <p className="max-w-3xl text-base text-slate-700">
          Menemukan pesan berantai atau tautan mencurigakan di grup WhatsApp?
          Kirimkan ke tim verifikator kami tanpa perlu login atau mengisi data pribadi
          sensitif.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Form Pengajuan Laporan */}
        <section
          aria-labelledby="form-lapor-heading"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7"
        >
          <h2 id="form-lapor-heading" className="mb-1 text-xl font-bold text-slate-950">
            Formulir Pengajuan Cek Fakta
          </h2>
          <p className="mb-5 flex items-center gap-1.5 text-sm text-emerald-800 font-medium">
            <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Tidak wajib mengisi NIK, email, atau nomor HP (Anonim).</span>
          </p>

          {createdTicket && (
            <div
              role="status"
              className="mb-6 rounded-xl border-2 border-emerald-500 bg-emerald-50 p-5"
            >
              <div className="mb-2 flex items-center gap-2 text-emerald-900">
                <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                <h3 className="text-lg font-extrabold">
                  Laporan Berhasil Dikirim!
                </h3>
              </div>
              <p className="mb-3 text-sm text-emerald-950">
                Simpan kode tiket berikut untuk memantau status pemeriksaan laporan Anda:
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-lg bg-white px-4 py-2 font-mono text-xl font-extrabold tracking-wider text-slate-950 border border-emerald-300">
                  {createdTicket}
                </span>
                <button
                  type="button"
                  onClick={handleCopyTicket}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
                >
                  {copiedTicket ? (
                    <>
                      <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Salin Kode</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="claim-content"
                className="mb-1.5 block text-sm font-bold text-slate-900"
              >
                Isi Klaim / Pesan Berantai <span className="text-red-700">*</span>
              </label>
              <textarea
                id="claim-content"
                required
                rows={4}
                value={claimContent}
                onChange={(e) => setClaimContent(e.target.value)}
                placeholder="Salin atau tuliskan isi pesan/berita yang ingin diperiksa kebenarannya..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3.5 text-base text-slate-900 placeholder:text-slate-500 focus:border-blue-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="report-category"
                  className="mb-1.5 block text-sm font-bold text-slate-900"
                >
                  Kategori Informasi
                </label>
                <select
                  id="report-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-base text-slate-900 focus:border-blue-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                >
                  {REPORT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="reporter-name"
                  className="mb-1.5 block text-sm font-bold text-slate-900"
                >
                  Nama Pelapor (Opsional)
                </label>
                <input
                  id="reporter-name"
                  type="text"
                  value={reporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                  placeholder="Kosongkan untuk Anonim"
                  className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-base text-slate-900 placeholder:text-slate-500 focus:border-blue-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="evidence-url"
                className="mb-1.5 block text-sm font-bold text-slate-900"
              >
                Tautan Bukti / Sumber Pesan (Opsional)
              </label>
              <input
                id="evidence-url"
                type="url"
                value={evidenceUrl}
                onChange={(e) => setEvidenceUrl(e.target.value)}
                placeholder="https://..."
                className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-base text-slate-900 placeholder:text-slate-500 focus:border-blue-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            {submitError && (
              <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-800">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-blue-900 px-6 py-3 text-base font-bold text-white transition-colors hover:bg-blue-800 disabled:opacity-60"
            >
              <Send className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{submitting ? 'Mengirim Laporan...' : 'Kirim Laporan Sekarang'}</span>
            </button>
          </form>
        </section>

        {/* Lacak Status Kode Tiket */}
        <section
          aria-labelledby="lacak-heading"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
        >
          <h2 id="lacak-heading" className="mb-1 text-xl font-bold text-slate-950">
            Lacak Status Tiket
          </h2>
          <p className="mb-5 text-sm text-slate-600">
            Masukkan kode tiket Anda untuk melihat perkembangan verifikasi dari admin.
          </p>

          <form onSubmit={handleTrackTicket} className="mb-5 space-y-3">
            <div>
              <label
                htmlFor="ticket-code"
                className="mb-1.5 block text-sm font-bold text-slate-900"
              >
                Kode Tiket
              </label>
              <input
                id="ticket-code"
                type="text"
                value={ticketQuery}
                onChange={(e) => setTicketQuery(e.target.value)}
                placeholder="Contoh: LF-2026-8492"
                className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 font-mono text-base uppercase text-slate-900 placeholder:font-sans placeholder:normal-case placeholder:text-slate-500 focus:border-blue-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            <button
              type="submit"
              disabled={searching}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border-2 border-blue-900 bg-white px-5 py-2.5 text-base font-bold text-blue-900 transition-colors hover:bg-blue-50 disabled:opacity-60"
            >
              <Search className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{searching ? 'Mencari...' : 'Periksa Status Tiket'}</span>
            </button>
          </form>

          <div className="mb-5 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
            <span className="font-semibold text-slate-800">Contoh kode tiket uji coba:</span>{' '}
            <button
              type="button"
              onClick={() => setTicketQuery('LF-2026-8492')}
              className="font-mono font-bold text-blue-800 underline"
            >
              LF-2026-8492
            </button>
            {', '}
            <button
              type="button"
              onClick={() => setTicketQuery('LF-2026-3105')}
              className="font-mono font-bold text-blue-800 underline"
            >
              LF-2026-3105
            </button>
          </div>

          {searchError && (
            <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-800">
              {searchError}
            </div>
          )}

          {trackedReport && statusMeta && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-sm font-bold text-slate-900">
                  {trackedReport.ticket_code}
                </span>
                <span
                  className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${statusMeta.badgeClass}`}
                >
                  {statusMeta.label}
                </span>
              </div>

              <p className="text-sm text-slate-700">{statusMeta.description}</p>

              <div className="border-t border-slate-200 pt-3 text-sm">
                <p className="font-semibold text-slate-900">Ringkasan Klaim:</p>
                <p className="mt-1 text-slate-700">{trackedReport.claim_content}</p>
              </div>

              {trackedReport.admin_note && (
                <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm">
                  <p className="font-bold text-blue-950">Catatan Verifikator:</p>
                  <p className="mt-1 text-slate-800">{trackedReport.admin_note}</p>
                </div>
              )}

              <p className="text-xs text-slate-500">
                Dikirim pada {formatIndonesianDate(trackedReport.created_at)} oleh{' '}
                {trackedReport.reporter_name}
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
