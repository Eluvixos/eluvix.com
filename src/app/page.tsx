import Link from 'next/link';
import { Navbar } from '../components/Navbar';
import { Logo } from '../components/Logo';
import { RELEASE_TAG } from '@/lib/release';

const STACK_FLOW = [
  { name: 'Eluvix AI', detail: ':3590 / :3591 · Encrypted Vaults & Voice', href: '/eluvix' },
  { name: 'Eluvix Router', detail: ':3588 · DLP & Switchyard L7', href: '/router' },
  { name: 'Permafrost BaaS', detail: 'WORM S3 · PBS · OpenZFS Backups', href: '/permafrost' },
  { name: 'EluvixOS', detail: 'nftables · OpenZFS · K3s · KVM', href: '/os' },
  { name: 'Axonwall UKI', detail: 'Pure-Go PID 1 Edge Perimeter', href: 'https://axonwall.com' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] flex flex-col">
      <Navbar />

      <main id="main-content" className="flex-1 flex flex-col">
        {/* FIRST VIEWPORT: Centered Altar + Bilateral Manuscript Marginalia */}
        <section className="pcb-ground relative w-full overflow-hidden border-b border-[var(--theme-gold-border)]">
          <div className="relative mx-auto max-w-[1440px] min-h-[calc(100vh-64px)] lg:min-h-[692px] flex flex-col justify-between">
            <div className="relative flex-1 grid grid-cols-1 lg:grid-cols-[200px_1fr_200px] xl:grid-cols-[224px_1fr_224px]">
              {/* Left Marginalia Column */}
              <aside className="hidden lg:flex flex-col justify-center px-7 border-r border-[var(--theme-gold-border)] text-right select-none">
                <div className="space-y-6 font-mono text-[11px] tracking-[0.12em] uppercase tabular-nums">
                  <div className="pb-5 border-b border-[var(--theme-gold-border)]">
                    <div className="text-[var(--theme-gold)]">01 &middot; :3588</div>
                    <div className="text-[var(--theme-text-secondary)] mt-1">Router</div>
                  </div>
                  <div className="pb-5 border-b border-[var(--theme-gold-border)]">
                    <div className="text-[var(--theme-cyan)]">02 &middot; :3590</div>
                    <div className="text-[var(--theme-text-secondary)] mt-1">Brain</div>
                  </div>
                  <div className="pb-5 border-b border-[var(--theme-gold-border)]">
                    <div className="text-[var(--theme-gold)]">03 &middot; :3591</div>
                    <div className="text-[var(--theme-text-secondary)] mt-1">Voice</div>
                  </div>
                  <div>
                    <div className="text-[var(--theme-crimson)]">Privacy Guard</div>
                    <div className="text-[var(--theme-text-secondary)] mt-1">&middot; DLP</div>
                  </div>
                </div>
              </aside>

              {/* Center Altar */}
              <div className="relative flex flex-col items-center justify-center px-6 py-12 lg:py-10 min-h-[540px] lg:min-h-[570px] overflow-hidden">
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
                  <img
                    src="/plates/astrolabe-mandala.png"
                    alt="Concentric routing-astrolabe silicon wafer mandala"
                    className="astrolabe-spin astrolabe-plate w-[660px] md:w-[780px] lg:w-[864px] max-w-none h-auto select-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 astrolabe-vignette"
                  />
                </div>

                <div className="relative z-10 flex flex-col items-center text-center max-w-2xl">
                  <h1 className="font-display font-bold uppercase text-[var(--theme-text)] text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.05] tracking-[0.06em] text-balance">
                    Sovereign AI.
                    <br />
                    Etched in Silicon.
                  </h1>

                  <p className="mt-4 max-w-[480px] text-[15px] sm:text-[16px] leading-[1.55] text-[var(--theme-text-secondary)]">
                    Local-first routing, encrypted multi-tenant AI vaults, and Ring-0 firewalling for cluster operators.
                  </p>
                  <p className="mt-2.5 max-w-[500px] text-[13px] leading-[1.5] text-[var(--theme-text-muted)]">
                    Stop leaking sensitive data to cloud AI and per-GB SIEMs, survive ransomware with kernel-enforced immutable backups, and harden your estate with senior security engineers.
                  </p>

                  <div className="my-5 flex items-center justify-center">
                    <img
                      src="/plates/wax-seal.png"
                      alt="Axonwall double battle-axes on shield crimson wax seal"
                      className="w-[88px] h-[88px] sm:w-[96px] sm:h-[96px] object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.75)] select-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <Link
                      href="/security"
                      className="inline-flex items-center justify-center bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-[14px] tracking-[0.02em] px-7 py-2.5 transition-colors"
                    >
                      Request Security &amp; Architecture Briefing
                    </Link>
                    <Link
                      href="/demo/"
                      className="inline-flex items-center justify-center border border-[var(--theme-cyan)]/60 bg-[var(--theme-surface)] hover:bg-[var(--theme-card-hover)] text-[var(--theme-cyan)] font-mono text-[12px] uppercase tracking-[0.06em] px-5 py-2.5 transition-colors"
                    >
                      Launch Simulator
                    </Link>
                  </div>
                  <Link
                    href="/permafrost"
                    className="mt-3 text-[12px] font-mono text-[var(--theme-text-secondary)] hover:text-[var(--theme-cyan)] underline underline-offset-4 transition-colors"
                  >
                    Explore Permafrost Immutable Backups &amp; BaaS &rarr;
                  </Link>

                  <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 lg:hidden w-full border-t border-[var(--theme-gold-border)] pt-5 font-mono text-[11px] tabular-nums text-[var(--theme-text-secondary)]">
                    <div>
                      <span className="text-[var(--theme-gold)] block">:3588</span> Router
                    </div>
                    <div>
                      <span className="text-[var(--theme-cyan)] block">:3590</span> Brain
                    </div>
                    <div>
                      <span className="text-[var(--theme-gold)] block">18</span> Presets
                    </div>
                    <div>
                      <span className="text-[var(--theme-cyan)] block">85%+</span> Local
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Marginalia Column */}
              <aside className="hidden lg:flex flex-col justify-center px-7 border-l border-[var(--theme-gold-border)] text-left select-none">
                <div className="space-y-6 font-mono text-[11px] tracking-[0.12em] uppercase tabular-nums">
                  <div className="pb-5 border-b border-[var(--theme-gold-border)]">
                    <div className="text-[var(--theme-text)]">18</div>
                    <div className="text-[var(--theme-text-secondary)] mt-1">Topology Presets</div>
                  </div>
                  <div className="pb-5 border-b border-[var(--theme-gold-border)]">
                    <div className="text-[var(--theme-cyan)]">85%+</div>
                    <div className="text-[var(--theme-text-secondary)] mt-1">Local Offload</div>
                  </div>
                  <div className="pb-5 border-b border-[var(--theme-gold-border)]">
                    <div className="text-[var(--theme-gold)]">$0/TOK</div>
                    <div className="text-[var(--theme-text-secondary)] mt-1">Local Tiers</div>
                  </div>
                  <div>
                    <div className="text-[var(--theme-text-secondary)]">Release</div>
                    <div className="text-[var(--theme-text)] mt-1">{RELEASE_TAG}</div>
                  </div>
                </div>
              </aside>
            </div>

            {/* Bottom Three-Column Codex Band */}
            <div className="relative z-10 border-t border-[var(--theme-gold-border)] bg-[var(--theme-surface)]/95">
              <div className="flex items-center justify-center gap-4 px-6 py-2.5 border-b border-[var(--theme-gold-border)]">
                <span className="h-px flex-1 max-w-[340px] bg-[var(--theme-gold-border)]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--theme-gold)]">
                  The Sovereign Stack
                </span>
                <span className="h-px flex-1 max-w-[340px] bg-[var(--theme-gold-border)]" />
              </div>

              <div className="mx-auto max-w-[1200px] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--theme-gold-border)]">
                <Link
                  href="/router"
                  className="group block px-7 py-5 hover:bg-[var(--theme-card-hover)] transition-colors text-center"
                >
                  <div className="font-display font-bold text-[15px] uppercase tracking-[0.12em] text-[var(--theme-text)] group-hover:text-[var(--theme-cyan)] transition-colors">
                    Eluvix Router
                  </div>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--theme-text-muted)]">
                    Port :3588 L7 Switchyard &amp; DLP shifting 85%+ of token burn to $0 local GPUs.
                  </p>
                </Link>

                <Link
                  href="/eluvix"
                  className="group block px-7 py-5 hover:bg-[var(--theme-card-hover)] transition-colors text-center"
                >
                  <div className="font-display font-bold text-[15px] uppercase tracking-[0.12em] text-[var(--theme-text)] group-hover:text-[var(--theme-cyan)] transition-colors">
                    Eluvix Brain
                  </div>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--theme-text-muted)]">
                    Ports :3590 / :3591 encrypted multi-tenant AI vaults with Passkey approvals.
                  </p>
                </Link>

                <Link
                  href="/os"
                  className="group block px-7 py-5 hover:bg-[var(--theme-card-hover)] transition-colors text-center"
                >
                  <div className="font-display font-bold text-[15px] uppercase tracking-[0.12em] text-[var(--theme-text)] group-hover:text-[var(--theme-cyan)] transition-colors">
                    EluvixOS / Axonwall
                  </div>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--theme-text-muted)]">
                    5-Role Linux 6.12 LTS appliance, nftables, OpenZFS, K3s, KVM, and Ring-0 SOC.
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: How the Stack Connects */}
        <section className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--theme-text)] tracking-tight">
                How the Stack Connects
              </h2>
              <p className="text-base text-[var(--theme-text-muted)] mt-2 max-w-2xl">
                Explicit HTTP contracts and strict privacy ceilings enforce local-only execution from WatchTalk voice down to bare-metal silicon.
              </p>
            </div>
            <Link
              href="/architecture"
              className="text-sm font-mono text-[var(--theme-gold)] hover:text-[var(--theme-cyan)] underline underline-offset-4 shrink-0"
            >
              View Architecture
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[var(--theme-border)]">
            {STACK_FLOW.map((step) => {
              const isExternal = step.href.startsWith('http');
              const cls =
                'group p-6 border-r border-b border-[var(--theme-border)] bg-[var(--theme-surface)] hover:bg-[var(--theme-card-hover)] transition-colors flex flex-col gap-2';
              const inner = (
                <>
                  <div className="font-display font-bold text-lg text-[var(--theme-text)] group-hover:text-[var(--theme-cyan)] transition-colors">
                    {step.name}
                  </div>
                  <div className="text-xs font-mono text-[var(--theme-text-muted)] leading-relaxed">
                    {step.detail}
                  </div>
                </>
              );
              return isExternal ? (
                <a key={step.name} href={step.href} target="_blank" rel="noopener noreferrer" className={cls}>
                  {inner}
                </a>
              ) : (
                <Link key={step.name} href={step.href} className={cls}>
                  {inner}
                </Link>
              );
            })}
          </div>
        </section>

        {/* SECTION 2B: Security Consulting, Pen-Testing & Sovereign Network Hardening */}
        <section
          id="consulting"
          className="border-t border-[var(--theme-gold-border)] bg-[var(--theme-bg-alt)]"
        >
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-gold)] mb-3">
                  Eluvix Security Consulting &middot; Austin, TX HQ &middot; Enterprise &amp; Public Sector
                </div>
                <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--theme-text)] tracking-tight">
                  Penetration Testing, Threat Hunts &amp; Sovereign Network Hardening
                </h2>
                <p className="text-base text-[var(--theme-text-muted)] mt-3 max-w-3xl leading-relaxed">
                  Headquartered in Austin, Texas, our US-based security engineers conduct adversarial
                  penetration testing, zero-exfiltration behavioral threat hunts, and
                  defense-in-depth hardening across enterprise, state/public-sector, air-gapped, and
                  open-source environments. Powered by open-source{' '}
                  <span className="text-[var(--theme-text)]">Vigilante</span> and our{' '}
                  <span className="text-[var(--theme-cyan)]">AIeBPF</span> kernel and flow sequence model, we
                  assess public-facing citizen web portals and APIs, multi-vendor routing cores,
                  VMware/Kubernetes enclaves, Active Directory forests, and open-source stacks
                  (Proxmox VE, TrueNAS, OPNsense, pfSense) strictly inside your security boundary.
                </p>
              </div>
              <Link
                href="/security"
                className="text-sm font-mono text-[var(--theme-gold)] hover:text-[var(--theme-cyan)] underline underline-offset-4 shrink-0"
              >
                Explore Security Consulting &rarr;
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 mb-8 border border-[var(--theme-border)] bg-[var(--theme-surface)] font-mono text-[11px]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="uppercase tracking-[0.12em] text-[var(--theme-text-muted)] mr-1">
                  Representative Environments:
                </span>
                {[
                  'Citizen Web Portals & APIs (OWASP)',
                  '1 TAC Ch. 202 / NIST 800-53',
                  'Enterprise Routing & NGFWs',
                  'Air-Gapped & Remote Enclaves',
                  'VMware / Kubernetes / Linux',
                  'Active Directory / SSO',
                  'SAN / S3 / OpenZFS (Proxmox · TrueNAS · OPNsense)',
                ].map((env) => (
                  <span
                    key={env}
                    className="px-2.5 py-0.5 border border-[var(--theme-border)] bg-[var(--theme-bg)] text-[var(--theme-text)]"
                  >
                    {env}
                  </span>
                ))}
              </div>
              <span className="text-[var(--theme-cyan)] uppercase tracking-[0.08em]">
                x-eluvix-model-ceiling: local-only &middot; Zero External Telemetry
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[var(--theme-border)]">
              <div className="p-7 border-r border-b border-[var(--theme-border)] bg-[var(--theme-card)] flex flex-col gap-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--theme-crimson)]">
                  01 &middot; Offensive Validation
                </div>
                <h3 className="font-display font-bold text-xl text-[var(--theme-text)]">
                  Adversarial Penetration Testing
                </h3>
                <p className="text-sm text-[var(--theme-text-muted)] leading-relaxed">
                  Public-facing web applications, citizen portals, and REST/OIDC APIs (OWASP ASVS),
                  external perimeters, East-West segmentation, hypervisors, storage fabrics, and
                  Active Directory / SSO privilege graphs (
                  <code className="font-mono text-[var(--theme-gold)]">BloodHound</code>).
                </p>
              </div>

              <div className="p-7 border-r border-b border-[var(--theme-border)] bg-[var(--theme-card)] flex flex-col gap-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--theme-cyan)]">
                  02 &middot; Ring-0 + Wire AI
                </div>
                <h3 className="font-display font-bold text-xl text-[var(--theme-text)]">
                  Zero-Exfiltration Threat Hunts
                </h3>
                <p className="text-sm text-[var(--theme-text-muted)] leading-relaxed">
                  Portable or in-enclave <code className="font-mono text-[var(--theme-cyan)]">AIeBPF</code> +{' '}
                  <code className="font-mono text-[var(--theme-text)]">Vigilante</code> sequence analysis
                  across standard NetFlow/IPFIX, SPAN/PCAP, syslog, and Linux CO-RE eBPF telemetry to
                  surface covert C2, living-off-the-land tradecraft, and persistence with zero cloud
                  egress.
                </p>
              </div>

              <div className="p-7 border-r border-b border-[var(--theme-border)] bg-[var(--theme-card)] flex flex-col gap-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--theme-gold)]">
                  03 &middot; Defense-in-Depth
                </div>
                <h3 className="font-display font-bold text-xl text-[var(--theme-text)]">
                  Network, Identity &amp; Kernel Hardening
                </h3>
                <p className="text-sm text-[var(--theme-text-muted)] leading-relaxed">
                  Multi-vendor firewall and routing lockdown, Post-Quantum Rosenpass (Classic
                  McEliece + ML-KEM) encrypted links, Linux CO-RE{' '}
                  <code className="font-mono text-[var(--theme-gold)]">BPF-LSM</code> confinement, and{' '}
                  <Link href="/permafrost" className="text-[var(--theme-cyan)] hover:underline">
                    Eluvix Permafrost
                  </Link>{' '}
                  immutable WORM backup isolation across enterprise and open-source estates alike.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/security"
                className="inline-flex items-center justify-center bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-[13px] tracking-[0.02em] px-6 py-2.5 transition-colors"
              >
                Explore Security Consulting &amp; Architecture
              </Link>
              <a
                href="mailto:security@eluvix.com?subject=Confidential%20Security%20Assessment%20%26%20Hardening%20Inquiry"
                className="text-sm font-mono text-[var(--theme-text-secondary)] hover:text-[var(--theme-cyan)] underline underline-offset-4 transition-colors"
              >
                Request a Confidential Scoping Briefing
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 3: Companion Ecosystem */}
        <section className="pcb-ground border-t border-[var(--theme-gold-border)]">
          <div className="mx-auto max-w-[1280px] px-5 md:px-10 py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--theme-text)] tracking-tight">
                  Companion Ecosystem
                </h2>
                <p className="text-base text-[var(--theme-text-muted)] mt-2">
                  Independent appliances and repositories connected by clean, signed interfaces.
                </p>
              </div>
              <Link
                href="/releases"
                className="text-sm font-mono text-[var(--theme-gold)] hover:text-[var(--theme-cyan)] underline underline-offset-4 shrink-0"
              >
                Release Notes ({RELEASE_TAG})
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[var(--theme-border)]">
              <div className="p-8 border-r border-b border-[var(--theme-border)] bg-[var(--theme-card)] flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-display font-bold text-2xl text-[var(--theme-text)]">
                    Eluvix Permafrost
                  </h3>
                  <p className="mt-3 text-sm text-[var(--theme-text-muted)] leading-relaxed">
                    Single-purpose immutable backup vault (<code className="font-mono text-[var(--theme-cyan)]">:8333</code>{' '}
                    S3 Object Lock COMPLIANCE, <code className="font-mono text-[var(--theme-gold)]">:8007</code>{' '}
                    append-only PBS, OpenZFS kernel holds, and a zero-privilege pure-Go{' '}
                    <code className="font-mono text-[var(--theme-cyan)]">:8443</code> Glass Console) built to drop into existing OPNsense, Proxmox, and TrueNAS racks.
                  </p>
                </div>
                <Link
                  href="/permafrost"
                  className="text-xs font-mono uppercase tracking-[0.08em] text-[var(--theme-cyan)] hover:text-[var(--theme-gold)] underline underline-offset-4 self-start"
                >
                  Explore Eluvix Permafrost
                </Link>
              </div>

              <div className="p-8 border-r border-b border-[var(--theme-border)] bg-[var(--theme-card)] flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-display font-bold text-2xl text-[var(--theme-text)]">
                    Axonwall Edge UKI
                  </h3>
                  <p className="mt-3 text-sm text-[var(--theme-text-muted)] leading-relaxed">
                    Single-file UEFI UKI edge firewall with a pure-Go PID 1{' '}
                    <code className="font-mono text-[var(--theme-cyan)]">/init</code> and zero shell attack surface (
                    <code className="font-mono text-[var(--theme-gold)]">CONFIG_MODULES=n</code>). Protects the perimeter in front of EluvixOS.
                  </p>
                </div>
                <a
                  href="https://axonwall.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono uppercase tracking-[0.08em] text-[var(--theme-gold)] hover:text-[var(--theme-cyan)] underline underline-offset-4 self-start"
                >
                  Visit axonwall.com
                </a>
              </div>

              <div className="p-8 border-r border-b border-[var(--theme-border)] bg-[var(--theme-card)] flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-display font-bold text-2xl text-[var(--theme-text)]">
                    Billama 4.1 Billing
                  </h3>
                  <p className="mt-3 text-sm text-[var(--theme-text-muted)] leading-relaxed">
                    Optional multi-tenant Prisma billing engine, metered app entitlements, config marketplace, and sovereign GPU clearinghouse sharing ETTC and PrefixRadixTree classifiers with Eluvix Router.
                  </p>
                </div>
                <a
                  href="https://billama.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono uppercase tracking-[0.08em] text-[var(--theme-gold)] hover:text-[var(--theme-cyan)] underline underline-offset-4 self-start"
                >
                  Visit billama.net
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--theme-gold-border)] bg-[var(--theme-bg-footer)] pt-14 pb-10">
        <div className="mx-auto max-w-[1280px] px-5 md:px-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[var(--theme-border)]">
            <div className="space-y-3">
              <Logo size="md" />
              <p className="text-xs font-mono text-[var(--theme-text-muted)]">
                Open-source AI, routing &amp; Linux infrastructure ({RELEASE_TAG})
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-[var(--theme-text-secondary)]">
              <Link href="/eluvix" className="hover:text-[var(--theme-cyan)] transition-colors">
                Eluvix AI
              </Link>
              <Link href="/router" className="hover:text-[var(--theme-cyan)] transition-colors">
                Router
              </Link>
              <a
                href="https://router.eluvix.com"
                className="text-[var(--theme-gold)] hover:text-[var(--theme-cyan)] transition-colors"
              >
                router.eluvix.com
              </a>
              <Link href="/os" className="hover:text-[var(--theme-cyan)] transition-colors">
                EluvixOS
              </Link>
              <Link href="/permafrost" className="hover:text-[var(--theme-cyan)] transition-colors">
                Permafrost
              </Link>
              <Link href="/security" className="hover:text-[var(--theme-cyan)] transition-colors">
                Consulting
              </Link>
              <Link href="/docs" className="hover:text-[var(--theme-cyan)] transition-colors">
                Docs
              </Link>
              <Link href="/releases" className="hover:text-[var(--theme-cyan)] transition-colors">
                Releases
              </Link>
              <a
                href="https://github.com/Eluvixos/router"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--theme-gold)] transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://axonwall.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--theme-gold)] transition-colors"
              >
                Axonwall
              </a>
            </div>
          </div>
          <div className="pt-6 text-xs font-mono text-[var(--theme-text-muted)] flex flex-col sm:flex-row items-center justify-between gap-3">
            <span>&copy; {new Date().getFullYear()} Eluvix Project &middot; Austin, Texas HQ.</span>
            <span className="flex items-center gap-4">
              <a
                href="/.well-known/security.txt"
                className="hover:text-[var(--theme-cyan)] underline underline-offset-4 transition-colors"
              >
                security.txt
              </a>
              <span>eluvix.com</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
