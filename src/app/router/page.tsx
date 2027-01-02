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
import { Gh200TelemetryCard } from '../../components/Gh200TelemetryCard';

const GH200_API_PLANS: Array<{
  badge: string;
  title: string;
  price: string;
  unit: string;
  desc: string;
  bullets: string[];
  sku: CommercialSku;
  highlight?: boolean;
}> = [
  {
    badge: 'SOLO BUILDER · gh200-api-pro',
    title: 'Pro Dev',
    price: '$49',
    unit: '/ month',
    desc: 'Direct bare-metal GH200 OpenAI-compatible API endpoint for OpenCode, Cursor, and CI coding agents.',
    bullets: [
      'DeepSeek-V4.1-Flash-1214 on athena-gh200-peer',
      'Zero prompt retention · local-only ceiling',
      'WireGuard / LAN :3588/v1 endpoint',
    ],
    sku: {
      sku: 'gh200-api-pro',
      name: 'Direct Bare-Metal GH200 API — Pro Dev',
      priceLabel: '$49',
      unitPriceCents: 4900,
      billingLabel: '/ month',
      category: 'ai_workspace',
      depositAllowed: false,
    },
  },
  {
    badge: 'ENGINEERING TEAM · gh200-api-team',
    title: 'Team',
    price: '$199',
    unit: '/ month',
    desc: 'Shared team throughput, per-developer API keys, and PrivacyGuard DLP tokenization for engineering orgs.',
    bullets: [
      'Up to 15 developer keys with usage quotas',
      'Reversible PII & secret DLP scrubbing',
      'Priority GH200 KV-cache affinity routing',
    ],
    highlight: true,
    sku: {
      sku: 'gh200-api-team',
      name: 'Direct Bare-Metal GH200 API — Team',
      priceLabel: '$199',
      unitPriceCents: 19900,
      billingLabel: '/ month',
      category: 'ai_workspace',
      depositAllowed: false,
    },
  },
  {
    badge: 'PREPAID PACK · gh200-token-pack-100m',
    title: '100M Token Pack',
    price: '$20',
    unit: 'one-time prepaid',
    desc: 'Predictable burst capacity for batch evals, repo migrations, and overnight agent runs with zero surprise overages.',
    bullets: [
      '100M tokens on sovereign bare-metal GH200',
      'No monthly seat commitment required',
      'Stackable across Pro Dev or Team keys',
    ],
    sku: {
      sku: 'gh200-token-pack-100m',
      name: 'GH200 Sovereign 100M Token Pack',
      priceLabel: '$20',
      unitPriceCents: 2000,
      billingLabel: 'one-time (100M tokens)',
      category: 'ai_workspace',
      depositAllowed: false,
    },
  },
];

const AGENTOPS_HOSTED_SKU: CommercialSku = {
  sku: 'ai-agentops-pod-hosted',
  name: 'Eluvix Sovereign AgentOps Pod — Hosted Dedicated',
  priceLabel: '$1,499',
  unitPriceCents: 149900,
  billingLabel: '/ month',
  description: 'Managed dedicated Paperclip + Multica + Eluvix Router pod running on sovereign bare-metal infrastructure.',
  includedNote: 'Paperclip + Multica + Eluvix Router · Dedicated Pod',
  category: 'ai_workspace',
  depositAllowed: false,
};

