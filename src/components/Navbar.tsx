'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, ExternalLink, Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { SiteThemeToggle } from './SiteThemeToggle';

const PLATFORM_ITEMS: Array<{ label: string; desc: string; href: string; external?: boolean }> = [
  {
    label: 'Permafrost Vault & BaaS',
    desc: 'Immutable WORM S3, PBS & OpenZFS backup appliance',
    href: '/permafrost',
  },
  {
    label: 'Permafrost BaaS Portal',
    desc: 'Cloud backup-as-a-service powered by FreeIPA & Billama',
    href: 'https://permafrost.eluvix.com',
    external: true,
  },
  {
    label: 'Eluvix AI',
    desc: 'Encrypted multi-tenant AI cockpit & voice (:3590)',
    href: '/eluvix',
  },
  {
    label: 'Eluvix Router',
    desc: 'Local-first LLM routing & DLP gateway (:3588)',
    href: '/router',
  },
  {
    label: 'EluvixOS',
    desc: 'Linux 6.12 LTS, Ring-0 BPF-LSM, OpenZFS & K3s',
    href: '/os',
  },
  {
    label: 'Architecture',
    desc: 'End-to-end sovereign stack topology',
    href: '/architecture',
  },
  {
    label: 'Live Simulator',
    desc: 'Interactive topology & failover sandbox',
    href: '/demo/',
  },
  {
    label: 'Releases',
    desc: 'Signed appliance builds & changelogs',
    href: '/releases',
  },
];

