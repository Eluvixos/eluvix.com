import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  Cpu,
  ExternalLink,
  Layers,
  Lock,
  Network,
  Server,
  Shield,
  Sparkles,
  Terminal,
  Zap,
  CheckCircle2,
  Database,
  Boxes,
  ShieldAlert,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { RELEASE_TAG } from '@/lib/release';

const PILLARS = [
  {
    id: 'eluvix',
    name: 'Eluvix',
    subtitle: 'Personal & Executive AI',
    badge: ':3590 · Standalone',
    href: '/eluvix',
    repo: 'https://github.com/Eluvixos/eluvix',
    icon: Bot,
    accent: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    cardHover: 'hover:border-emerald-500/50',
    desc: 'Local-first executive assistant and Secretary Mode 2.0 daemon. Manages briefings, calendar conflict resolution, reminders, approvals, and sovereign SQLite memory (`eluvix-brain.db`).',
    highlights: [
      'Strict `local-only` privacy ceiling by default',
      'Per-task autonomy defaults & approval workflows',
      'Zero outbound probes when `modelCeiling === local-only`',
      'Runs cleanly against any Eluvix Router endpoint',
    ],
  },
  {
    id: 'router',
    name: 'Eluvix Router',
    subtitle: 'Sovereign L7 AI Gateway',
    badge: ':3588 · Switchyard',
    href: '/router',
    repo: 'https://github.com/Eluvixos/router',
    icon: Sparkles,
    accent: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
    cardHover: 'hover:border-cyan-500/50',
    desc: 'High-throughput TypeScript AI routing engine featuring the Eluvix Visual Node Routing Editor, Switchyard L7 load balancer, PrivacyGuard DLP, and 8 autonomous agent harnesses.',
    highlights: [
      'Enforces `x-eluvix-model-ceiling` tightening headers',
      'PrefixRadixTree KV-cache routing & ETTC SLO balancing',
      'Local/LAN engines (vLLM, Ollama, RamaLama, ComfyUI)',
      'Optional Billama 4.1 config marketplace proxy',
    ],
  },
  {
    id: 'os',
    name: 'EluvixOS',
    subtitle: 'Linux 6.12 LTS Security Appliance',
    badge: `${RELEASE_TAG} · 5 Core Roles`,
    href: '/os',
    repo: 'https://github.com/Eluvixos/eluvixos',
    icon: Server,
    accent: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10',
    cardHover: 'hover:border-indigo-500/50',
    desc: 'Converged sovereign infrastructure OS uniting multi-core nftables firewalling, OpenZFS NAS, K3s Kubernetes, KVM/LXC virtualization, and Vigilante autonomous SOC.',
    highlights: [
      '5 modular roles: firewall, NAS, K3s, virt & vigilante',
      'ZFSBootMenu, Btrfs + Snapper & 60s commit-confirm',
      'CO-RE BPF-LSM Ring-0 guard & Post-Quantum Rosenpass',
      'Turnkey host for Eluvix Router and Personal AI',
    ],
  },
];