const AGENTOPS_ONPREM_SKU: CommercialSku = {
  sku: 'ai-agentops-pod-onprem',
  name: 'Eluvix Sovereign AgentOps Pod — On-Prem Enterprise',
  priceLabel: '$4,999',
  unitPriceCents: 499900,
  billingLabel: '/ year',
  description: 'Self-hosted enterprise Paperclip + Multica + Eluvix Router bundle deployed inside your own air-gapped or VPC enclave.',
  includedNote: '$500 refundable deposit available to schedule deployment',
  category: 'ai_workspace',
  depositAllowed: true,
  depositCents: 50000,
};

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

        {/* Direct Bare-Metal Sovereign GH200 API Plans */}
        <section className="mt-12 space-y-5">
          <div className="space-y-1.5">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--theme-cyan)]">
              Direct Bare-Metal Sovereign GH200 API &middot; Zero Prompt Retention
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--theme-text)]">
              OpenAI-Compatible Developer API Plans
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {GH200_API_PLANS.map((plan) => (
              <div
                key={plan.sku.sku}
                className={`p-6 border bg-[var(--theme-card)] flex flex-col justify-between gap-5 ${
                  plan.highlight ? 'border-[var(--theme-gold)]' : 'border-[var(--theme-border)]'
                }`}
              >
                <div className="space-y-3">
                  <span className="inline-block font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--theme-cyan)]">
                    {plan.badge}
                  </span>
                  <h3 className="font-display font-bold text-2xl text-[var(--theme-text)]">
                    {plan.title}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display font-extrabold text-3xl text-[var(--theme-gold)]">
                      {plan.price}
                    </span>
                    <span className="font-mono text-xs text-[var(--theme-text-muted)]">
                      {plan.unit}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--theme-text-secondary)] leading-relaxed">
                    {plan.desc}
                  </p>
                  <ul className="space-y-2 pt-2 border-t border-[var(--theme-border)] text-xs text-[var(--theme-text)]">
                    {plan.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2 pt-2">
                  <CommercialActionButton
                    sku={plan.sku}
                    initialMode="checkout"
                    className="w-full inline-flex items-center justify-center gap-1.5 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] text-xs font-semibold px-4 py-2.5 transition-colors cursor-pointer"
                  >
                    Order {plan.title} <ArrowRight className="w-3.5 h-3.5" />
                  </CommercialActionButton>
                  <CommercialActionButton
                    sku={plan.sku}
                    initialMode="quote"
                    className="w-full font-mono text-[11px] text-[var(--theme-text-muted)] hover:text-[var(--theme-gold)] underline underline-offset-4 py-1 cursor-pointer"
                  >
                    Formal Quote / Net-30 PO
                  </CommercialActionButton>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Verifiable x-eluvix-* Telemetry & IDE Config */}
        <Gh200TelemetryCard />

        {/* Eluvix Sovereign AgentOps Pod */}
        <section className="mt-12 space-y-5">
          <div className="space-y-1.5">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--theme-gold)]">
              Paperclip + Multica + Eluvix Router
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--theme-text)]">
              Eluvix Sovereign AgentOps Pod
            </h2>
            <p className="text-sm text-[var(--theme-text-muted)] max-w-3xl">
              Autonomous multi-agent orchestration wired directly to your private{' '}
              <code className="font-mono text-[var(--theme-cyan)]">:3588</code> gateway with human
              approval gates, DLP scrubbing, and audit logging.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="border border-[var(--theme-gold)] bg-[var(--theme-card)] p-7 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--theme-gold)]">
                  Managed Dedicated &middot; ai-agentops-pod-hosted
                </span>
                <h3 className="font-display font-bold text-2xl text-[var(--theme-text)]">
                  Hosted Dedicated Pod
                </h3>
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-extrabold text-4xl text-[var(--theme-gold)]">
                    $1,499
                  </span>
                  <span className="font-mono text-xs text-[var(--theme-text-muted)]">/ month</span>
                </div>
                <p className="text-xs text-[var(--theme-text-secondary)] leading-relaxed">
                  Single-tenant Paperclip + Multica + Eluvix Router stack operated on dedicated
                  sovereign hardware with WireGuard ingress and zero prompt retention.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-3 border-t border-[var(--theme-border)]">
                <CommercialActionButton
                  sku={AGENTOPS_HOSTED_SKU}
                  initialMode="checkout"
                  className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-1.5 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] text-xs font-semibold px-4 py-2.5 transition-colors cursor-pointer"
                >
                  Deploy Hosted Pod <ArrowRight className="w-3.5 h-3.5" />
                </CommercialActionButton>
                <CommercialActionButton
                  sku={AGENTOPS_HOSTED_SKU}
                  initialMode="quote"
                  className="flex-1 min-w-[140px] border border-[var(--theme-gold-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-gold)] text-[var(--theme-gold)] font-mono text-xs px-4 py-2.5 transition-colors cursor-pointer"
                >
                  Formal Quote
                </CommercialActionButton>
              </div>
            </div>

            <div className="border border-[var(--theme-cyan)]/60 bg-[var(--theme-card)] p-7 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--theme-cyan)]">
                    Self-Hosted &middot; ai-agentops-pod-onprem
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                    $500 Deposit Optional
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl text-[var(--theme-text)]">
                  On-Prem Enterprise Pod
                </h3>
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-extrabold text-4xl text-[var(--theme-gold)]">
                    $4,999
                  </span>
                  <span className="font-mono text-xs text-[var(--theme-text-muted)]">/ year</span>
                </div>
                <p className="text-xs text-[var(--theme-text-secondary)] leading-relaxed">
                  Deploy Paperclip + Multica + Eluvix Router inside your own air-gapped data center
                  or private rack with enterprise support, upgrade bundles, and RBAC hardening.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-3 border-t border-[var(--theme-border)]">
                <CommercialActionButton
                  sku={AGENTOPS_ONPREM_SKU}
                  initialMode="checkout"
                  className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-1.5 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] text-xs font-semibold px-4 py-2.5 transition-colors cursor-pointer"
                >
                  Checkout / $500 Deposit <ArrowRight className="w-3.5 h-3.5" />
                </CommercialActionButton>
                <CommercialActionButton
                  sku={AGENTOPS_ONPREM_SKU}
                  initialMode="quote"
                  className="flex-1 min-w-[140px] border border-[var(--theme-cyan)]/55 bg-[var(--theme-surface)] hover:border-[var(--theme-cyan)] text-[var(--theme-cyan)] font-mono text-xs px-4 py-2.5 transition-colors cursor-pointer"
                >
                  Formal Quote / PO
                </CommercialActionButton>
              </div>
            </div>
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
