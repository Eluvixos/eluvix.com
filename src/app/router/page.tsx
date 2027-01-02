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
import {
  CommercialActionButton,
  type CommercialSku,
} from '../../components/CommercialActionModal';

const PRIVATE_AI_WORKSPACE_SKU: CommercialSku = {
  sku: 'ELVX-AI-WS-25',
  name: 'Eluvix Sovereign Private AI Workspace',
  priceLabel: '$799',
  unitPriceCents: 79900,
  billingLabel: '/ month',
  description: '25 seats, private :3588 LAN/WireGuard gateway, PrivacyGuard DLP & ceiling firewall.',
  includedNote: '25 seats · private :3588 LAN/WG gateway',
  category: 'ai_workspace',
  depositAllowed: false,
};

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
          <CommercialActionButton
            sku={PRIVATE_AI_WORKSPACE_SKU}
            initialMode="checkout"
            className="inline-flex items-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] px-5 py-2.5 text-sm font-semibold text-[var(--theme-gold-on-fill)] transition-colors cursor-pointer"
          >
            Start Private AI Workspace ($799/mo) <ArrowRight className="w-4 h-4" />
          </CommercialActionButton>
          <CommercialActionButton
            sku={PRIVATE_AI_WORKSPACE_SKU}
            initialMode="quote"
            className="inline-flex items-center gap-2 border border-[var(--theme-gold-border)] bg-[var(--theme-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--theme-gold)] hover:border-[var(--theme-gold)] transition-colors cursor-pointer"
          >
            Instant Formal Quote / Net-30 PO
          </CommercialActionButton>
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

        {/* Commercial Tier: Sovereign Private AI Workspace */}
        <section className="mt-12 border border-[var(--theme-gold-border)] bg-[var(--theme-card)] p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--theme-cyan)]">
              <Sparkles className="w-3.5 h-3.5 text-[var(--theme-gold)]" />
              <span>Commercial Managed Tier &middot; Zero Data Egress</span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--theme-text)]">
              Eluvix Sovereign Private AI Workspace
            </h2>
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="font-display font-extrabold text-4xl text-[var(--theme-gold)]">
                $799
              </span>
              <span className="font-mono text-sm text-[var(--theme-text-muted)]">
                / month &middot; 25 seats included &middot; private :3588 LAN/WG gateway
              </span>
            </div>
            <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">
              Give your engineering, legal, or ops teams a unified private AI workspace backed by
              your own LAN or WireGuard-connected <code className="font-mono text-[var(--theme-cyan)]">:3588</code>{' '}
              gateway, PrivacyGuard DLP tokenization, and fail-closed{' '}
              <code className="font-mono text-[var(--theme-gold)]">x-eluvix-model-ceiling: local-only</code>{' '}
              enforcement.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-[var(--theme-text)]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                25 team seats with RBAC &amp; SSO ready
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Private :3588 LAN / WireGuard gateway
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Reversible PII/secret DLP tokenization
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Card, US Bank ACH, or Net-30 PO
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-3 shrink-0 min-w-[240px]">
            <CommercialActionButton
              sku={PRIVATE_AI_WORKSPACE_SKU}
              initialMode="checkout"
              className="w-full inline-flex items-center justify-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-sm px-6 py-3 transition-colors cursor-pointer"
            >
              Pay / Subscribe Online <ArrowRight className="w-4 h-4" />
            </CommercialActionButton>
            <CommercialActionButton
              sku={PRIVATE_AI_WORKSPACE_SKU}
              initialMode="quote"
              className="w-full inline-flex items-center justify-center gap-2 border border-[var(--theme-cyan)]/55 bg-[var(--theme-surface)] hover:bg-[var(--theme-card-hover)] text-[var(--theme-cyan)] font-mono text-xs uppercase tracking-[0.06em] px-5 py-2.5 transition-colors cursor-pointer"
            >
              Get Instant Formal Quote
            </CommercialActionButton>
            <a
              href="https://router.eluvix.com"
              className="text-center font-mono text-[11px] text-[var(--theme-text-muted)] hover:text-[var(--theme-cyan)] underline underline-offset-4"
            >
              Open router.eluvix.com &rarr;
            </a>
          </div>
        </section>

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
