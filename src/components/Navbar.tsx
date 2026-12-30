'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { SiteThemeToggle } from './SiteThemeToggle';

const NAV_PAGES: Array<{ label: string; href: string; external?: boolean }> = [
  { label: 'Eluvix AI', href: '/eluvix' },
  { label: 'Router', href: '/router' },
  { label: 'EluvixOS', href: '/os' },
  { label: 'Permafrost', href: '/permafrost' },
  { label: 'Consulting', href: '/security' },
  { label: 'Architecture', href: '/architecture' },
  { label: 'Docs', href: '/docs' },
  { label: 'Releases', href: '/releases' },
  { label: 'Blog', href: 'https://blog.eluvix.com', external: true },
];

export const FASTEXT_BAR = [
  { label: 'Eluvix AI :3590', href: '/eluvix', bg: 'bg-[var(--theme-surface)]', fg: 'text-[var(--theme-cyan)]' },
  { label: 'Router :3588', href: '/router', bg: 'bg-[var(--theme-surface)]', fg: 'text-[var(--theme-gold)]' },
  { label: 'EluvixOS', href: '/os', bg: 'bg-[var(--theme-surface)]', fg: 'text-[var(--theme-text)]' },
  { label: 'Live Demo', href: '/demo/', bg: 'bg-[var(--theme-gold-fill)]', fg: 'text-[var(--theme-gold-on-fill)]' },
];

export function FastextBar({ className = '' }: { className?: string }) {
  return (
    <div
      className={`grid grid-cols-2 sm:grid-cols-4 border-t border-[var(--theme-border)] bg-[var(--theme-bg-footer)] ${className}`}
      role="navigation"
      aria-label="Quick navigation"
    >
      {FASTEXT_BAR.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className={`${item.bg} ${item.fg} px-3 py-2 text-center font-mono text-[11px] uppercase tracking-[0.08em] border-r border-[var(--theme-border)] last:border-r-0 hover:bg-[var(--theme-card-hover)] transition-colors whitespace-nowrap`}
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
    <header className="sticky top-0 z-50 w-full h-[54px] bg-[var(--theme-header-bg)] backdrop-blur-sm border-b border-[var(--theme-gold-border)]">
      <div className="mx-auto max-w-[1440px] flex h-[54px] items-center justify-between px-4 md:px-10 gap-4">
        <Link
          href="/"
          className="transition-opacity hover:opacity-90 shrink-0"
          aria-label="Eluvix home"
        >
          <Logo size="md" />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-[12px] tracking-[0.06em] font-mono text-[var(--theme-text-secondary)]"
        >
          {NAV_PAGES.map((item) => {
            if (item.external) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="hover:text-[var(--theme-cyan)] transition-colors"
                >
                  {item.label}
                </a>
              );
            }
            const active =
              pathname.startsWith(item.href) ||
              (item.href === '/permafrost' && pathname.startsWith('/vault'));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`transition-colors ${
                  active ? 'text-[var(--theme-cyan)]' : 'hover:text-[var(--theme-cyan)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
          <a
            href="https://github.com/Eluvixos/router"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center text-[12px] font-mono tracking-[0.04em] text-[var(--theme-text-secondary)] hover:text-[var(--theme-cyan)] transition-colors"
          >
            GitHub
          </a>
          <SiteThemeToggle />
          <Link
            href="/demo/"
            className="inline-flex items-center justify-center border border-[var(--theme-gold)] bg-[var(--theme-surface)] hover:bg-[var(--theme-gold-fill)] hover:text-[var(--theme-gold-on-fill)] px-3.5 py-1.5 text-[11px] font-mono font-medium tracking-[0.06em] text-[var(--theme-text)] transition-colors whitespace-nowrap"
          >
            Launch Simulator
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="eluvix-mobile-drawer"
            className="lg:hidden p-1.5 flex items-center justify-center border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-gold)] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="eluvix-mobile-drawer"
          className="fixed inset-x-0 top-[54px] z-50 lg:hidden bg-[var(--theme-bg)] border-b border-[var(--theme-gold-border)] px-5 py-5 font-mono"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {NAV_PAGES.map((item) =>
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 text-xs uppercase border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] hover:border-[var(--theme-cyan)] hover:text-[var(--theme-cyan)] transition-colors"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 text-xs uppercase border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)] hover:border-[var(--theme-cyan)] hover:text-[var(--theme-cyan)] transition-colors"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>
          <div className="mt-4 pt-3 border-t border-[var(--theme-border)] flex flex-wrap gap-5 text-xs text-[var(--theme-text-muted)]">
            <a
              href="https://github.com/Eluvixos/router"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--theme-cyan)]"
            >
              Eluvixos/router
            </a>
            <a
              href="https://github.com/Eluvixos/eluvix"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--theme-cyan)]"
            >
              Eluvixos/eluvix
            </a>
            <a
              href="https://axonwall.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--theme-gold)]"
            >
              axonwall.com
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