const COMPANIONS = [
  {
    name: 'Axonwall',
    badge: 'Pure-Go UEFI UKI',
    href: 'https://axonwall.com',
    icon: Cpu,
    desc: 'Dedicated single-file UEFI UKI edge firewall with pure-Go (`CGO_ENABLED=0`) PID 1 `/init` and zero shell attack surface (`CONFIG_MODULES=n`). Runs at the perimeter in front of EluvixOS.',
    cta: 'Visit axonwall.com',
  },
  {
    name: 'Billama 4.1',
    badge: 'Billing & Marketplace',
    href: 'https://billama.net',
    icon: Layers,
    desc: 'Multi-tenant Prisma billing engine, metered app entitlements, config marketplace, and sovereign GPU clearinghouse — sharing ETTC, PrefixRadixTree, and modality classifiers with Eluvix Router.',
    cta: 'Visit billama.net',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[var(--theme-border)] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-accent)]/30 bg-[var(--theme-accent)]/10 px-3.5 py-1 text-xs font-mono font-semibold text-[var(--theme-accent-hover)] mb-6">
                <Shield className="w-3.5 h-3.5" />
                <span>Sovereign Stack Unification · {RELEASE_TAG}</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
                One sovereign stack for{' '}
                <span className="text-[var(--theme-accent)]">Personal AI</span>,{' '}
                <span className="text-cyan-400">Routing</span>, and{' '}
                <span className="text-indigo-400">Infrastructure</span>.
              </h1>

              <p className="mt-6 text-lg text-[var(--theme-text-muted)] leading-relaxed max-w-2xl">
                Run a local-first executive assistant, route tokens across sovereign GPUs with
                deterministic DLP, and operate the hardened Linux 6.12 LTS appliance underneath —
                protected at the edge by Axonwall UKIs and optionally metered with Billama 4.1.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/eluvix"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--theme-accent)] px-5 py-3 text-sm font-semibold text-slate-950 hover:opacity-90 transition"
                >
                  <Bot className="w-4 h-4" />
                  Explore Eluvix AI
                </Link>
                <Link
                  href="/router"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] px-5 py-3 text-sm font-semibold hover:border-cyan-500/50 transition"
                >
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  Eluvix Router
                </Link>
                <Link
                  href="/os"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] px-5 py-3 text-sm font-semibold hover:border-indigo-500/50 transition"
                >
                  <Server className="w-4 h-4 text-indigo-400" />
                  EluvixOS Appliance
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Three Pillars Grid */}
        <section className="py-20 border-b border-[var(--theme-border)]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-3xl font-bold tracking-tight">Three Pillars. Clean Boundaries.</h2>
              <p className="mt-3 text-[var(--theme-text-muted)] max-w-2xl">
                Each layer lives in its own focused repository with explicit HTTP contracts and
                strict security boundaries — deploy one pillar or run the entire stack together.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.id}
                    className={`rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 flex flex-col justify-between transition ${pillar.cardHover}`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${pillar.accent}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-[var(--theme-border)] text-[var(--theme-text-muted)]">
                          {pillar.badge}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold">{pillar.name}</h3>
                      <p className="text-xs font-mono text-[var(--theme-text-muted)] mt-1 mb-4">
                        {pillar.subtitle}
                      </p>
                      <p className="text-sm text-[var(--theme-text-muted)] leading-relaxed mb-5">
                        {pillar.desc}
                      </p>

                      <ul className="space-y-2 mb-6">
                        {pillar.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-[var(--theme-text)]/90">
                            <CheckCircle2 className="w-4 h-4 shrink-0 text-[var(--theme-accent)] mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[var(--theme-border)] flex items-center justify-between text-xs font-medium">
                      <Link
                        href={pillar.href}
                        className="inline-flex items-center gap-1.5 text-[var(--theme-accent)] hover:underline"
                      >
                        Learn more <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <a
                        href={pillar.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]"
                      >
                        GitHub <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Architecture Flow */}
        <section className="py-20 border-b border-[var(--theme-border)]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <h2 className="text-3xl font-bold tracking-tight">How the Stack Connects</h2>
              <p className="mt-3 text-[var(--theme-text-muted)] max-w-2xl">
                Requests flow downward from your personal assistant through deterministic routing
                and privacy enforcement onto sovereign compute, guarded at the network perimeter.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-center">
              {[
                { label: 'Eluvix AI', detail: ':3590 · Secretary Mode', icon: Bot },
                { label: 'Eluvix Router', detail: ':3588 · DLP & Switchyard', icon: Network },
                { label: 'Compute Pool', detail: 'vLLM · Ollama · Cloud', icon: Zap },
                { label: 'EluvixOS', detail: 'nftables · ZFS · K3s · KVM', icon: Server },
                { label: 'Axonwall UKI', detail: 'Go PID 1 Edge Perimeter', icon: Lock },
              ].map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.label}
                    className="rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-4 flex flex-col gap-2 relative"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="w-5 h-5 text-[var(--theme-accent)]" />
                      <span className="text-[10px] font-mono text-[var(--theme-text-muted)]">
                        0{idx + 1}
                      </span>
                    </div>
                    <div className="font-semibold text-sm">{step.label}</div>
                    <div className="text-xs font-mono text-[var(--theme-text-muted)]">
                      {step.detail}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Companion Ecosystem */}
        <section className="py-20 border-b border-[var(--theme-border)]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <h2 className="text-3xl font-bold tracking-tight">Companion Ecosystem</h2>
              <p className="mt-3 text-[var(--theme-text-muted)] max-w-2xl">
                Purpose-built sibling projects that handle minimal UEFI edge perimeters and
                optional multi-tenant billing without bloating the core Eluvix repositories.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {COMPANIONS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="inline-flex items-center gap-2.5">
                          <Icon className="w-5 h-5 text-[var(--theme-accent)]" />
                          <h3 className="text-xl font-bold">{item.name}</h3>
                        </div>
                        <span className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-[var(--theme-border)] text-[var(--theme-text-muted)]">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--theme-text-muted)] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[var(--theme-border)]">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--theme-accent)] hover:underline"
                      >
                        {item.cta} <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Quick Links Footer CTA */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold">Ready to inspect the architecture or docs?</h2>
              <p className="text-sm text-[var(--theme-text-muted)] mt-1">
                Browse the full technical documentation, live console demos, and release artifacts.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] px-4 py-2.5 text-sm font-semibold hover:border-[var(--theme-accent)]/50 transition"
              >
                <Terminal className="w-4 h-4 text-[var(--theme-accent)]" />
                Documentation
              </Link>
              <Link
                href="/releases"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--theme-accent)] px-4 py-2.5 text-sm font-semibold text-slate-950 hover:opacity-90 transition"
              >
                <Boxes className="w-4 h-4" />
                Releases ({RELEASE_TAG})
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--theme-border)] py-8 text-xs text-[var(--theme-text-muted)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[var(--theme-accent)]" />
            <span>Eluvix Sovereign Stack — Open-source AI, Routing &amp; Linux Infrastructure</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/eluvix" className="hover:text-[var(--theme-text)]">Eluvix</Link>
            <Link href="/router" className="hover:text-[var(--theme-text)]">Router</Link>
            <Link href="/os" className="hover:text-[var(--theme-text)]">EluvixOS</Link>
            <a href="https://axonwall.com" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--theme-text)]">Axonwall</a>
            <a href="https://billama.net" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--theme-text)]">Billama</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
