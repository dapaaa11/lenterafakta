'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  FileWarning,
  HelpCircle,
  Home,
  Menu,
  ShieldCheck,
  UserCog,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: 'Cek Fakta', Icon: Home },
  { href: '/lapor', label: 'Lapor & Lacak', Icon: FileWarning },
  { href: '/literasi', label: 'Literasi Digital', Icon: BookOpen },
  { href: '/kuis', label: 'Kuis Hoaks', Icon: HelpCircle },
  { href: '/admin', label: 'Admin', Icon: UserCog },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl px-1 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-900 text-white">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-extrabold tracking-tight text-blue-950">
              LenteraFakta
            </span>
            <span className="text-xs font-medium text-slate-600">
              Cek Fakta &amp; Literasi Digital
            </span>
          </span>
        </Link>

        {/* Navigasi Desktop */}
        <nav aria-label="Navigasi utama" className="hidden md:flex md:items-center md:gap-1.5">
          {NAV_ITEMS.map(({ href, label, Icon }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-blue-900 text-white'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Tombol Menu Mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="menu-mobile"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-800 hover:bg-slate-100 md:hidden"
        >
          {mobileOpen ? (
            <>
              <X className="h-5 w-5" aria-hidden="true" />
              <span>Tutup</span>
            </>
          ) : (
            <>
              <Menu className="h-5 w-5" aria-hidden="true" />
              <span>Menu</span>
            </>
          )}
        </button>
      </div>

      {/* Drawer Menu Mobile */}
      {mobileOpen && (
        <nav
          id="menu-mobile"
          aria-label="Menu navigasi seluler"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {NAV_ITEMS.map(({ href, label, Icon }) => {
              const active = isActive(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[48px] items-center gap-3 rounded-xl px-4 py-2.5 text-base font-semibold transition-colors ${
                      active
                        ? 'bg-blue-900 text-white'
                        : 'text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
