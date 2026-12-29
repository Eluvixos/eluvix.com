import Link from 'next/link';
import { Navbar } from '../components/Navbar';
import { Logo } from '../components/Logo';
import { RELEASE_TAG } from '@/lib/release';

const STACK_FLOW = [
  { name: 'Eluvix AI', detail: ':3590 / :3591 · Encrypted Vaults & Voice', href: '/eluvix' },
  { name: 'Eluvix Router', detail: ':3588 · DLP & Switchyard L7', href: '/router' },
  { name: 'Compute Pool', detail: 'vLLM · Ollama · RamaLama · NVFP4', href: '/docs' },
  { name: 'EluvixOS', detail: 'nftables · OpenZFS · K3s · KVM', href: '/os' },
  { name: 'Axonwall UKI', detail: 'Pure-Go PID 1 Edge Perimeter', href: 'https://axonwall.com' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#07070d] text-[#f2edd9] flex flex-col">
      <Navbar />

      <main id="main-content" className="flex-1 flex flex-col">
        {/* FIRST VIEWPORT: Centered Altar + Bilateral Manuscript Marginalia */}
        <section className="pcb-ground relative w-full overflow-hidden border-b border-[#e2b857]/25">
          <div className="relative mx-auto max-w-[1440px] min-h-[calc(100vh-64px)] lg:min-h-[692px] flex flex-col justify-between">
            <div className="relative flex-1 grid grid-cols-1 lg:grid-cols-[200px_1fr_200px] xl:grid-cols-[224px_1fr_224px]">
              {/* Left Marginalia Column */}
              <aside className="hidden lg:flex flex-col justify-center px-7 border-r border-[#e2b857]/25 text-right select-none">
                <div className="space-y-6 font-mono text-[11px] tracking-[0.12em] uppercase tabular-nums">
                  <div className="pb-5 border-b border-[#e2b857]/20">
                    <div className="text-[#e2b857]">01 &middot; :3588</div>
                    <div className="text-[#b8b09c] mt-1">Router</div>
                  </div>
                  <div className="pb-5 border-b border-[#e2b857]/20">
                    <div className="text-[#28e5ff]">02 &middot; :3590</div>
                    <div className="text-[#b8b09c] mt-1">Brain</div>
                  </div>
                  <div className="pb-5 border-b border-[#e2b857]/20">
                    <div className="text-[#e2b857]">03 &middot; :3591</div>
                    <div className="text-[#b8b09c] mt-1">Voice</div>
                  </div>
                  <div>
                    <div className="text-[#e13b5a]">Privacy Guard</div>
                    <div className="text-[#b8b09c] mt-1">&middot; DLP</div>
                  </div>
                </div>
              </aside>

              {/* Center Altar */}
              <div className="relative flex flex-col items-center justify-center px-6 py-12 lg:py-10 min-h-[540px] lg:min-h-[570px] overflow-hidden">
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
                  <img
                    src="/plates/astrolabe-mandala.png"
                    alt="Concentric routing-astrolabe silicon wafer mandala"
                    className="astrolabe-spin w-[660px] md:w-[780px] lg:w-[864px] max-w-none h-auto opacity-85 mix-blend-lighten select-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 48%, rgba(7, 7, 13, 0.86) 0%, rgba(7, 7, 13, 0.62) 22%, rgba(7, 7, 13, 0.04) 48%, rgba(7, 7, 13, 0.35) 100%)',
                    }}
                  />
                </div>

                <div className="relative z-10 flex flex-col items-center text-center max-w-2xl">
                  <h1 className="font-display font-bold uppercase text-[#f2edd9] text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.05] tracking-[0.06em] text-balance">
                    Sovereign AI.
                    <br />
                    Etched in Silicon.
                  </h1>

                  <p className="mt-4 max-w-[440px] text-[15px] sm:text-[16px] leading-[1.55] text-[#c8c0ac]">
                    Local-first routing, encrypted multi-tenant AI vaults, and Ring-0 firewalling for cluster operators.
                  </p>

                  <div className="my-5 flex items-center justify-center">
                    <img
                      src="/plates/wax-seal.png"
                      alt="Axonwall double battle-axes on shield crimson wax seal"
                      className="w-[88px] h-[88px] sm:w-[96px] sm:h-[96px] object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.75)] select-none"
                    />
                  </div>

                  <div className="flex flex-col items-center gap-3">
                    <Link
                      href="/demo/"
                      className="inline-flex items-center justify-center bg-[#e2b857] hover:bg-[#f0cc74] text-[#07070d] font-semibold text-[14px] tracking-[0.02em] px-7 py-2.5 transition-colors"
                    >
                      Launch Simulator
                    </Link>
                    <Link
                      href="/docs"
                      className="text-[13px] text-[#d4c49a] hover:text-[#28e5ff] underline underline-offset-4 transition-colors"
                    >
                      Read Documentation
                    </Link>
                  </div>

                  <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 lg:hidden w-full border-t border-[#e2b857]/25 pt-5 font-mono text-[11px] tabular-nums text-[#c9c0a9]">
                    <div>
                      <span className="text-[#e2b857] block">:3588</span> Router
                    </div>
                    <div>
                      <span className="text-[#28e5ff] block">:3590</span> Brain
                    </div>
                    <div>
                      <span className="text-[#e2b857] block">18</span> Presets
                    </div>
                    <div>
                      <span className="text-[#28e5ff] block">85%+</span> Local
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Marginalia Column */}
              <aside className="hidden lg:flex flex-col justify-center px-7 border-l border-[#e2b857]/25 text-left select-none">
                <div className="space-y-6 font-mono text-[11px] tracking-[0.12em] uppercase tabular-nums">
                  <div className="pb-5 border-b border-[#e2b857]/20">
                    <div className="text-[#f2edd9]">18</div>
                    <div className="text-[#b8b09c] mt-1">Topology Presets</div>
                  </div>
                  <div className="pb-5 border-b border-[#e2b857]/20">
                    <div className="text-[#28e5ff]">85%+</div>
                    <div className="text-[#b8b09c] mt-1">Local Offload</div>
                  </div>
                  <div className="pb-5 border-b border-[#e2b857]/20">
                    <div className="text-[#e2b857]">$0/TOK</div>
                    <div className="text-[#b8b09c] mt-1">Local Tiers</div>
                  </div>
                  <div>
                    <div className="text-[#b8b09c]">Release</div>
                    <div className="text-[#f2edd9] mt-1">{RELEASE_TAG}</div>
                  </div>
                </div>
              </aside>
            </div>

            {/* Bottom Three-Column Codex Band */}
            <div className="relative z-10 border-t border-[#e2b857]/35 bg-[#070810]/95">
              <div className="flex items-center justify-center gap-4 px-6 py-2.5 border-b border-[#e2b857]/20">
                <span className="h-px flex-1 max-w-[340px] bg-[#e2b857]/30" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#e2b857]">
                  The Sovereign Stack
                </span>
                <span className="h-px flex-1 max-w-[340px] bg-[#e2b857]/30" />
              </div>

              <div className="mx-auto max-w-[1200px] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e2b857]/25">
                <Link
                  href="/router"
                  className="group block px-7 py-5 hover:bg-[#0d1120]/70 transition-colors text-center"
                >
                  <div className="font-display font-bold text-[15px] uppercase tracking-[0.12em] text-[#f2edd9] group-hover:text-[#28e5ff] transition-colors">
                    Eluvix Router
                  </div>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[#9e9684]">
                    Port :3588 L7 Switchyard &amp; DLP shifting 85%+ of token burn to $0 local GPUs.
                  </p>
                </Link>

                <Link
                  href="/eluvix"
                  className="group block px-7 py-5 hover:bg-[#0d1120]/70 transition-colors text-center"
                >
                  <div className="font-display font-bold text-[15px] uppercase tracking-[0.12em] text-[#f2edd9] group-hover:text-[#28e5ff] transition-colors">
                    Eluvix Brain
                  </div>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[#9e9684]">
                    Ports :3590 / :3591 encrypted multi-tenant AI vaults with Passkey approvals.
                  </p>
                </Link>

                <Link
                  href="/os"
                  className="group block px-7 py-5 hover:bg-[#0d1120]/70 transition-colors text-center"
                >
                  <div className="font-display font-bold text-[15px] uppercase tracking-[0.12em] text-[#f2edd9] group-hover:text-[#28e5ff] transition-colors">
                    EluvixOS / Axonwall
                  </div>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[#9e9684]">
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
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[#f2edd9] tracking-tight">
                How the Stack Connects
              </h2>
              <p className="text-base text-[#9e9684] mt-2 max-w-2xl">
                Explicit HTTP contracts and strict privacy ceilings enforce local-only execution from WatchTalk voice down to bare-metal silicon.
              </p>
            </div>
            <Link
              href="/architecture"
              className="text-sm font-mono text-[#e2b857] hover:text-[#28e5ff] underline underline-offset-4 shrink-0"
            >
              View Architecture
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#2a2419]">
            {STACK_FLOW.map((step) => {
              const isExternal = step.href.startsWith('http');
              const cls =
                'group p-6 border-r border-b border-[#2a2419] bg-[#0b0d17] hover:bg-[#0f1426] transition-colors flex flex-col gap-2';
              const inner = (
                <>
                  <div className="font-display font-bold text-lg text-[#f2edd9] group-hover:text-[#28e5ff] transition-colors">
                    {step.name}
                  </div>
                  <div className="text-xs font-mono text-[#9e9684] leading-relaxed">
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

        {/* SECTION 2B: Security Consulting, Pen-Testing & Brownfield Hardening */}
        <section
          id="consulting"
          className="border-t border-[#e2b857]/25 bg-[#060811]"
        >
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e2b857] mb-3">
                  Eluvix Security Consulting &middot; Vigilante + AIeBPF
                </div>
                <h2 className="font-display font-bold text-3xl md:text-4xl text-[#f2edd9] tracking-tight">
                  Pen-Testing, Threat Hunts &amp; Brownfield Hardening
                </h2>
                <p className="text-base text-[#9e9684] mt-3 max-w-3xl leading-relaxed">
                  Already running Proxmox VE, TrueNAS, OPNsense, or pfSense? Our security consultants
                  evaluate live threats inside your own boundary using open-source{' '}
                  <span className="text-[#f2edd9]">Vigilante</span> and our custom{' '}
                  <span className="text-[#28e5ff]">AIeBPF</span> kernel and flow sequence LLM — with
                  zero rip-and-replace and zero cloud log egress.
                </p>
              </div>
              <Link
                href="/security"
                className="text-sm font-mono text-[#e2b857] hover:text-[#28e5ff] underline underline-offset-4 shrink-0"
              >
                Explore Security Consulting &rarr;
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 mb-8 border border-[#2a2419] bg-[#0b0d17] font-mono text-[11px]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="uppercase tracking-[0.12em] text-[#9e9684] mr-1">
                  Supported Stacks:
                </span>
                {['Proxmox VE', 'TrueNAS', 'OPNsense', 'pfSense', 'Linux / K3s'].map((stack) => (
                  <span
                    key={stack}
                    className="px-2.5 py-0.5 border border-[#2a2419] bg-[#07070d] text-[#f2edd9]"
                  >
                    {stack}
                  </span>
                ))}
              </div>
              <span className="text-[#28e5ff] uppercase tracking-[0.08em]">
                x-eluvix-model-ceiling: local-only &middot; Zero Cloud Log Egress
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#2a2419]">
              <div className="p-7 border-r border-b border-[#2a2419] bg-[#080a14] flex flex-col gap-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#e13b5a]">
                  01 &middot; Offensive Validation
                </div>
                <h3 className="font-display font-bold text-xl text-[#f2edd9]">
                  Adversarial Pen-Testing
                </h3>
                <p className="text-sm text-[#9e9684] leading-relaxed">
                  External perimeter testing, internal VLAN and bridge segmentation audits, hypervisor
                  and storage lateral-movement paths, and Active Directory / OpenLDAP BloodHound
                  attack-path validation.
                </p>
              </div>

              <div className="p-7 border-r border-b border-[#2a2419] bg-[#080a14] flex flex-col gap-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#28e5ff]">
                  02 &middot; Ring-0 + Wire AI
                </div>
                <h3 className="font-display font-bold text-xl text-[#f2edd9]">
                  AIeBPF &amp; Vigilante Threat Hunts
                </h3>
                <p className="text-sm text-[#9e9684] leading-relaxed">
                  Custom Ring-0 eBPF and NetFlow/IPFIX/Suricata sequence modeling paired with our
                  100%-open-source, 78-tool Vigilante SOC to catch stealthy living-off-the-land chains
                  zero-shot inside your own rack.
                </p>
              </div>

              <div className="p-7 border-r border-b border-[#2a2419] bg-[#080a14] flex flex-col gap-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#e2b857]">
                  03 &middot; Remediation &amp; Resilience
                </div>
                <h3 className="font-display font-bold text-xl text-[#f2edd9]">
                  Network &amp; Storage Hardening
                </h3>
                <p className="text-sm text-[#9e9684] leading-relaxed">
                  Hands-on OPNsense and pfSense rule and VPN lockdown, Proxmox VE host confinement,
                  append-only WORM backup vaults, TrueNAS ZFS holds, and Linux CO-RE{' '}
                  <code className="font-mono text-[#e2b857]">BPF-LSM</code> policies.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/security"
                className="inline-flex items-center justify-center bg-[#e2b857] hover:bg-[#f0cc74] text-[#07070d] font-semibold text-[13px] tracking-[0.02em] px-6 py-2.5 transition-colors"
              >
                View Consulting &amp; AIeBPF Architecture
              </Link>
              <a
                href="mailto:security@eluvix.com?subject=Eluvix%20Security%20Consulting%20%26%20Threat%20Assessment"
                className="text-sm font-mono text-[#d4c49a] hover:text-[#28e5ff] underline underline-offset-4 transition-colors"
              >
                Request a Threat Assessment
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 3: Companion Ecosystem */}
        <section className="pcb-ground border-t border-[#e2b857]/25">
          <div className="mx-auto max-w-[1280px] px-5 md:px-10 py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="font-display font-bold text-3xl md:text-4xl text-[#f2edd9] tracking-tight">
                  Companion Ecosystem
                </h2>
                <p className="text-base text-[#9e9684] mt-2">
                  Independent repositories connected by clean, signed interfaces.
                </p>
              </div>
              <Link
                href="/releases"
                className="text-sm font-mono text-[#e2b857] hover:text-[#28e5ff] underline underline-offset-4 shrink-0"
              >
                Release Notes ({RELEASE_TAG})
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#2a2419]">
              <div className="p-8 border-r border-b border-[#2a2419] bg-[#080a14] flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-display font-bold text-2xl text-[#f2edd9]">
                    Axonwall Edge UKI
                  </h3>
                  <p className="mt-3 text-sm text-[#9e9684] leading-relaxed">
                    Single-file UEFI UKI edge firewall with a pure-Go PID 1{' '}
                    <code className="font-mono text-[#28e5ff]">/init</code> and zero shell attack surface (
                    <code className="font-mono text-[#e2b857]">CONFIG_MODULES=n</code>). Protects the perimeter in front of EluvixOS.
                  </p>
                </div>
                <a
                  href="https://axonwall.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono uppercase tracking-[0.08em] text-[#e2b857] hover:text-[#28e5ff] underline underline-offset-4 self-start"
                >
                  Visit axonwall.com
                </a>
              </div>

              <div className="p-8 border-r border-b border-[#2a2419] bg-[#080a14] flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-display font-bold text-2xl text-[#f2edd9]">
                    Billama 4.1 Billing
                  </h3>
                  <p className="mt-3 text-sm text-[#9e9684] leading-relaxed">
                    Optional multi-tenant Prisma billing engine, metered app entitlements, config marketplace, and sovereign GPU clearinghouse sharing ETTC and PrefixRadixTree classifiers with Eluvix Router.
                  </p>
                </div>
                <a
                  href="https://billama.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono uppercase tracking-[0.08em] text-[#e2b857] hover:text-[#28e5ff] underline underline-offset-4 self-start"
                >
                  Visit billama.net
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#e2b857]/25 bg-[#06070d] pt-14 pb-10">
        <div className="mx-auto max-w-[1280px] px-5 md:px-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[#2a2419]">
            <div className="space-y-3">
              <Logo size="md" />
              <p className="text-xs font-mono text-[#9e9684]">
                Open-source AI, routing &amp; Linux infrastructure ({RELEASE_TAG})
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-[#b8b09c]">
              <Link href="/eluvix" className="hover:text-[#28e5ff] transition-colors">
                Eluvix AI
              </Link>
              <Link href="/router" className="hover:text-[#28e5ff] transition-colors">
                Router
              </Link>
              <a
                href="https://router.eluvix.com"
                className="text-[#e2b857] hover:text-[#28e5ff] transition-colors"
              >
                router.eluvix.com
              </a>
              <Link href="/os" className="hover:text-[#28e5ff] transition-colors">
                EluvixOS
              </Link>
              <Link href="/security" className="hover:text-[#28e5ff] transition-colors">
                Consulting
              </Link>
              <Link href="/docs" className="hover:text-[#28e5ff] transition-colors">
                Docs
              </Link>
              <Link href="/releases" className="hover:text-[#28e5ff] transition-colors">
                Releases
              </Link>
              <a
                href="https://github.com/Eluvixos/router"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#e2b857] transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://axonwall.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#e2b857] transition-colors"
              >
                Axonwall
              </a>
            </div>
          </div>
          <div className="pt-6 text-xs font-mono text-[#8e8674] flex flex-col sm:flex-row items-center justify-between gap-3">
            <span>&copy; {new Date().getFullYear()} Eluvix Project. Sovereign local-first infrastructure.</span>
            <span>eluvix.com</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
