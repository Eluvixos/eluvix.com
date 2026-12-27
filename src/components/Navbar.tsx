'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

const NAV_PAGES = [
  { label: 'Eluvix AI', href: '/eluvix' },
  { label: 'Router', href: '/router' },
  { label: 'EluvixOS', href: '/os' },
  { label: 'Architecture', href: '/architecture' },
  { label: 'Docs', href: '/docs' },
  { label: 'Releases', href: '/releases' },
];

export const FASTEXT_BAR = [
  { label: 'Eluvix AI :3590', href: '/eluvix', bg: 'bg-[#0b0d17]', fg: 'text-[#28e5ff]' },
  { label: 'Router :3588', href: '/router', bg: 'bg-[#0b0d17]', fg: 'text-[#e2b857]' },
  { label: 'EluvixOS', href: '/os', bg: 'bg-[#0b0d17]', fg: 'text-[#f2edd9]' },
  { label: 'Live Demo', href: '/demo/', bg: 'bg-[#e2b857]', fg: 'text-[#07070d]' },
];

export function FastextBar({ className = '' }: { className?: string }) {
  return (
    <div
      className={`grid grid-cols-2 sm:grid-cols-4 border-t border-[#2a2419] bg-[#06070d] ${className}`}
      role="navigation"
      aria-label="Quick navigation"
    >
      {FASTEXT_BAR.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className={`${item.bg} ${item.fg} px-3 py-2 text-center font-mono text-[11px] uppercase tracking-[0.08em] border-r border-[#2a2419] last:border-r-0 hover:bg-[#111626] transition-colors whitespace-nowrap`}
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

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setMobileOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full h-[64px] relative overflow-hidden bg-[#060812]">
      <img
        src="/plates/masthead.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[72%] bg-gradient-to-b from-[#050711]/95 via-[#060814]/82 to-transparent pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] flex h-[48px] items-center justify-between px-4 md:px-10 gap-4">
        <Link
          href="/"
          className="transition-opacity hover:opacity-90 shrink-0"
          aria-label="Eluvix home"
        >
          <Logo size="md" />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-[12px] tracking-[0.06em] font-mono text-[#d8d0bc]"
        >
          {NAV_PAGES.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`transition-colors ${
                  active ? 'text-[#28e5ff]' : 'hover:text-[#28e5ff]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4 shrink-0">
          <a
            href="https://github.com/Eluvixos/router"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center text-[12px] font-mono tracking-[0.04em] text-[#d8d0bc] hover:text-[#28e5ff] transition-colors"
          >
            GitHub
          </a>
          <Link
            href="/demo/"
            className="inline-flex items-center justify-center border border-[#e2b857]/75 bg-[#070812]/80 hover:bg-[#e2b857] hover:text-[#07070d] px-3.5 py-1.5 text-[11px] font-mono font-medium tracking-[0.06em] text-[#f2edd9] transition-colors whitespace-nowrap"
          >
            Launch Simulator
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="eluvix-mobile-drawer"
            className="lg:hidden p-1.5 flex items-center justify-center border border-[#2a2419] bg-[#070812]/85 text-[#e2b857] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="eluvix-mobile-drawer"
          className="fixed inset-x-0 top-[64px] z-50 lg:hidden bg-[#060812] border-b border-[#e2b857]/35 px-5 py-5 font-mono"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {NAV_PAGES.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-xs uppercase border border-[#2a2419] bg-[#0b0d17] text-[#f2edd9] hover:border-[#28e5ff] hover:text-[#28e5ff] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-[#2a2419] flex flex-wrap gap-5 text-xs text-[#9e9684]">
            <a
              href="https://github.com/Eluvixos/router"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#28e5ff]"
            >
              Eluvixos/router
            </a>
            <a
              href="https://github.com/Eluvixos/eluvix"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#28e5ff]"
            >
              Eluvixos/eluvix
            </a>
            <a
              href="https://axonwall.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#e2b857]"
            >
              axonwall.com
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
