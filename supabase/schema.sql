-- ============================================================
-- LenteraFakta — Skema Database Supabase (PostgreSQL)
-- Jalankan script ini di Supabase SQL Editor
-- ============================================================

-- 1. Tabel Katalog Cek Fakta
create table if not exists fact_checks (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  claim_text text not null,
  category text not null,
  status text not null check (status in ('HOAKS', 'FAKTA', 'SEBAGIAN_BENAR')),
  explanation text not null,
  reference_url text,
  reference_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Tabel Laporan Masyarakat
create table if not exists reports (
  id uuid default gen_random_uuid() primary key,
  ticket_code text unique not null,
  reporter_name text default 'Anonim',
  claim_content text not null,
  evidence_url text,
  category text not null,
  status text not null default 'MENUNGGU' check (status in ('MENUNGGU', 'DIPERIKSA', 'SELESAI', 'DITOLAK')),
  admin_note text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Tabel Modul Literasi Digital
create table if not exists literacy_modules (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  category text not null,
  summary text not null,
  content text not null,
  read_time_minutes int default 3,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Indeks untuk mempercepat pencarian & pelacakan tiket
create index if not exists idx_fact_checks_category on fact_checks (category);
create index if not exists idx_fact_checks_created_at on fact_checks (created_at desc);
create index if not exists idx_reports_ticket_code on reports (ticket_code);
create index if not exists idx_reports_created_at on reports (created_at desc);
create index if not exists idx_literacy_modules_created_at on literacy_modules (created_at desc);

-- ============================================================
-- Row Level Security (RLS) & Hak Akses
-- ============================================================
grant usage on schema public to anon, authenticated;
grant select on fact_checks, literacy_modules to anon, authenticated;
grant insert, update, delete on fact_checks, literacy_modules to authenticated;
grant select, insert on reports to anon, authenticated;
grant update, delete on reports to authenticated;

alter table fact_checks enable row level security;
alter table reports enable row level security;
alter table literacy_modules enable row level security;

-- Kebijakan fact_checks: publik baca, admin (authenticated) kelola penuh
drop policy if exists "Publik dapat membaca katalog cek fakta" on fact_checks;
create policy "Publik dapat membaca katalog cek fakta"
  on fact_checks for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin dapat menambah cek fakta" on fact_checks;
create policy "Admin dapat menambah cek fakta"
  on fact_checks for insert
  to authenticated
  with check (true);

drop policy if exists "Admin dapat mengubah cek fakta" on fact_checks;
create policy "Admin dapat mengubah cek fakta"
  on fact_checks for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admin dapat menghapus cek fakta" on fact_checks;
create policy "Admin dapat menghapus cek fakta"
  on fact_checks for delete
  to authenticated
  using (true);

-- Kebijakan reports: publik kirim & lacak tiket, admin (authenticated) kelola penuh
drop policy if exists "Publik dapat mengirim laporan anonim" on reports;
create policy "Publik dapat mengirim laporan anonim"
  on reports for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Publik dapat melacak status laporan" on reports;
create policy "Publik dapat melacak status laporan"
  on reports for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin dapat memperbarui laporan" on reports;
create policy "Admin dapat memperbarui laporan"
  on reports for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admin dapat menghapus laporan" on reports;
create policy "Admin dapat menghapus laporan"
  on reports for delete
  to authenticated
  using (true);

-- Kebijakan literacy_modules: publik baca, admin (authenticated) kelola penuh
drop policy if exists "Publik dapat membaca modul literasi" on literacy_modules;
create policy "Publik dapat membaca modul literasi"
  on literacy_modules for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin dapat menambah modul literasi" on literacy_modules;
create policy "Admin dapat menambah modul literasi"
  on literacy_modules for insert
  to authenticated
  with check (true);

drop policy if exists "Admin dapat mengubah modul literasi" on literacy_modules;
create policy "Admin dapat mengubah modul literasi"
  on literacy_modules for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admin dapat menghapus modul literasi" on literacy_modules;
create policy "Admin dapat menghapus modul literasi"
  on literacy_modules for delete
  to authenticated
  using (true);
