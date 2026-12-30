import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Network,
  Shield,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { Navbar } from '../../components/Navbar';

const FEATURES = [
  {
    icon: Network,
    title: 'Switchyard L7 AI Balancer',
    desc: 'PrefixRadixTree KV-cache affinity routing, ETTC SLO estimation, modality classification, and dynamic fallback across local, LAN, and cloud engines.',
  },
  {
    icon: Shield,
    title: 'PrivacyGuard DLP & Ceiling Firewall',
    desc: 'Reversible PII/secret tokenization plus fail-closed x-eluvix-model-ceiling enforcement (409/422 local_model_required) and x-eluvix-hops recursion limits.',
  },
  {
    icon: Cpu,
    title: 'Eluvix Visual Node Routing Editor',
    desc: 'Drag-and-drop graph canvas compiled deterministically to router configs with bidirectional decompilation, auto-layout, diagnostics, and live health badges.',
  },
  {
    icon: Layers,
    title: 'Local Engines & Billama 4.1 Proxy',
    desc: 'Native discovery for vLLM, Ollama, RamaLama, ComfyUI, Lemonade, and LiteRT — plus an auth-gated SSRF-validated proxy to the Billama config marketplace.',
  },
];

export default function RouterPage() {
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

          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-mono text-cyan-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Eluvixos/router · Port :3588</span>
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Eluvix Router
        </h1>
        <p className="mt-4 text-lg text-[var(--theme-text-muted)] leading-relaxed max-w-3xl">
          The sovereign AI gateway and Eluvix Visual Node Routing Editor. Route LLM, vision, audio,
          and media synthesis traffic across sovereign GPU clusters with zero vendor lock-in.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="https://router.eluvix.com"
            className="inline-flex items-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] px-5 py-2.5 text-sm font-semibold text-[var(--theme-gold-on-fill)] transition-colors"
          >
            Open router.eluvix.com <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="https://github.com/Eluvixos/router"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[var(--theme-cyan)]/55 bg-[var(--theme-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--theme-cyan)] hover:bg-[var(--theme-card-hover)] transition-colors"
          >
            View on GitHub <ExternalLink className="w-4 h-4" />
          </a>
          <Link
            href="/docs/eluvix-ai-router"
            className="inline-flex items-center gap-2 border border-[var(--theme-border)] bg-[var(--theme-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--theme-text)] hover:border-[var(--theme-gold)] transition-colors"
          >
            Read Router Docs <ArrowRight className="w-4 h-4 text-[var(--theme-gold)]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-14">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6"
              >
                <Icon className="w-5 h-5 text-cyan-400 mb-3" />
                <h2 className="text-lg font-bold mb-2">{f.title}</h2>
                <p className="text-sm text-[var(--theme-text-muted)] leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6">
          <div className="flex items-center gap-2 text-sm font-semibold mb-3">
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span>Quick Start</span>
          </div>
          <pre className="text-xs font-mono overflow-x-auto rounded-xl bg-[var(--theme-code-bg)] border border-[var(--theme-border)] p-4 text-[var(--theme-text)]">
{`git clone https://github.com/Eluvixos/router.git
cd router && pnpm install
pnpm --filter @eluvix/router-core build
pnpm --filter nextjs dev   # http://127.0.0.1:3588`}
          </pre>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[var(--theme-text-muted)]">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              Dual-protocol HTTP/HTTPS demuxer on :3588
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              Optional Electron desktop daemon &amp; tray app
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
