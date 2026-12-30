import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Calendar,
  CheckCircle2,
  Database,
  ExternalLink,
  Lock,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { Navbar } from '../../components/Navbar';

const FEATURES = [
  {
    icon: Lock,
    title: 'Strict Local-Only Privacy Ceiling',
    desc: 'Stamps x-eluvix-model-ceiling on every request sent to Eluvix Router and strictly suppresses outbound Billama probes when running in local-only mode.',
  },
  {
    icon: Calendar,
    title: 'Secretary Mode 2.0',
    desc: 'Built-in calendar conflict detection, free-slot discovery, daily briefings, debriefs, reminders, and per-task autonomy defaults with human-in-the-loop approvals.',
  },
  {
    icon: Database,
    title: 'Sovereign SQLite Memory',
    desc: 'Stores user-scoped semantic/BM25 memories, schedules, and approvals locally in eluvix-brain.db with zero mandatory cloud databases.',
  },
  {
    icon: ShieldCheck,
    title: 'Clean Router Boundary',
    desc: 'Decoupled 2-package monorepo (@eluvixos/eluvix-core + @eluvixos/web on port :3590) that forwards persona, manifest, scope, and x-eluvix-hops headers.',
  },
];

export default function EluvixPage() {
  return (
    <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Eluvix Sovereign Stack
          </Link>

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-mono text-emerald-400">
            <Bot className="w-3.5 h-3.5" />
            <span>Eluvixos/eluvix · Port :3590</span>
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Eluvix Personal &amp; Executive AI
        </h1>
        <p className="mt-4 text-lg text-[var(--theme-text-muted)] leading-relaxed max-w-3xl">
          Your standalone, local-first AI secretary and personal memory daemon. Built to stay private
          by default while delegating inference to any Eluvix Router gateway over a strict header
          contract.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="https://github.com/Eluvixos/eluvix"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] px-5 py-2.5 text-sm font-semibold text-[var(--theme-gold-on-fill)] transition-colors"
          >
            View on GitHub <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://router.eluvix.com"
            className="inline-flex items-center gap-2 border border-[var(--theme-cyan)]/55 bg-[var(--theme-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--theme-cyan)] hover:bg-[var(--theme-card-hover)] transition-colors"
          >
            Pair with router.eluvix.com <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-14">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6"
              >
                <Icon className="w-5 h-5 text-emerald-400 mb-3" />
                <h2 className="text-lg font-bold mb-2">{f.title}</h2>
                <p className="text-sm text-[var(--theme-text-muted)] leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6">
          <div className="flex items-center gap-2 text-sm font-semibold mb-3">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span>Quick Start</span>
          </div>
          <pre className="text-xs font-mono overflow-x-auto rounded-xl bg-[var(--theme-code-bg)] border border-[var(--theme-border)] p-4 text-[var(--theme-text)]">
{`git clone https://github.com/Eluvixos/eluvix.git
cd eluvix && pnpm install
pnpm --filter @eluvixos/eluvix-core build
pnpm --filter @eluvixos/web dev   # http://127.0.0.1:3590`}
          </pre>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[var(--theme-text-muted)]">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Sends x-eluvix-model-ceiling: local-only by default
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Loop-safe x-eluvix-hops forwarding on nested calls
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
