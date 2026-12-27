import Link from 'next/link';
import { Navbar, FastextBar } from '../components/Navbar';
import { CeilingRevealStrip } from '../components/TeletextHomeClient';
import { RELEASE_TAG } from '@/lib/release';

const STACK_FLOW = [
  { code: '01', name: 'ELUVIX AI', detail: ':3590 · Secretary Mode', color: 'text-[#00d455]', border: 'border-[#00d455]' },
  { code: '02', name: 'ELUVIX ROUTER', detail: ':3588 · DLP & Switchyard', color: 'text-[#f7f715]', border: 'border-[#f7f715]' },
  { code: '03', name: 'COMPUTE POOL', detail: 'vLLM · Ollama · RamaLama', color: 'text-[#00e5ff]', border: 'border-[#00e5ff]' },
  { code: '04', name: 'ELUVIXOS', detail: `nftables · ZFS · K3s · KVM`, color: 'text-[#f3f2f2]', border: 'border-[#f3f2f2]' },
  { code: '05', name: 'AXONWALL UKI', detail: 'Go PID 1 Edge Perimeter', color: 'text-[#00d455]', border: 'border-[#3a3a3a]' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#000000] text-[#f3f2f2] flex flex-col font-mono tt-site">
      <Navbar />

      <main id="main-content" className="flex-1 flex flex-col">
        {/* Hero Mosaic Frame — matches approved Option 2 Broadcast Mosaic */}
        <section className="px-2 sm:px-3 pt-2 pb-2 flex flex-col gap-2">
          {/* Red Privacy Ceiling Alert Strip */}
          <CeilingRevealStrip />

          {/* 3-Column Broadcast Mosaic */}
          <div className="grid grid-cols-1 lg:grid-cols-3 border-x-4 border-b-0 border-[#000000]">
            {/* Column 1: 200 ELUVIX :3590 */}
            <article className="bg-[#090909] flex flex-col border-l-4 border-[#00d455]">
              <div className="h-3 tt-mosaic-green" aria-hidden="true" />
              <div className="px-4 sm:px-5 pt-4 pb-3 border-b-2 border-[#00d455]">
                <h1 className="sr-only">
                  Eluvix Sovereign Stack {RELEASE_TAG}: Personal AI, Router, and EluvixOS
                </h1>
                <h2 className="text-2xl sm:text-3xl font-black tracking-[0.02em] leading-none">
                  <span className="text-[#00d455]">200</span>{' '}
                  <span className="text-[#f7f715]">ELUVIX</span>{' '}
                  <span className="text-[#00e5ff]">:3590</span>
                </h2>
                <p className="mt-2 text-xs sm:text-sm font-bold text-[#f3f2f2] uppercase tracking-[0.04em]">
                  PERSONAL &amp; EXECUTIVE AI DAEMON
                </p>
              </div>
              <div className="h-2.5 tt-mosaic-green opacity-80" aria-hidden="true" />
              <ul className="px-4 sm:px-5 py-4 space-y-2.5 text-xs sm:text-sm text-[#f3f2f2] flex-1 leading-snug">
                <li>• RUNNING LOCAL DAEMON ON PORT <span className="text-[#00e5ff] font-bold">:3590</span></li>
                <li>• SECRETARY MODE 2.0, CALENDAR &amp; APPROVALS</li>
                <li>• SOVEREIGN SQLITE MEMORY (<span className="text-[#00e5ff]">eluvix-brain.db</span>)</li>
                <li>• ZERO OUTBOUND PROBES WHEN <span className="text-[#f7f715]">LOCAL-ONLY</span></li>
                <li>
                  • STATUS:{' '}
                  <span className="text-[#00e5ff] font-bold">ACTIVE [LOCAL ONLY]</span>
                </li>
              </ul>
              <div className="px-4 sm:px-5 pb-4 pt-2 flex items-center justify-between text-xs font-black">
                <Link
                  href="/eluvix"
                  className="text-[#00d455] hover:bg-[#00d455] hover:text-[#000000] px-2 py-1 uppercase"
                >
                  [200] OPEN ELUVIX &rarr;
                </Link>
                <a
                  href="https://github.com/Eluvixos/eluvix"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#c8c8c8] hover:text-[#f7f715] uppercase"
                >
                  GITHUB
                </a>
              </div>
              <div className="h-3 tt-mosaic-green" aria-hidden="true" />
            </article>

            {/* Column 2: 300 ROUTER :3588 */}
            <article className="bg-[#090909] flex flex-col border-l-4 border-[#f7f715]">
              <div className="h-3 tt-mosaic-yellow" aria-hidden="true" />
              <div className="px-4 sm:px-5 pt-4 pb-3 border-b-2 border-[#f7f715]">
                <h2 className="text-2xl sm:text-3xl font-black tracking-[0.02em] leading-none">
                  <span className="text-[#f7f715]">300 ROUTER</span>{' '}
                  <span className="text-[#00e5ff]">:3588</span>
                </h2>
                <p className="mt-2 text-xs sm:text-sm font-bold text-[#f3f2f2] uppercase tracking-[0.04em]">
                  L7 AI GATEWAY &amp; PRIVACYGUARD
                </p>
              </div>
              <div className="h-2.5 tt-mosaic-yellow opacity-80" aria-hidden="true" />
              <ul className="px-4 sm:px-5 py-4 space-y-2.5 text-xs sm:text-sm text-[#f3f2f2] flex-1 leading-snug">
                <li>• RUNNING L7 GATEWAY ON PORT <span className="text-[#00e5ff] font-bold">:3588</span></li>
                <li>• SWITCHYARD &amp; VISUAL NODE ROUTING EDITOR</li>
                <li>• PRIVACYGUARD DLP INSPECTION &amp; TOKENIZING</li>
                <li>• PREFIXRADIXTREE KV-CACHE &amp; ETTC BALANCING</li>
                <li>
                  • STATUS:{' '}
                  <span className="text-[#00e5ff] font-bold">SECURED [ZERO LEAKS]</span>
                </li>
              </ul>
              <div className="px-4 sm:px-5 pb-4 pt-2 flex items-center justify-between text-xs font-black">
                <Link
                  href="/router"
                  className="text-[#f7f715] hover:bg-[#f7f715] hover:text-[#000000] px-2 py-1 uppercase"
                >
                  [300] OPEN ROUTER &rarr;
                </Link>
                <a
                  href="https://github.com/Eluvixos/router"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#c8c8c8] hover:text-[#f7f715] uppercase"
                >
                  GITHUB
                </a>
              </div>
              <div className="h-3 tt-mosaic-white" aria-hidden="true" />
            </article>

            {/* Column 3: 400 ELUVIXOS v0.34.2 */}
            <article className="bg-[#090909] flex flex-col border-l-4 border-r-4 border-[#00e5ff]">
              <div className="h-3 tt-mosaic-cyan" aria-hidden="true" />
              <div className="px-4 sm:px-5 pt-4 pb-3 border-b-2 border-[#00e5ff]">
                <h2 className="text-2xl sm:text-3xl font-black tracking-[0.02em] leading-none">
                  <span className="text-[#00d455]">400</span>{' '}
                  <span className="text-[#f7f715]">ELUVIXOS</span>{' '}
                  <span className="text-[#f3f2f2]">{RELEASE_TAG}</span>
                </h2>
                <p className="mt-2 text-xs sm:text-sm font-bold text-[#f3f2f2] uppercase tracking-[0.04em]">
                  5-ROLE LINUX 6.12 LTS APPLIANCE
                </p>
              </div>
              <div className="h-2.5 tt-mosaic-cyan opacity-80" aria-hidden="true" />
              <ul className="px-4 sm:px-5 py-4 space-y-2.5 text-xs sm:text-sm text-[#f3f2f2] flex-1 leading-snug">
                <li>• 1. NFTABLES FIREWALL <span className="text-[#00d455] font-bold">[SHIELDED]</span></li>
                <li>• 2. OPENZFS NAS <span className="text-[#00d455] font-bold">[ENCRYPTED]</span></li>
                <li>• 3. K3S LIGHTWEIGHT KUBERNETES</li>
                <li>• 4. KVM/LXC HYPERVISOR</li>
                <li>• 5. VIGILANTE SOC MONITOR</li>
                <li>
                  • STATUS:{' '}
                  <span className="text-[#00e5ff] font-bold">IMMUTABLE [{RELEASE_TAG}]</span>
                </li>
              </ul>
              <div className="px-4 sm:px-5 pb-4 pt-2 flex items-center justify-between text-xs font-black">
                <Link
                  href="/os"
                  className="text-[#00e5ff] hover:bg-[#00e5ff] hover:text-[#000000] px-2 py-1 uppercase"
                >
                  [400] OPEN ELUVIXOS &rarr;
                </Link>
                <a
                  href="https://github.com/Eluvixos/eluvixos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#c8c8c8] hover:text-[#f7f715] uppercase"
                >
                  GITHUB
                </a>
              </div>
              <div className="h-3 tt-mosaic-white" aria-hidden="true" />
            </article>
          </div>

          {/* Primary Yellow CTA Band with Checker Mosaic Flanks */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-stretch gap-0 border-2 border-[#3a3a3a] bg-[#000000]">
            <div className="hidden md:block tt-checker-band min-h-[56px]" aria-hidden="true" />
            <div className="flex flex-wrap items-center justify-center gap-3 px-4 py-3 bg-[#000000] border-x-2 border-[#f3f2f2]">
              <Link
                href="/os"
                className="bg-[#f7f715] text-[#000000] px-5 sm:px-7 py-2.5 text-sm sm:text-xl font-black tracking-[0.04em] uppercase hover:bg-[#00e5ff]"
              >
                [400] EXPLORE ELUVIXOS {RELEASE_TAG}
              </Link>
              <Link
                href="/demo/"
                className="bg-[#000000] text-[#f3f2f2] border-2 border-[#f3f2f2] px-4 py-2.5 text-sm sm:text-lg font-black tracking-[0.05em] uppercase hover:bg-[#f3f2f2] hover:text-[#000000]"
              >
                [DEMO]
              </Link>
            </div>
            <div className="hidden md:block tt-checker-band min-h-[56px]" aria-hidden="true" />
          </div>

          {/* 400 CORE ROLES Strip */}
          <div className="bg-[#090909] border-2 border-[#3a3a3a] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg sm:text-xl font-black text-[#f7f715] tracking-[0.04em] uppercase">
              400 CORE ROLES
            </h2>
            <p className="text-xs sm:text-sm font-bold text-[#f3f2f2] tracking-[0.04em] uppercase">
              • NFTABLES FIREWALL • OPENZFS NAS • K3S • KVM/LXC • VIGILANTE SOC
            </p>
          </div>
        </section>

        {/* Below-the-fold Teletext Page 410: How the Stack Connects */}
        <section className="px-2 sm:px-3 py-8 border-t-2 border-[#3a3a3a]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
              <h2 className="text-xl sm:text-2xl font-black text-[#f7f715] uppercase tracking-[0.04em]">
                410 HOW THE STACK CONNECTS
              </h2>
              <span className="text-xs text-[#00e5ff] uppercase font-bold">
                EXPLICIT HTTP CONTRACTS · STRICT BOUNDARIES
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {STACK_FLOW.map((step) => (
                <div
                  key={step.code}
                  className={`bg-[#090909] border-2 ${step.border} p-4 flex flex-col gap-1.5`}
                >
                  <div className="flex items-center justify-between text-xs font-black">
                    <span className={step.color}>{step.code}</span>
                    <span className="text-[#c8c8c8]">LAYER</span>
                  </div>
                  <div className="text-base font-black text-[#f3f2f2] tracking-wide">
                    {step.name}
                  </div>
                  <div className="text-xs text-[#c8c8c8]">{step.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Below-the-fold Teletext Page 420: Companion Ecosystem (light cross-links) */}
        <section className="px-2 sm:px-3 py-8 border-t-2 border-[#3a3a3a]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
              <h2 className="text-xl sm:text-2xl font-black text-[#f7f715] uppercase tracking-[0.04em]">
                420 COMPANION ECOSYSTEM
              </h2>
              <span className="text-xs text-[#c8c8c8] uppercase">
                SEPARATE REPOSITORIES · CLEAN INTERFACES
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#090909] border-2 border-[#00d455] p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-lg font-black text-[#00d455] uppercase">
                      AXONWALL EDGE UKI
                    </h3>
                    <span className="bg-[#00d455] text-[#000000] px-2 py-0.5 text-[11px] font-black uppercase">
                      CGO_ENABLED=0
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#f3f2f2] leading-relaxed">
                    Dedicated single-file UEFI UKI edge firewall with pure-Go PID 1{' '}
                    <code className="text-[#00e5ff]">/init</code> and zero shell attack surface (
                    <code className="text-[#00e5ff]">CONFIG_MODULES=n</code>). Runs at the perimeter
                    in front of EluvixOS.
                  </p>
                </div>
                <a
                  href="https://axonwall.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-black text-[#00e5ff] hover:bg-[#00e5ff] hover:text-[#000000] px-2 py-1 self-start uppercase"
                >
                  VISIT AXONWALL.COM &rarr;
                </a>
              </div>

              <div className="bg-[#090909] border-2 border-[#00e5ff] p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-lg font-black text-[#00e5ff] uppercase">
                      BILLAMA 4.1 BILLING
                    </h3>
                    <span className="bg-[#00e5ff] text-[#000000] px-2 py-0.5 text-[11px] font-black uppercase">
                      OPTIONAL
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#f3f2f2] leading-relaxed">
                    Multi-tenant Prisma billing engine, metered app entitlements, config
                    marketplace, and sovereign GPU clearinghouse — sharing ETTC and PrefixRadixTree
                    classifiers with Eluvix Router.
                  </p>
                </div>
                <a
                  href="https://billama.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-black text-[#f7f715] hover:bg-[#f7f715] hover:text-[#000000] px-2 py-1 self-start uppercase"
                >
                  VISIT BILLAMA.NET &rarr;
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-[#3a3a3a] bg-[#000000] pt-4">
        <div className="max-w-7xl mx-auto px-4 pb-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#c8c8c8]">
          <div>
            <span className="text-[#f7f715] font-black">ELUVIX</span> — OPEN-SOURCE AI, ROUTING
            &amp; LINUX INFRASTRUCTURE ({RELEASE_TAG})
          </div>
          <div className="flex flex-wrap items-center gap-4 uppercase font-bold">
            <Link href="/eluvix" className="text-[#00d455] hover:underline">200 ELUVIX</Link>
            <Link href="/router" className="text-[#f7f715] hover:underline">300 ROUTER</Link>
            <Link href="/os" className="text-[#00e5ff] hover:underline">400 OS</Link>
            <Link href="/docs" className="text-[#f3f2f2] hover:underline">500 DOCS</Link>
            <Link href="/releases" className="text-[#f3f2f2] hover:underline">900 RELEASES</Link>
            <a href="https://axonwall.com" target="_blank" rel="noopener noreferrer" className="text-[#c8c8c8] hover:text-[#00d455]">
              AXONWALL
            </a>
          </div>
        </div>
        <FastextBar />
      </footer>
    </div>
  );
}
