'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Shield, Menu, X, ExternalLink, ArrowLeft } from 'lucide-react';
import { DocsSidebar } from './DocsSidebar';
import { Logo } from '../../../components/Logo';
import { SiteThemeToggle } from '../../../components/SiteThemeToggle';
import type { NavManifest } from './navTypes';

/**
 * Client shell for the docs layout: header, mobile drawer state, and the
 * sidebar slots. The nav data comes from the server layout (loaded from
 * the docs submodule's nav.yaml at build time) as a plain prop, so this
 * client component never imports the server-side nav loader.
 */
export function DocsLayoutShell({
  nav,
  children,
}: {
  nav: NavManifest;
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  // P1-3: move focus into the drawer on open, trap Tab inside it, close on
  // Escape, and restore focus to the hamburger on close.
  useEffect(() => {
    if (!mobileOpen) return;
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    drawerRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previouslyFocusedRef.current?.focus();
    };
  }, [mobileOpen]);

  return (
    <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] flex flex-col">
      {/* Docs Header matching main masthead */}
      <header className="sticky top-0 z-40 h-[54px] bg-[var(--theme-header-bg)] backdrop-blur-sm border-b border-[var(--theme-gold-border)] shrink-0">
        <div className="h-[54px] flex items-center px-4 sm:px-6 justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              ref={hamburgerRef}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-1.5 border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-gold)] cursor-pointer"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileOpen}
              aria-controls="docs-mobile-drawer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

            <Link href="/" className="flex items-center gap-2.5 group">
              <Logo variant="icon" size="sm" showSubtext={false} />
              <span className="font-display font-bold text-base text-[var(--theme-text)] tracking-[0.14em] uppercase">
                Eluvix Docs
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-[12px] font-mono tracking-[0.04em] text-[var(--theme-text-secondary)]">
            <Link href="/" className="hidden sm:flex items-center gap-1.5 hover:text-[var(--theme-cyan)] transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" /> Home
            </Link>
            <Link href="/security" className="hidden md:inline-block hover:text-[var(--theme-cyan)] transition-colors">
              Consulting
            </Link>
            <a
              href="https://router.eluvix.com"
              className="hidden lg:inline-block text-[var(--theme-gold)] hover:text-[var(--theme-cyan)] transition-colors"
            >
              router.eluvix.com
            </a>
            <Link href="/architecture" className="hidden md:inline-block hover:text-[var(--theme-cyan)] transition-colors">
              Architecture
            </Link>
            <Link href="/releases" className="hidden md:inline-block hover:text-[var(--theme-cyan)] transition-colors">
              Releases
            </Link>
            <SiteThemeToggle />
            <a
              href="https://github.com/Eluvixos/eluvixos"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 border border-[var(--theme-gold-border)] bg-[var(--theme-surface)] px-2.5 py-1 text-[11px] text-[var(--theme-text)] hover:border-[var(--theme-cyan)] hover:text-[var(--theme-cyan)] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {/* Desktop Sidebar */}
        <div className="hidden md:block w-72 shrink-0 sticky top-14 h-[calc(100vh-3.5rem)]">
          <DocsSidebar nav={nav} />
        </div>

        {/* Mobile Sidebar Drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              className="fixed inset-0 bg-black/80"
              onClick={() => setMobileOpen(false)}
            />
            <div
              ref={drawerRef}
              id="docs-mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Documentation menu"
              tabIndex={-1}
              className="relative z-10 w-4/5 max-w-sm h-full bg-[var(--theme-bg)] border-r border-[var(--theme-gold)] flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-[var(--theme-border)]">
                <span className="font-mono font-bold text-sm text-[var(--theme-gold)] uppercase">Docs Index</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-1.5 bg-[var(--theme-surface)] text-[var(--theme-text)] hover:text-[var(--theme-gold)]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-hidden">
                <DocsSidebar nav={nav} onClose={() => setMobileOpen(false)} />
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main id="main-content" tabIndex={-1} className="flex-1 min-w-0 px-6 sm:px-10 lg:px-12 py-10 max-w-4xl">
          {children}
        </main>
      </div>
    </div>
  );
}
