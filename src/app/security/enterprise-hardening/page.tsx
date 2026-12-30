import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, Database, HardDrive, Network, Shield } from 'lucide-react';
import { Navbar } from '../../../components/Navbar';
import { Logo } from '../../../components/Logo';

export const metadata: Metadata = {
  title: 'Enterprise Hardening & Immutable Ransomware Recovery | Eluvix Security',
  description:
    'Co-engineered firewall segmentation, Ring-0 BPF-LSM confinement, Post-Quantum WAN links, and Permafrost triple-lock WORM backups aligned to SOC 2, HIPAA, GLBA & PCI-DSS 4.0.',
};

const DELIVERABLES = [
  {
    icon: Database,
    title: 'Permafrost Triple-Lock WORM Recovery',
    desc: 'Deploy immutable off-host backup vaults — either on-prem Linux 6.12 LTS appliances or our managed permafrost.eluvix.com BaaS — so even compromised Domain Admin or hypervisor root accounts cannot wipe restore points.',
    bullets: [
      'S3 Object Lock COMPLIANCE mode with monotonic upward-only retention ratchets',
      'Append-only Embedded PBS (:8007) tokens with zero Prune/Delete privileges',
      'Daily recursive OpenZFS snapshots locked via kernel zfs hold -r',
    ],
  },
  {
    icon: Network,
    title: 'Zero-Trust Segmentation & PQ WAN',
    desc: 'Eliminate flat East-West networks where a single compromised workstation can pivot directly to hypervisor control planes, BMC/IPMI, and backup storage.',
    bullets: [
      'Multi-vendor hardening across Cisco, Juniper, Palo Alto, Fortinet, OPNsense & pfSense',
      'Strict management/ingest/workload VLAN isolation verified by live pivot testing',
      'Post-Quantum Rosenpass (Classic McEliece + ML-KEM-512 over WireGuard) site links',
    ],
  },
  {
    icon: HardDrive,
    title: 'Hypervisor & Ring-0 Kernel Confinement',
    desc: 'Protect VMware vSphere, Proxmox VE, Kubernetes (RKE2/K3s/OpenShift), and bare-metal Linux from container escapes, fileless memory payloads, and tampered userspace logs.',
    bullets: [
      'Non-disruptive Linux CO-RE eBPF and 5-hook BPF-LSM sequence enforcement',
      'UEFI Secure Boot, TPM2, and signed Unified Kernel Image boot integrity',
      'Predictable local compute with zero per-GB SIEM or cloud LLM token taxes',
    ],
  },
  {
    icon: Shield,
    title: 'Commercial Compliance Evidence',
    desc: 'Give auditors, board reviewers, and cyber-insurance underwriters verifiable cryptographic proof instead of brittle spreadsheets.',
    bullets: [
      'Direct control crosswalks for SOC 2 Type II, HIPAA, GLBA & PCI-DSS 4.0',
      'Downloadable SHA-256 canonical JSON & printable HTML WORM attestations',
      '30-day remediation retest sign-off included in every uplift engagement',
    ],
  },
];

export default function EnterpriseHardeningPage() {
  return (
    <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1 flex flex-col">
        <section className="pcb-ground border-b border-[var(--theme-gold-border)]">
          <div className="mx-auto max-w-[1280px] px-5 md:px-10 pt-14 pb-16">
            <Link
              href="/security"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--theme-text-secondary)] hover:text-[var(--theme-cyan)] mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Eluvix Security Consulting
            </Link>
            <div className="max-w-4xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--theme-gold)] mb-3">
                Practice 01 &middot; Enterprise Hardening &amp; Recovery
              </div>
              <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.06] tracking-tight">
                Make Ransomware &amp; Lateral Movement Fail at the Kernel and Storage Layers
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[var(--theme-text-secondary)] leading-relaxed max-w-3xl">
                Modern attackers do not just encrypt production VMs — they go straight for your
                backups, hypervisor control plane, and log forwarders first. We co-engineer
                segmented networks, Ring-0 confinement, and immutable WORM recovery inside your
                existing estate so an incident stays contained and recoverable.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="mailto:security@eluvix.com?subject=Enterprise%20Hardening%20%26%20Immutable%20Recovery%20Briefing"
                  className="inline-flex items-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-sm px-6 py-3 transition-colors"
                >
                  Request Hardening Briefing
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/permafrost"
                  className="inline-flex items-center gap-2 border border-[var(--theme-cyan)]/60 bg-[var(--theme-surface)] hover:bg-[var(--theme-card-hover)] text-[var(--theme-cyan)] font-mono text-xs uppercase tracking-[0.06em] px-5 py-3 transition-colors"
                >
                  Explore Permafrost Vault &amp; BaaS
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--theme-border)]">
            {DELIVERABLES.map((d) => {
              const Icon = d.icon;
              return (
                <div key={d.title} className="p-8 border-r border-b border-[var(--theme-border)] bg-[var(--theme-card)] space-y-4">
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-[var(--theme-gold)] shrink-0" />
                    <h2 className="font-display font-bold text-2xl">{d.title}</h2>
                  </div>
                  <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">{d.desc}</p>
                  <ul className="space-y-2.5 text-xs text-[var(--theme-text-muted)] leading-relaxed">
                    {d.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--theme-gold)] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      </main>
      <footer className="border-t border-[var(--theme-gold-border)] bg-[var(--theme-bg-footer)] py-8">
        <div className="mx-auto max-w-[1280px] px-5 md:px-10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[var(--theme-text-muted)]">
          <Logo size="sm" />
          <span>security@eluvix.com &middot; Austin, TX HQ</span>
        </div>
      </footer>
    </div>
  );
}