export const FASTEXT_BAR = [
  { label: 'Backup & DR', href: '/permafrost', bg: 'bg-[var(--theme-surface)]', fg: 'text-[var(--theme-cyan)]' },
  { label: 'Security & VMware Exit', href: '/security', bg: 'bg-[var(--theme-gold-fill)]', fg: 'text-[var(--theme-gold-on-fill)]' },
  { label: 'Private AI', href: '/router', bg: 'bg-[var(--theme-surface)]', fg: 'text-[var(--theme-gold)]' },
  { label: 'EluvixOS Docs', href: '/docs', bg: 'bg-[var(--theme-surface)]', fg: 'text-[var(--theme-text)]' },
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
  const [platformOpen, setPlatformOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setPlatformOpen(false);
      }
    }
    function onClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setPlatformOpen(false);
      }
    }
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const isPlatformActive = PLATFORM_ITEMS.some(
    (item) =>
      !item.external &&
      (pathname.startsWith(item.href) ||
        (item.href === '/permafrost' && pathname.startsWith('/vault')))
  );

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
          className="hidden lg:flex items-center gap-6 text-[12px] tracking-[0.04em] font-mono text-[var(--theme-text-secondary)]"
        >
          <Link
            href="/permafrost"
            aria-current={
              pathname.startsWith('/permafrost') || pathname.startsWith('/vault')
                ? 'page'
                : undefined
            }
            className={`font-semibold whitespace-nowrap transition-colors ${
              pathname.startsWith('/permafrost') || pathname.startsWith('/vault')
                ? 'text-[var(--theme-cyan)]'
                : 'text-[var(--theme-text)] hover:text-[var(--theme-cyan)]'
            }`}
          >
            Backup &amp; DR
          </Link>

          <Link
            href="/security"
            aria-current={pathname.startsWith('/security') ? 'page' : undefined}
            className={`font-semibold whitespace-nowrap transition-colors ${
              pathname.startsWith('/security')
                ? 'text-[var(--theme-gold)]'
                : 'text-[var(--theme-text)] hover:text-[var(--theme-gold)]'
            }`}
          >
            Security &amp; VMware Exit
          </Link>

          <Link
            href="/router"
            aria-current={pathname.startsWith('/router') ? 'page' : undefined}
            className={`font-semibold whitespace-nowrap transition-colors ${
              pathname.startsWith('/router')
                ? 'text-[var(--theme-gold)]'
                : 'text-[var(--theme-text)] hover:text-[var(--theme-gold)]'
            }`}
          >
            Private AI
          </Link>

          <Link
            href="/partners"
            aria-current={pathname.startsWith('/partners') ? 'page' : undefined}
            className={`whitespace-nowrap transition-colors ${
              pathname.startsWith('/partners')
                ? 'text-[var(--theme-cyan)] font-semibold'
                : 'hover:text-[var(--theme-cyan)]'
            }`}
          >
            Partners
          </Link>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setPlatformOpen(true)}
            onMouseLeave={() => setPlatformOpen(false)}
          >
            <button
              type="button"
              onClick={() => setPlatformOpen((v) => !v)}
              aria-expanded={platformOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 cursor-pointer transition-colors ${
                isPlatformActive
                  ? 'text-[var(--theme-cyan)]'
                  : 'hover:text-[var(--theme-cyan)]'
              }`}
            >
              <span>Platform</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  platformOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {platformOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full pt-2 w-[340px] z-50"
              >
                <div className="border border-[var(--theme-gold-border)] bg-[var(--theme-bg)] shadow-2xl p-2 grid grid-cols-1 gap-0.5">
                  {PLATFORM_ITEMS.map((item) => {
                    if (item.external) {
                      return (
                        <a
                          key={item.href}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          role="menuitem"
                          onClick={() => setPlatformOpen(false)}
                          className="flex items-start justify-between gap-2 px-3 py-2.5 hover:bg-[var(--theme-surface)] transition-colors group"
                        >
                          <div>
                            <div className="text-[12px] font-medium text-[var(--theme-cyan)] group-hover:text-[var(--theme-gold)]">
                              {item.label}
                            </div>
                            <div className="text-[11px] text-[var(--theme-text-muted)] font-sans mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                          <ExternalLink className="w-3.5 h-3.5 text-[var(--theme-text-muted)] shrink-0 mt-0.5" />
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
                        role="menuitem"
                        onClick={() => setPlatformOpen(false)}
                        className={`block px-3 py-2.5 transition-colors ${
                          active
                            ? 'bg-[var(--theme-surface)] text-[var(--theme-cyan)]'
                            : 'hover:bg-[var(--theme-surface)] text-[var(--theme-text)]'
                        }`}
                      >
                        <div className="text-[12px] font-medium">{item.label}</div>
                        <div className="text-[11px] text-[var(--theme-text-muted)] font-sans mt-0.5">
                          {item.desc}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/docs"
            aria-current={pathname.startsWith('/docs') ? 'page' : undefined}
            className={`transition-colors ${
              pathname.startsWith('/docs')
                ? 'text-[var(--theme-cyan)]'
                : 'hover:text-[var(--theme-cyan)]'
            }`}
          >
            Docs
          </Link>

          <a
            href="https://blog.eluvix.com"
            className="hover:text-[var(--theme-cyan)] transition-colors"
          >
            Blog
          </a>
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
          <Link
            href="/demo/"
            className="hidden sm:inline-flex items-center text-[12px] font-mono tracking-[0.04em] text-[var(--theme-text-secondary)] hover:text-[var(--theme-cyan)] transition-colors"
          >
            Simulator
          </Link>
          <SiteThemeToggle />
          <Link
            href="/security"
            className="inline-flex items-center justify-center bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] px-3.5 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-[0.06em] transition-colors whitespace-nowrap"
          >
            Request Briefing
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
          className="fixed inset-x-0 top-[54px] z-50 lg:hidden bg-[var(--theme-bg)] border-b border-[var(--theme-gold-border)] px-5 py-5 font-mono max-h-[calc(100vh-54px)] overflow-y-auto"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <Link
              href="/permafrost"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-xs text-center border border-[var(--theme-cyan)]/50 bg-[var(--theme-surface)] text-[var(--theme-cyan)] font-semibold"
            >
              Backup &amp; DR
            </Link>
            <Link
              href="/security"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-xs text-center border border-[var(--theme-gold)] bg-[var(--theme-surface)] text-[var(--theme-gold)] font-semibold"
            >
              Security &amp; VMware Exit
            </Link>
            <Link
              href="/router"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-xs text-center border border-[var(--theme-gold-border)] bg-[var(--theme-surface)] text-[var(--theme-gold)] font-semibold"
            >
              Private AI
            </Link>
            <Link
              href="/partners"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-xs text-center border border-[var(--theme-cyan)]/40 bg-[var(--theme-surface)] text-[var(--theme-cyan)] font-semibold"
            >
              Partners
            </Link>
            <Link
              href="/docs"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-xs text-center border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text-secondary)]"
            >
              Docs
            </Link>
            <a
              href="https://blog.eluvix.com"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-xs text-center border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text-secondary)]"
            >
              Blog
            </a>
            {PLATFORM_ITEMS.map((item) => {
              if (item.external) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2.5 text-xs text-center border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-cyan)]"
                  >
                    {item.label} ↗
                  </a>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 text-xs text-center border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text-secondary)] hover:text-[var(--theme-cyan)]"
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 pt-3 border-t border-[var(--theme-border)] flex items-center justify-between text-xs text-[var(--theme-text-secondary)]">
            <a
              href="https://github.com/Eluvixos/router"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--theme-cyan)]"
            >
              GitHub
            </a>
            <Link
              href="/security"
              onClick={() => setMobileOpen(false)}
              className="text-[var(--theme-gold)] underline underline-offset-4"
            >
              Request Briefing &rarr;
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
