'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, LogIn, ShieldCheck } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { isSupabaseConfigured } from '@/lib/utils';

export default function AdminLoginPage() {
  const router = useRouter();
  const supabaseReady = isSupabaseConfigured();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    const supabase = createClient();
    if (!supabase) {
      setLoading(false);
      router.push('/admin');
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setErrorMsg(
        `Login gagal (${error.message}). Pastikan email dan kata sandi benar serta akun sudah terdaftar dan terkonfirmasi di Supabase Auth.`
      );
      setLoading(false);
      return;
    }

    router.push('/admin');
    router.refresh();
  };

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-900 text-white">
            <ShieldCheck className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-950">
            Login Admin &amp; Verifikator
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Masuk untuk mengelola laporan masyarakat, katalog cek fakta, dan modul
            literasi.
          </p>
        </div>

        {!supabaseReady && (
          <div className="mb-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
            <p className="font-bold">Mode Simulasi Lokal Aktif</p>
            <p className="mt-1">
              Kredensial Supabase belum diisi di <code className="font-mono">.env.local</code>.
              Anda dapat langsung masuk ke Dashboard Admin simulasi di bawah ini.
            </p>
            <button
              type="button"
              onClick={() => router.push('/admin')}
              className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-amber-300"
            >
              <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Masuk Dashboard Simulasi</span>
            </button>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-sm font-bold text-slate-900"
            >
              Email Verifikator
            </label>
            <input
              id="admin-email"
              type="email"
              required={supabaseReady}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@lenterafakta.id"
              className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-base text-slate-900 focus:border-blue-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-sm font-bold text-slate-900"
            >
              Kata Sandi
            </label>
            <input
              id="admin-password"
              type="password"
              required={supabaseReady}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-base text-slate-900 focus:border-blue-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-800">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-blue-900 px-5 py-3 text-base font-bold text-white transition-colors hover:bg-blue-800 disabled:opacity-60"
          >
            <Lock className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{loading ? 'Memproses...' : 'Masuk ke Dashboard'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
