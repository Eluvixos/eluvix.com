'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { RELEASE_TAG, RELEASE_DATE } from '@/lib/release';
import { TeletextClock } from './TeletextHomeClient';

const NAV_PAGES = [
  { page: '100', label: 'HOME', href: '/' },
  { page: '200', label: 'ELUVIX', href: '/eluvix' },
  { page: '300', label: 'ROUTER', href: '/router' },
  { page: '400', label: 'OS', href: '/os' },
  { page: '500', label: 'DOCS', href: '/docs' },
  { page: '600', label: 'ARCH', href: '/architecture' },
  { page: '900', label: 'RELEASES', href: '/releases' },
];

export const FASTEXT_BAR = [
  { label: 'RED: CEILING', href: '/#ceiling', bg: 'bg-[#f60808]', fg: 'text-[#ffffff]' },
  { label: 'GREEN: 200 ELUVIX', href: '/eluvix', bg: 'bg-[#00d455]', fg: 'text-[#000000]' },
  { label: 'YELLOW: 300 ROUTER', href: '/router', bg: 'bg-[#f7f715]', fg: 'text-[#000000]' },
  { label: 'CYAN: 400 OS', href: '/os', bg: 'bg-[#00e5ff]', fg: 'text-[#000000]' },
];

function pageCodeForPath(pathname: string): string {
  if (pathname.startsWith('/eluvix')) return 'P200';
  if (pathname.startsWith('/router')) return 'P300';
  if (pathname.startsWith('/os')) return 'P400';
  if (pathname.startsWith('/docs')) return 'P500';
  if (pathname.startsWith('/architecture')) return 'P600';
  if (pathname.startsWith('/releases')) return 'P900';
  return 'P100';
}

export function FastextBar({ className = '' }: { className?: string }) {
  return (
    <div
      className={`grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#000000] px-2 py-1.5 ${className}`}
      role="navigation"
      aria-label="Fastext quick keys"
    >
      {FASTEXT_BAR.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className={`${item.bg} ${item.fg} px-2 py-1.5 text-center text-xs sm:text-sm font-black tracking-[0.05em] uppercase whitespace-nowrap hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3f2f2]`}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname() || '/';
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentPage = pageCodeForPath(pathname);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setMobileOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#000000] tt-site">
      {/* Primary Blue Broadcast Header Bar */}
      <div className="bg-[#0808f4] text-[#f3f2f2] px-3 sm:px-5 h-12 flex items-center justify-between gap-4 font-mono">
        <div className="flex items-center gap-3 sm:gap-5 min-w-0">
          <Link
            href="/"
            className="flex items-center gap-3 sm:gap-4 min-w-0 hover:underline decoration-2 underline-offset-4"
          >
            <span className="font-black text-base sm:text-xl tracking-wider text-[#f3f2f2] shrink-0">
              {currentPage}
            </span>
            <span className="font-black text-base sm:text-xl tracking-[0.06em] text-[#f7f715] uppercase truncate">
              ELUVIX TELETEXT
            </span>
          </Link>
          <span className="hidden lg:inline font-bold text-sm text-[#f3f2f2] uppercase">
            {RELEASE_DATE}
          </span>
          <span className="hidden md:inline font-black text-sm text-[#f7f715]">
            {RELEASE_TAG}
          </span>
        </div>

        {/* Right: compact page directory (lg+) + UTC Clock + Mobile Toggle */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <nav className="hidden xl:flex items-center gap-1" aria-label="Primary pages">
            {NAV_PAGES.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.page}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`px-2 py-1 text-xs font-black tracking-wider uppercase ${
                    active
                      ? 'bg-[#f7f715] text-[#000000]'
                      : 'text-[#f3f2f2] hover:bg-[#000000] hover:text-[#00e5ff]'
                  }`}
                >
                  {item.page} {item.label}
                </Link>
              );
            })}
            <Link
              href="/demo/"
              className="ml-1 px-2 py-1 text-xs font-black tracking-wider uppercase bg-[#000000] text-[#00e5ff] hover:bg-[#f7f715] hover:text-[#000000]"
            >
              [DEMO]
            </Link>
          </nav>

          <div className="hidden sm:block text-base sm:text-lg">
            <TeletextClock />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="teletext-mobile-drawer"
            className="xl:hidden p-1.5 min-h-[36px] min-w-[36px] flex items-center justify-center bg-[#000000] text-[#f7f715] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Top Fastext Color-Key Bar */}
      <FastextBar className="border-b-2 border-[#000000]" />

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div
          id="teletext-mobile-drawer"
          className="xl:hidden bg-[#000000] border-b-4 border-[#f7f715] px-4 py-4 font-mono"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {NAV_PAGES.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.page}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3 py-2.5 text-xs font-black uppercase border-2 ${
                    active
                      ? 'bg-[#f7f715] text-[#000000] border-[#f7f715]'
                      : 'bg-[#090909] text-[#f3f2f2] border-[#3a3a3a] hover:border-[#00e5ff] hover:text-[#00e5ff]'
                  }`}
                >
                  {item.page} {item.label}
                </Link>
              );
            })}
            <Link
              href="/demo/"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-xs font-black uppercase border-2 bg-[#0808f4] text-[#f7f715] border-[#00e5ff] hover:bg-[#f7f715] hover:text-[#000000]"
            >
              [DEMO] CONSOLE
            </Link>
          </div>
          <div className="mt-3 pt-3 border-t-2 border-[#3a3a3a] flex flex-wrap gap-4 text-xs text-[#c8c8c8]">
            <a
              href="https://github.com/Eluvixos/eluvixos"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00e5ff] hover:underline"
            >
              GITHUB: Eluvixos/eluvixos
            </a>
            <a
              href="https://axonwall.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00d455] hover:underline"
            >
              PERIMETER: axonwall.com
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
