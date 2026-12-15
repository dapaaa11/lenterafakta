'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  FileWarning,
  LogOut,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { formatIndonesianDate, getReportStatusMeta } from '@/lib/utils';
import {
  REPORT_CATEGORIES,
  type FactCheck,
  type FactCheckStatus,
  type LiteracyModule,
  type Report,
  type ReportStatus,
} from '@/types/database';
import StatusBadge from './StatusBadge';

type AdminTab = 'reports' | 'fact_checks' | 'literacy';

interface AdminDashboardClientProps {
  initialReports: Report[];
  initialFactChecks: FactCheck[];
  initialModules: LiteracyModule[];
  userEmail: string | null;
  isSimulationMode: boolean;
}

export default function AdminDashboardClient({
  initialReports,
  initialFactChecks,
  initialModules,
  userEmail,
  isSimulationMode,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>('reports');
  const [feedback, setFeedback] = useState<string | null>(null);

  // State Data
  const [reports, setReports] = useState<Report[]>(initialReports);
  const [factChecks, setFactChecks] = useState<FactCheck[]>(initialFactChecks);
  const [modules, setModules] = useState<LiteracyModule[]>(initialModules);

  // State Edit Laporan
  const [reportDrafts, setReportDrafts] = useState<
    Record<string, { status: ReportStatus; admin_note: string }>
  >(() =>
    Object.fromEntries(
      initialReports.map((r) => [
        r.id,
        { status: r.status, admin_note: r.admin_note ?? '' },
      ])
    )
  );

  // State Form Cek Fakta
  const [editingFcId, setEditingFcId] = useState<string | null>(null);
  const [fcTitle, setFcTitle] = useState('');
  const [fcClaimText, setFcClaimText] = useState('');
  const [fcCategory, setFcCategory] = useState<string>(REPORT_CATEGORIES[0]);
  const [fcStatus, setFcStatus] = useState<FactCheckStatus>('HOAKS');
  const [fcExplanation, setFcExplanation] = useState('');
  const [fcRefName, setFcRefName] = useState('');
  const [fcRefUrl, setFcRefUrl] = useState('');

  // State Form Modul Literasi
  const [editingModId, setEditingModId] = useState<string | null>(null);
  const [modTitle, setModTitle] = useState('');
  const [modCategory, setModCategory] = useState('Keamanan Digital');
  const [modSummary, setModSummary] = useState('');
  const [modContent, setModContent] = useState('');
  const [modReadTime, setModReadTime] = useState(3);

  const showToast = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  const handleLogout = async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push('/admin/login');
    router.refresh();
  };

  // --- Handlers Laporan ---
  const handleSaveReport = async (reportId: string) => {
    const draft = reportDrafts[reportId];
    if (!draft) return;

    const supabase = createClient();
    if (supabase) {
      const { error } = await supabase
        .from('reports')
        .update({
          status: draft.status,
          admin_note: draft.admin_note.trim() || null,
        })
        .eq('id', reportId);

      if (error) {
        showToast('Gagal menyimpan pembaruan laporan ke Supabase.');
        return;
      }
      router.refresh();
    }

    setReports((prev) =>
      prev.map((r) =>
        r.id === reportId
          ? {
              ...r,
              status: draft.status,
              admin_note: draft.admin_note.trim() || null,
            }
          : r
      )
    );
    showToast('Status dan catatan laporan berhasil diperbarui.');
  };

  const handlePromoteToFactCheck = (report: Report) => {
    setEditingFcId(null);
    setFcTitle(
      report.claim_content.length > 75
        ? `${report.claim_content.slice(0, 72)}...`
        : report.claim_content
    );
    setFcClaimText(report.claim_content);
    setFcCategory(report.category);
    setFcStatus('HOAKS');
    setFcExplanation(report.admin_note ?? '');
    setFcRefName('');
    setFcRefUrl(report.evidence_url ?? '');
    setActiveTab('fact_checks');
    showToast(
      `Isi laporan ${report.ticket_code} disalin ke form Cek Fakta. Lengkapi penjelasan lalu simpan.`
    );
  };

  // --- Handlers Cek Fakta ---
  const resetFactCheckForm = () => {
    setEditingFcId(null);
    setFcTitle('');
    setFcClaimText('');
    setFcCategory(REPORT_CATEGORIES[0]);
    setFcStatus('HOAKS');
    setFcExplanation('');
    setFcRefName('');
    setFcRefUrl('');
  };

  const handleSubmitFactCheck = async (e: FormEvent) => {
    e.preventDefault();
    const payload = {
      title: fcTitle.trim(),
      claim_text: fcClaimText.trim(),
      category: fcCategory,
      status: fcStatus,
      explanation: fcExplanation.trim(),
      reference_name: fcRefName.trim() || null,
      reference_url: fcRefUrl.trim() || null,
    };

    const supabase = createClient();

    if (editingFcId) {
      if (supabase) {
        const { error } = await supabase
          .from('fact_checks')
          .update(payload)
          .eq('id', editingFcId);
        if (error) {
          showToast('Gagal memperbarui item cek fakta.');
          return;
        }
      }
      setFactChecks((prev) =>
        prev.map((fc) => (fc.id === editingFcId ? { ...fc, ...payload } : fc))
      );
      showToast('Klarifikasi cek fakta berhasil diperbarui.');
    } else {
      let inserted: FactCheck = {
        id: `fc-${Date.now()}`,
        created_at: new Date().toISOString(),
        ...payload,
      };

      if (supabase) {
        const { data, error } = await supabase
          .from('fact_checks')
          .insert(payload)
          .select()
          .single();
        if (error || !data) {
          showToast('Gagal menambahkan item cek fakta.');
          return;
        }
        inserted = data as FactCheck;
      }

      setFactChecks((prev) => [inserted, ...prev]);
      showToast('Klarifikasi cek fakta baru berhasil dipublikasikan.');
    }

    resetFactCheckForm();
  };

  const handleEditFactCheck = (fc: FactCheck) => {
    setEditingFcId(fc.id);
    setFcTitle(fc.title);
    setFcClaimText(fc.claim_text);
    setFcCategory(fc.category);
    setFcStatus(fc.status);
    setFcExplanation(fc.explanation);
    setFcRefName(fc.reference_name ?? '');
    setFcRefUrl(fc.reference_url ?? '');
  };

  const handleDeleteFactCheck = async (id: string) => {
    const supabase = createClient();
    if (supabase) {
      const { error } = await supabase.from('fact_checks').delete().eq('id', id);
      if (error) {
        showToast('Gagal menghapus item cek fakta.');
        return;
      }
    }
    setFactChecks((prev) => prev.filter((fc) => fc.id !== id));
    showToast('Item cek fakta berhasil dihapus.');
  };

  // --- Handlers Modul Literasi ---
  const resetModuleForm = () => {
    setEditingModId(null);
    setModTitle('');
    setModCategory('Keamanan Digital');
    setModSummary('');
    setModContent('');
    setModReadTime(3);
  };

  const handleSubmitModule = async (e: FormEvent) => {
    e.preventDefault();
    const payload = {
      title: modTitle.trim(),
      category: modCategory.trim(),
      summary: modSummary.trim(),
      content: modContent.trim(),
      read_time_minutes: Number(modReadTime) || 3,
    };

    const supabase = createClient();

    if (editingModId) {
      if (supabase) {
        const { error } = await supabase
          .from('literacy_modules')
          .update(payload)
          .eq('id', editingModId);
        if (error) {
          showToast('Gagal memperbarui modul literasi.');
          return;
        }
      }
      setModules((prev) =>
        prev.map((m) => (m.id === editingModId ? { ...m, ...payload } : m))
      );
      showToast('Modul literasi berhasil diperbarui.');
    } else {
      let inserted: LiteracyModule = {
        id: `lm-${Date.now()}`,
        created_at: new Date().toISOString(),
        ...payload,
      };

      if (supabase) {
        const { data, error } = await supabase
          .from('literacy_modules')
          .insert(payload)
          .select()
          .single();
        if (error || !data) {
          showToast('Gagal menambahkan modul literasi.');
          return;
        }
        inserted = data as LiteracyModule;
      }

      setModules((prev) => [inserted, ...prev]);
      showToast('Modul literasi baru berhasil diterbitkan.');
    }

    resetModuleForm();
  };

  const handleEditModule = (mod: LiteracyModule) => {
    setEditingModId(mod.id);
    setModTitle(mod.title);
    setModCategory(mod.category);
    setModSummary(mod.summary);
    setModContent(mod.content);
    setModReadTime(mod.read_time_minutes);
  };

  const handleDeleteModule = async (id: string) => {
    const supabase = createClient();
    if (supabase) {
      const { error } = await supabase
        .from('literacy_modules')
        .delete()
        .eq('id', id);
      if (error) {
        showToast('Gagal menghapus modul literasi.');
        return;
      }
    }
    setModules((prev) => prev.filter((m) => m.id !== id));
    showToast('Modul literasi berhasil dihapus.');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-950">
            Dashboard Admin &amp; Verifikator
          </h1>
          <p className="text-sm text-slate-600">
            {isSimulationMode
              ? 'Mode Simulasi Lokal (perubahan tersimpan sementara di sesi browser)'
              : `Masuk sebagai ${userEmail ?? 'Admin'}`}
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Keluar</span>
        </button>
      </header>

      {feedback && (
        <div
          role="status"
          className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-400 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-950"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Tab Navigasi */}
      <div role="tablist" aria-label="Menu pengelolaan admin" className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'reports'}
          onClick={() => setActiveTab('reports')}
          className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
            activeTab === 'reports'
              ? 'bg-blue-900 text-white'
              : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
          }`}
        >
          <FileWarning className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Laporan Masuk ({reports.length})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'fact_checks'}
          onClick={() => setActiveTab('fact_checks')}
          className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
            activeTab === 'fact_checks'
              ? 'bg-blue-900 text-white'
              : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
          }`}
        >
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Kelola Cek Fakta ({factChecks.length})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'literacy'}
          onClick={() => setActiveTab('literacy')}
          className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
            activeTab === 'literacy'
              ? 'bg-blue-900 text-white'
              : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Kelola Modul Literasi ({modules.length})</span>
        </button>
      </div>

      {/* TAB 1: LAPORAN MASUK */}
      {activeTab === 'reports' && (
        <div className="space-y-4">
          {reports.map((report) => {
            const draft = reportDrafts[report.id] ?? {
              status: report.status,
              admin_note: report.admin_note ?? '',
            };
            const meta = getReportStatusMeta(report.status);

            return (
              <article
                key={report.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-slate-100 px-3 py-1 font-mono text-sm font-bold text-slate-900">
                      {report.ticket_code}
                    </span>
                    <span className="text-sm font-semibold text-slate-700">
                      {report.category}
                    </span>
                    <span className="text-xs text-slate-500">
                      • {formatIndonesianDate(report.created_at)} oleh {report.reporter_name}
                    </span>
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-bold ${meta.badgeClass}`}
                  >
                    {meta.label}
                  </span>
                </div>

                <p className="mb-3 rounded-xl bg-slate-50 p-3.5 text-base text-slate-900">
                  {report.claim_content}
                </p>

                {report.evidence_url && (
                  <p className="mb-4 text-sm text-slate-700">
                    <strong>Bukti:</strong>{' '}
                    <a
                      href={report.evidence_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-800 underline break-all"
                    >
                      {report.evidence_url}
                    </a>
                  </p>
                )}

                <div className="grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-12">
                  <div className="sm:col-span-4">
                    <label
                      htmlFor={`status-${report.id}`}
                      className="mb-1 block text-xs font-bold text-slate-700"
                    >
                      Ubah Status
                    </label>
                    <select
                      id={`status-${report.id}`}
                      value={draft.status}
                      onChange={(e) =>
                        setReportDrafts((prev) => ({
                          ...prev,
                          [report.id]: {
                            ...draft,
                            status: e.target.value as ReportStatus,
                          },
                        }))
                      }
                      className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm font-semibold text-slate-900"
                    >
                      <option value="MENUNGGU">MENUNGGU VERIFIKASI</option>
                      <option value="DIPERIKSA">SEDANG DIPERIKSA</option>
                      <option value="SELESAI">SELESAI - TERVERIFIKASI</option>
                      <option value="DITOLAK">DITOLAK / TIDAK RELEVAN</option>
                    </select>
                  </div>

                  <div className="sm:col-span-8">
                    <label
                      htmlFor={`note-${report.id}`}
                      className="mb-1 block text-xs font-bold text-slate-700"
                    >
                      Catatan Verifikasi (Dibaca Pelapor)
                    </label>
                    <input
                      id={`note-${report.id}`}
                      type="text"
                      value={draft.admin_note}
                      onChange={(e) =>
                        setReportDrafts((prev) => ({
                          ...prev,
                          [report.id]: {
                            ...draft,
                            admin_note: e.target.value,
                          },
                        }))
                      }
                      placeholder="Tulis hasil verifikasi singkat untuk pelapor..."
                      className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900"
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleSaveReport(report.id)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-900 px-4 py-2 text-sm font-bold text-white hover:bg-blue-800"
                  >
                    <span>Simpan Perubahan</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handlePromoteToFactCheck(report)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-emerald-700 bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-900 hover:bg-emerald-100"
                  >
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Promosikan ke Katalog Cek Fakta</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* TAB 2: KELOLA CEK FAKTA */}
      {activeTab === 'fact_checks' && (
        <div className="grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmitFactCheck}
            className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 space-y-4"
          >
            <h2 className="text-lg font-extrabold text-slate-950">
              {editingFcId ? 'Ubah Klarifikasi Cek Fakta' : 'Tambah Klarifikasi Baru'}
            </h2>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-800">
                Judul Klarifikasi *
              </label>
              <input
                type="text"
                required
                value={fcTitle}
                onChange={(e) => setFcTitle(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-800">
                  Kategori
                </label>
                <select
                  value={fcCategory}
                  onChange={(e) => setFcCategory(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900"
                >
                  {REPORT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-800">
                  Status Verifikasi
                </label>
                <select
                  value={fcStatus}
                  onChange={(e) => setFcStatus(e.target.value as FactCheckStatus)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900"
                >
                  <option value="HOAKS">HOAKS</option>
                  <option value="SEBAGIAN_BENAR">DISINFORMASI / SEBAGIAN BENAR</option>
                  <option value="FAKTA">FAKTA</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-800">
                Narasi Klaim yang Beredar *
              </label>
              <textarea
                required
                rows={3}
                value={fcClaimText}
                onChange={(e) => setFcClaimText(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-800">
                Penjelasan &amp; Fakta Pelurus *
              </label>
              <textarea
                required
                rows={4}
                value={fcExplanation}
                onChange={(e) => setFcExplanation(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-800">
                  Nama Sumber Rujukan
                </label>
                <input
                  type="text"
                  value={fcRefName}
                  onChange={(e) => setFcRefName(e.target.value)}
                  placeholder="Contoh: Komdigi / Kemensos"
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-800">
                  Tautan Sumber Rujukan
                </label>
                <input
                  type="url"
                  value={fcRefUrl}
                  onChange={(e) => setFcRefUrl(e.target.value)}
                  placeholder="https://..."
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-blue-900 px-4 py-2 text-sm font-bold text-white hover:bg-blue-800"
              >
                <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{editingFcId ? 'Simpan Perubahan' : 'Publikasikan'}</span>
              </button>
              {editingFcId && (
                <button
                  type="button"
                  onClick={resetFactCheckForm}
                  className="min-h-[44px] rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Batal
                </button>
              )}
            </div>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {factChecks.map((fc) => (
              <div
                key={fc.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={fc.status} />
                    <span className="text-xs font-semibold text-slate-600">
                      {fc.category}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-950">{fc.title}</h3>
                </div>

                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => handleEditFactCheck(fc)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100"
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                    <span>Ubah</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteFactCheck(fc.id)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-800 hover:bg-red-100"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: KELOLA MODUL LITERASI */}
      {activeTab === 'literacy' && (
        <div className="grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmitModule}
            className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 space-y-4"
          >
            <h2 className="text-lg font-extrabold text-slate-950">
              {editingModId ? 'Ubah Modul Literasi' : 'Tambah Modul Literasi Baru'}
            </h2>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-800">
                Judul Modul *
              </label>
              <input
                type="text"
                required
                value={modTitle}
                onChange={(e) => setModTitle(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-800">
                  Kategori *
                </label>
                <input
                  type="text"
                  required
                  value={modCategory}
                  onChange={(e) => setModCategory(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-800">
                  Waktu Baca (Menit)
                </label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={modReadTime}
                  onChange={(e) => setModReadTime(Number(e.target.value))}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-800">
                Ringkasan Singkat *
              </label>
              <textarea
                required
                rows={2}
                value={modSummary}
                onChange={(e) => setModSummary(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-800">
                Isi Panduan Lengkap *
              </label>
              <textarea
                required
                rows={6}
                value={modContent}
                onChange={(e) => setModContent(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-blue-900 px-4 py-2 text-sm font-bold text-white hover:bg-blue-800"
              >
                <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{editingModId ? 'Simpan Perubahan' : 'Terbitkan Modul'}</span>
              </button>
              {editingModId && (
                <button
                  type="button"
                  onClick={resetModuleForm}
                  className="min-h-[44px] rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Batal
                </button>
              )}
            </div>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {modules.map((mod) => (
              <div
                key={mod.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <span className="text-xs font-bold text-blue-900">
                    {mod.category} • {mod.read_time_minutes} menit baca
                  </span>
                  <h3 className="text-base font-bold text-slate-950">{mod.title}</h3>
                </div>

                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => handleEditModule(mod)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100"
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                    <span>Ubah</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteModule(mod.id)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-800 hover:bg-red-100"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
