'use client';

import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type SiteThemeMode = 'dark' | 'light';

const SITE_THEME_KEY = 'eluvix_site_theme';
const SITE_THEME_EVENT = 'eluvix-site-theme-change';

const DEMO_INLINE_VARS = [
  '--theme-bg',
  '--theme-text',
  '--theme-text-muted',
  '--theme-card',
  '--theme-card-bg',
  '--theme-border',
  '--theme-accent',
  '--theme-accent-hover',
  '--theme-ring',
  '--theme-reader-bg',
  '--theme-reader-text',
  '--theme-reader-coord',
  '--theme-selection-bg',
  '--theme-selection-text',
  '--wf-bg',
  '--wf-text',
  '--wf-text-muted',
  '--wf-card-bg',
  '--wf-border',
  '--wf-accent',
  '--wf-accent-hover',
  '--wf-ring',
  '--wf-reader-bg',
  '--wf-reader-text',
  '--wf-reader-coord',
  '--wf-selection-bg',
  '--wf-selection-text',
];

function applySiteTheme(mode: SiteThemeMode) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  for (const name of DEMO_INLINE_VARS) {
    root.style.removeProperty(name);
  }
  root.removeAttribute('data-theme');
  root.setAttribute('data-site-theme', mode);
  if (mode === 'light') {
    root.classList.add('light');
    root.classList.remove('dark');
  } else {
    root.classList.add('dark');
    root.classList.remove('light');
  }
}

export function SiteThemeToggle({ className = '' }: { className?: string }) {
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<SiteThemeMode>('dark');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.location.pathname.indexOf('/demo') === 0) {
      setMounted(true);
      return;
    }

    let initial: SiteThemeMode = 'dark';
    try {
      initial = localStorage.getItem(SITE_THEME_KEY) === 'light' ? 'light' : 'dark';
    } catch {
      initial = 'dark';
    }
    applySiteTheme(initial);
    setMode(initial);
    setMounted(true);

    const onStorage = (e: StorageEvent) => {
      if (e.key === SITE_THEME_KEY) {
        const next: SiteThemeMode = e.newValue === 'light' ? 'light' : 'dark';
        applySiteTheme(next);
        setMode(next);
      }
    };

    const onCustomChange = (e: Event) => {
      const detail = (e as CustomEvent<SiteThemeMode>).detail;
      const next: SiteThemeMode = detail === 'light' ? 'light' : 'dark';
      setMode(next);
    };

    window.addEventListener('storage', onStorage);
    window.addEventListener(SITE_THEME_EVENT, onCustomChange);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(SITE_THEME_EVENT, onCustomChange);
    };
  }, []);

  const toggle = () => {
    const next: SiteThemeMode = mode === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(SITE_THEME_KEY, next);
    } catch {
      // ignore storage errors in restricted browsing modes
    }
    applySiteTheme(next);
    setMode(next);
    window.dispatchEvent(new CustomEvent<SiteThemeMode>(SITE_THEME_EVENT, { detail: next }));
  };

  const isLight = mounted && mode === 'light';
  const label = isLight ? 'Switch to dark theme' : 'Switch to light theme';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      aria-pressed={isLight}
      title={label}
      className={`inline-flex items-center gap-1.5 border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-cyan)] text-[var(--theme-text)] hover:text-[var(--theme-cyan)] px-2.5 py-1.5 text-[11px] font-mono tracking-[0.04em] transition-colors cursor-pointer whitespace-nowrap ${className}`}
    >
      {isLight ? (
        <>
          <Moon className="w-3.5 h-3.5 text-[var(--theme-cyan)]" aria-hidden="true" />
          <span className="hidden sm:inline">Dark</span>
        </>
      ) : (
        <>
          <Sun className="w-3.5 h-3.5 text-[var(--theme-gold)]" aria-hidden="true" />
          <span className="hidden sm:inline">Light</span>
        </>
      )}
    </button>
  );
}
