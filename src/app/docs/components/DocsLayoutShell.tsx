'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Shield, Menu, X, ExternalLink, ArrowLeft } from 'lucide-react';
import { DocsSidebar } from './DocsSidebar';
import { Logo } from '../../../components/Logo';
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
    <div className="min-h-screen bg-[#000000] text-[#f3f2f2] flex flex-col font-mono tt-site">
      {/* Top Teletext Docs Header */}
      <header className="sticky top-0 z-40 bg-[#0808f4] border-b-2 border-[#000000] h-14 shrink-0 flex items-center px-4 sm:px-6 justify-between">
        <div className="flex items-center gap-3">
          <button
            ref={hamburgerRef}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 bg-[#000000] text-[#f7f715] cursor-pointer"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileOpen}
            aria-controls="docs-mobile-drawer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link href="/" className="flex items-center gap-2.5 group">
            <Logo variant="icon" size="sm" showSubtext={false} />
            <div className="flex items-center gap-2">
              <span className="font-black text-base text-[#f3f2f2] tracking-wider">P500</span>
              <span className="font-black text-base text-[#f7f715] tracking-wider uppercase">
                ELUVIX DOCS
              </span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2 text-xs font-black uppercase">
          <Link
            href="/"
            className="hidden sm:flex items-center gap-1.5 text-[#f3f2f2] hover:bg-[#000000] hover:text-[#f7f715] px-2.5 py-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> 100 HOME
          </Link>
          <Link
            href="/architecture"
            className="hidden sm:inline-block text-[#f3f2f2] hover:bg-[#000000] hover:text-[#00e5ff] px-2.5 py-1.5"
          >
            600 ARCH
          </Link>
          <Link
            href="/releases"
            className="hidden sm:inline-block text-[#f3f2f2] hover:bg-[#000000] hover:text-[#00d455] px-2.5 py-1.5"
          >
            900 RELEASES
          </Link>
          <a
            href="https://github.com/Eluvixos/eluvixos"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-[#000000] text-[#00e5ff] hover:bg-[#f7f715] hover:text-[#000000] px-2.5 py-1.5"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span className="hidden sm:inline">GitHub</span>
          </a>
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
              className="relative z-10 w-4/5 max-w-sm h-full bg-[#000000] border-r-2 border-[#f7f715] flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b-2 border-[#3a3a3a]">
                <span className="font-black text-sm text-[#f7f715] uppercase">P500 Index</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-1.5 bg-[#090909] text-[#f3f2f2] hover:text-[#f7f715]"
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
