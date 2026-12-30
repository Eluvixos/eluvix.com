import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Boxes,
  Database,
  ExternalLink,
  HardDrive,
  Lock,
  Server,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { RELEASE_TAG } from '@/lib/release';

const CORE_ROLES = [
  {
    badge: 'core-firewall',
    title: 'NGFW & SD-WAN Fabric',
    icon: Lock,
    href: '/docs/architecture',
    desc: 'Multi-core Linux 6.12 LTS nftables, 60s commit-confirm rollback, FRR BGP/OSPF, XDP SYN-flood defense, Suricata 7+, and Post-Quantum Rosenpass VPN.',
  },
  {
    badge: 'core-nas',
    title: 'OpenZFS NAS & S3 Vault',
    icon: Database,
    href: '/docs/zfs-nas-storage',
    desc: 'Special NVMe VDEVs, native AES-256-GCM encryption, ZFSBootMenu, Btrfs + Snapper root, SMB3 Time Machine/VSS, iSCSI, and S3 object storage.',
  },
  {
    badge: 'core-k3s',
    title: 'K3s & Cilium eBPF',
    icon: Boxes,
    href: '/docs/k3s-kubernetes',
    desc: 'Kubernetes with Cilium eBPF CNI or WireGuard Flannel, etcd S3 snapshots, OpenEBS, and Browser K9s built directly into the console.',
  },
  {
    badge: 'core-virt',
    title: 'KVM & LXC Hypervisor',
    icon: HardDrive,
    href: '/docs/kvm-lxc-hypervisor',
    desc: 'OVMF Secure Boot + TPM2, VFIO GPU/PCIe passthrough, VirtioFS ZFS shares, Cloud-Init, live migration, and hosted Axonwall Edge UKIs.',
  },
  {
    badge: 'core-vigilante',
    title: 'Vigilante Autonomous SOC',
    icon: ShieldAlert,
    href: '/docs/vigilante-cyber-ops',
    desc: 'CO-RE BPF-LSM Ring-0 exploit defense, SOAR active containment, honeynet deception mesh, PCAP forensics, and opt-in Blackbox Threat-LLM Harvester.',
  },
  {
    badge: 'eluvixos-vault',
    title: 'Eluvix Permafrost Vault',
    icon: ShieldCheck,
    href: '/permafrost',
    desc: 'Dedicated single-purpose immutable backup appliance (:8333 S3 Object Lock COMPLIANCE, :8007 append-only PBS, OpenZFS kernel holds, and :8443 Glass Console).',
  },
];

export default function OsPage() {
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

          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-mono text-indigo-400">
            <Server className="w-3.5 h-3.5" />
            <span>Eluvixos/eluvixos · {RELEASE_TAG}</span>
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          EluvixOS Appliance
        </h1>
        <p className="mt-4 text-lg text-[var(--theme-text-muted)] leading-relaxed max-w-3xl">
          The converged Linux 6.12 LTS security, storage, Kubernetes, and virtualization appliance
          built to host Eluvix Router and Eluvix Personal AI. Need a dedicated ransomware-immutable
          backup target? Explore{' '}
          <Link href="/permafrost" className="text-[var(--theme-cyan)] hover:underline">
            Eluvix Permafrost
          </Link>
          . Need a minimal, zero-shell edge firewall? Deploy{' '}
          <a
            href="https://axonwall.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--theme-accent)] hover:underline"
          >
            Axonwall UEFI UKIs
          </a>
          .
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/releases"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:opacity-90 transition"
          >
            Releases ({RELEASE_TAG}) <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/permafrost"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] px-5 py-2.5 text-sm font-semibold hover:border-indigo-500/50 transition"
          >
            Permafrost Immutable Vault
          </Link>
          <Link
            href="/docs"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] px-5 py-2.5 text-sm font-semibold hover:border-indigo-500/50 transition"
          >
            Browse OS Docs
          </Link>
          <a
            href="https://github.com/Eluvixos/eluvixos"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] px-5 py-2.5 text-sm font-semibold hover:border-indigo-500/50 transition"
          >
            GitHub <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {CORE_ROLES.map((role) => {
            const Icon = role.icon;
            return (
              <Link
                key={role.badge}
                href={role.href}
                className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 hover:border-indigo-500/50 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Icon className="w-5 h-5 text-indigo-400" />
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-full border border-[var(--theme-border)] text-[var(--theme-text-muted)]">
                      {role.badge}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold mb-2">{role.title}</h2>
                  <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">{role.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs text-indigo-400 font-medium">
                  {role.href === '/permafrost' ? 'Explore Permafrost' : 'Read guide'}{' '}
                  <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
