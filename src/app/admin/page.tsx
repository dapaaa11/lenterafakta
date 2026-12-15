import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import {
  MOCK_FACT_CHECKS,
  MOCK_LITERACY_MODULES,
  MOCK_REPORTS,
} from '@/lib/mock-data';
import type { FactCheck, LiteracyModule, Report } from '@/types/database';
import AdminDashboardClient from '@/components/AdminDashboardClient';

async function AdminDashboardLoader() {
  await connection();
  const supabase = await createClient();

  if (!supabase) {
    return (
      <AdminDashboardClient
        initialReports={MOCK_REPORTS}
        initialFactChecks={MOCK_FACT_CHECKS}
        initialModules={MOCK_LITERACY_MODULES}
        userEmail={null}
        isSimulationMode={true}
      />
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/admin/login');
  }

  const [reportsRes, factChecksRes, modulesRes] = await Promise.all([
    supabase.from('reports').select('*').order('created_at', { ascending: false }),
    supabase.from('fact_checks').select('*').order('created_at', { ascending: false }),
    supabase.from('literacy_modules').select('*').order('created_at', { ascending: false }),
  ]);

  return (
    <AdminDashboardClient
      initialReports={(reportsRes.data as Report[]) ?? []}
      initialFactChecks={(factChecksRes.data as FactCheck[]) ?? []}
      initialModules={(modulesRes.data as LiteracyModule[]) ?? []}
      userEmail={user.email ?? null}
      isSimulationMode={false}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-8 text-base text-slate-600 sm:px-6">
          Memuat Dashboard Admin...
        </div>
      }
    >
      <AdminDashboardLoader />
    </Suspense>
  );
}
