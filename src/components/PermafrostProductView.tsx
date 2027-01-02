'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Copy,
  Check,
  Database,
  ExternalLink,
  FileCheck2,
  HardDrive,
  Lock,
  Network,
  Server,
  Shield,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { Navbar } from './Navbar';
import { Logo } from './Logo';
import { RELEASE_TAG } from '@/lib/release';
import { PermafrostTcoCalculator } from './PermafrostTcoCalculator';
import {
  CommercialActionModal,
  type CommercialMode,
  type CommercialSku,
} from './CommercialActionModal';

const PROOF_STRIP = [
  {
    value: 'TRIPLE-LOCK WORM',
    label: 'S3 Object Lock COMPLIANCE (no s3:DeleteObject on writer) + append-only PBS :8007 + daily kernel zfs hold',
    accent: 'text-[var(--theme-cyan)]',
  },
  {
    value: 'ZERO-PRIVILEGE :8443',
    label: 'Pure-Go stdlib Glass Console running as User=axonwall-vault with empty CapabilityBoundingSet',
    accent: 'text-[var(--theme-gold)]',
  },
  {
    value: 'MONOTONIC RATCHET',
    label: 'Retention windows (1–3650d) only ratchet upward; HTTP 409 refuses decreases or wipe attempts',
    accent: 'text-[var(--theme-crimson)]',
  },
  {
    value: 'DROP-IN FOOTHOLD',
    label: 'Turnkey Day-0 client bootstrap for Proxmox VE, TrueNAS, Veeam v12+, Kopia/Restic & OPNsense VLANs',
    accent: 'text-[var(--theme-text)]',
  },
];

type ClientTabId = 'pve' | 'truenas' | 'pbs42' | 'kopia' | 'fleet';

const CLIENT_INTEGRATIONS: Record<
  ClientTabId,
  {
    label: string;
    portBadge: string;
    headline: string;
    summary: string;
    command: string;
    guarantees: string[];
  }
> = {
  pve: {
    label: 'Proxmox VE (:8007 PBS)',
    portBadge: 'TCP :8007 · Append-Only PBS',
    headline: 'Replace standalone Proxmox Backup Server hosts with enforced append-only ACLs',
    summary:
      'Compromised hypervisor root credentials cannot prune or destroy historical VM/LXC backups. Permafrost mints pve-writer@pbs!ingest with strictly Datastore.Backup and fails closed on verification if Datastore.Prune, Datastore.Modify, or Sys.* ever appear.',
    command: `# Copy directly from Permafrost Glass Console (:8443) before sealing Day-0:
pvesm add pbs permafrost-vault \\
  --server permafrost.dc.internal \\
  --datastore vault \\
  --username 'pve-writer@pbs!ingest' \\
  --password '<DAY0_SEALED_PBS_TOKEN_SECRET>' \\
  --fingerprint '06:61:08:CD:CB:37:68:66:69:A6:55:7A:BF:B6:20:B5:D0:86:FF:AD:92:EC:0D:BD:DF:24:B4:E3:12:45:4B:F3'`,
    guarantees: [
      'Dedicated vaultdata/pbs OpenZFS dataset (lz4, xattr=sa, recordsize=1M)',
      'Vault-local daily prune (--keep-daily <VAULT_RETENTION_DAYS>), GC, and chunk verification',
      'TCP :8007 gated behind dynamic nftables @pbs_ports + @ingest_v4/@ingest_v6 VLAN sets',
    ],
  },
  truenas: {
    label: 'TrueNAS SCALE / Core',
    portBadge: 'TCP :8333 · S3 Object Lock',
    headline: 'Drop-in immutable Cloud Sync & ZFS replication vault for existing TrueNAS estates',
    summary:
      'Keep your primary TrueNAS production arrays untouched and point Cloud Sync or Kopia/Restic replication at Permafrost :8333. Writer credentials permit PutObject only—DeleteObjectVersion is refused with HTTP 403 by both IAM and COMPLIANCE Object Lock.',
    command: `# TrueNAS System -> Cloud Credentials -> S3 (Permafrost WORM Target)
Endpoint URL : https://permafrost.dc.internal:8333
Bucket       : backups  (ObjectLockEnabled=Enabled, Mode=COMPLIANCE, Days=90)
Access Key   : <VAULT_WRITER_ACCESS_KEY>   # PutObject-only; zero delete/overwrite rights
Verify SSL   : Enabled (pin /etc/eluvixos/certs/ca.crt or leaf SHA-256)`,
    guarantees: [
      '4 live SigV4 immutability probes verified on first boot & every status refresh',
      'Even local vault-admin S3 credentials receive HTTP 403 on locked object versions',
      'Independent daily recursive OpenZFS snapshot + zfs hold -r eluvixos_worm',
    ],
  },
  pbs42: {
    label: 'PBS 4.2+ S3 Gateway',
    portBadge: 'TCP :8333 · Dual-Bucket Isolation',
    headline: 'Isolated unversioned S3 chunk store for external stateless PBS 4.2+ gateways',
    summary:
      'External Proxmox Backup Server 4.2+ S3 datastores require immediate chunk deletion during Garbage Collection, which breaks on Object-Locked buckets. Permafrost provisions a separate pbs-chunks bucket with dedicated IAM keys and proves HTTP 403 cross-bucket isolation against your WORM backups bucket.',
    command: `# On Permafrost appliance:
axonwall-vault-provision --ensure --pbs-bucket pbs-chunks

# Verified automatically via probes P1-P4:
# P1 PUT (200) -> P2 GET (200) -> P3 DELETE (204 GC-ready)
# P4 Cross-bucket access to WORM 'backups' bucket -> REFUSED (HTTP 403)`,
    guarantees: [
      'Collision guard exits 2 if VAULT_PBS_S3_BUCKET matches WORM VAULT_BUCKET',
      'Aborts automatically if target PBS bucket ever reports ObjectLockEnabled',
      'Dedicated 0600 /etc/eluvixos/vault-pbs-s3.env scoped strictly to arn:aws:s3:::pbs-chunks/*',
    ],
  },
  kopia: {
    label: 'Veeam v12+ / Kopia / Restic',
    portBadge: 'TCP :8333 · S3 API v4',
    headline: 'Standards-compliant S3 Object Lock target for Linux, Windows & Kubernetes backups',
    summary:
      'Works out of the box with Veeam Backup & Replication v12+ Direct-to-Object immutability, Kopia, Restic, Velero, and Barman/pgBackRest PostgreSQL WAL archiving.',
    command: `AWS_ACCESS_KEY_ID='<VAULT_WRITER_ACCESS_KEY>' \\
AWS_SECRET_ACCESS_KEY='<DAY0_SEALED_WRITER_SECRET>' \\
kopia repository create s3 \\
  --bucket=backups \\
  --endpoint=permafrost.dc.internal:8333 \\
  --tls-cert-fingerprint='066108CDCB37686669A6557ABFB620B5D086FFAD92EC0DBDDF24B4E312454BF3'`,
    guarantees: [
      'Zero cloud egress fees or per-TB vendor licensing tax',
      'Air-gapped operation with local appliance CA and deterministic SHA-256 leaf fingerprint',
      '3-pass zero-overwrite + unlink of Day-0 bootstrap file once onboarding completes',
    ],
  },
  fleet: {
    label: 'EluvixOS Fleet Central',
    portBadge: 'TCP :8443 · Pinned-TLS Attestation',
    headline: 'Read-only compliance monitoring from Fleet Central with zero blast-radius inheritance',
    summary:
      'Permafrost deliberately rejects centralized remote management shells or destructive RPCs. Fleet Central connects strictly with a read-only PBKDF2-verified attest token after validating the 64-hex leaf SHA-256 certificate pin on secureConnect before sending Authorization headers.',
    command: `# Register read-only Spec 007 Permafrost target in Fleet Central (/fleet or /compute/backups):
Endpoint        : https://permafrost.dc.internal:8443
TLS SHA-256 Pin : 06:61:08:CD:CB:37:68:66:69:A6:55:7A:BF:B6:20:B5:D0:86:FF:AD:92:EC:0D:BD:DF:24:B4:E3:12:45:4B:F3
Bearer Token    : elx_attest_<PBKDF2_210K_VERIFIED_READONLY_TOKEN>`,
    guarantees: [
      'Pinned TLS leaf fingerprint checked via constant-time comparison before Bearer header transmit',
      'DNS-pinned SSRF guard blocks loopback, link-local metadata, multicast, and non-HTTPS targets',
      'Canonical SHA-256 compliance attestation JSON & printable HTML audit certificate',
    ],
  },
};

const ARCHITECTURE_PLANES = [
  {
    step: 'PLANE 01 · :8333 S3 WORM',
    title: 'Dual-Bucket S3 Object Lock & SigV4 Proof Probes',
    icon: Database,
    desc: 'Provisions primary backups bucket in S3 Object Lock COMPLIANCE mode alongside optional unversioned PBS 4.2+ chunk storage. Every boot runs live SigV4 HTTP probes verifying writer append-only enforcement, admin delete refusal (HTTP 403), and cross-bucket isolation.',
  },
  {
    step: 'PLANE 02 · :8007 EMBEDDED PBS',
    title: 'Append-Only Proxmox Backup Server Engine',
    icon: Server,
    desc: 'Opt-in native Debian 13 PBS datastore backed by OpenZFS (recordsize=1M, lz4) with automatic TLS leaf synchronization. Client tokens hold Datastore.Backup only—pruning and garbage collection execute strictly inside the vault on its local schedule.',
  },
  {
    step: 'PLANE 03 · KERNEL & NFTABLES',
    title: 'OpenZFS Kernel Holds & Split VLAN Sets',
    icon: Shield,
    desc: 'Daily recursive snapshots locked via kernel zfs hold -r eluvixos_worm cannot be destroyed until retention expires. axonwall-vault-firewall separates @mgmt_v4/@mgmt_v6 (:22, :8443) from @ingest_v4/@ingest_v6 (:8333, :8007) and flushes unused IP families to block dual-stack VLAN bypass.',
  },
  {
    step: 'PLANE 04 · :8443 GLASS CONSOLE',
    title: 'Zero-Privilege Go UI, Day-0 Seal & Monotonic Ratchet',
    icon: Lock,
    desc: 'Pure-Go stdlib HTTPS console running as unprivileged User=axonwall-vault with ProtectSystem=strict and zero access to S3/PBS secret files. Supports one-way Day-0 credential sealing, downloadable SHA-256 audit attestations, and upward-only retention ratcheting (1–3650 days).',
  },
];

const FOOTHOLD_MATRIX = [
  {
    capability: 'Hypervisor / Domain Admin Compromise Survival',
    permafrost: 'Survives (writer tokens lack delete/prune; S3 COMPLIANCE + zfs hold)',
    standalonePbs: 'Vulnerable if root or Datastore.Admin/Prune token reused',
    genericNas: 'Vulnerable if NAS API / S3 admin key or IPMI shares AD/VLAN',
  },
  {
    capability: 'Web Control-Plane Privilege Footprint',
    permafrost: 'Pure-Go stdlib (:8443), User=axonwall-vault, CapabilityBoundingSet= empty',
    standalonePbs: 'Full management daemon with datastore prune/delete surfaces',
    genericNas: 'Full storage OS web middleware with share/pool mutation APIs',
  },
  {
    capability: 'Retention Window Mutation Rule',
    permafrost: 'Strictly monotonic ratchet upward (1–3650d); HTTP 409 on decrease',
    standalonePbs: 'Editable prune schedule via admin UI/API',
    genericNas: 'Editable snapshot & lifecycle policies unless hardware-locked',
  },
  {
    capability: 'Management vs. Backup Ingest VLAN Separation',
    permafrost: 'Built-in nftables @mgmt vs @ingest sets + dual-stack IPv6 flush guard',
    standalonePbs: 'Single :8007 port carries both backup ingest and web admin UI',
    genericNas: 'Manual firewall rules required per interface',
  },
  {
    capability: 'Cryptographic Compliance Attestation',
    permafrost: 'Signed zero-secret JSON + printable HTML report with canonical SHA-256',
    standalonePbs: 'Task logs only',
    genericNas: 'Manual screenshot / config export',
  },
];

const FOUNDING_ANNUAL_PREPAY_SKU: CommercialSku = {
  sku: 'permafrost-founding-annual-prepay',
  name: 'Permafrost Founding Cohort — Annual ACH Prepay',
  priceLabel: '$96',
  unitPriceCents: 9600,
  billingLabel: '/ TB / year ($8/TB/mo locked · 5 TB min)',
  description:
    'Lock $8/TB/mo for 12 months with annual US Bank ACH prepay and guarantee a Wave-1 enterprise drive slot in Tier-3 colocation.',
  includedNote: 'Guaranteed Wave-1 Drive Slot · 0.8% ACH capped at $5',
  depositAllowed: false,
  quantityLabel: 'Committed Capacity (TB, 5 TB min)',
  defaultQuantity: 10,
  minQuantity: 5,
  maxQuantity: 500,
  category: 'baas',
};

const RANSOMWARE_READINESS_SKU: CommercialSku = {
  sku: 'permafrost-ransomware-readiness',
  name: 'Cyber-Insurance Ransomware Readiness Bundle',
  priceLabel: '$3,600',
  unitPriceCents: 360000,
  billingLabel: '/ site / year',
  description:
    'Full Permafrost Assurance ($2,400/yr) plus underwriter-ready cyber-insurance evidence pack: 4-probe SigV4 Object-Lock receipts, PBS append-only ACL proof, OpenZFS hold manifest, and quarterly clean-room VM boot certificate.',
  includedNote: 'Includes Assurance + Underwriter Evidence Packet',
  depositAllowed: false,
  quantityLabel: 'Number of Sites',
  defaultQuantity: 1,
  minQuantity: 1,
  maxQuantity: 50,
  category: 'assurance',
};

const CLOUD_BAAS_TIERS: Array<{
  badge: string;
  title: string;
  price: string;
  unit: string;
  summary: string;
  bullets: string[];
  liveNow?: boolean;
  ctaLabel: string;
  sku: CommercialSku;
}> = [
  {
    badge: 'FOUNDING COHORT · PRELAUNCH RESERVE',
    title: 'Starter',
    price: '$9',
    unit: '/ month · 250 GiB',
    summary:
      'Entry immutable off-site WORM target for homelabs, branch firewalls, and small Proxmox VE or Kopia nodes.',
    bullets: [
      '250 GiB active WORM storage ($0 egress, $0 API tax)',
      'Native PBS :8007 + S3 Object Lock :8333',
      'Founding Cohort: $0 today while new drives arrive',
    ],
    ctaLabel: 'Reserve Founding Spot ($0)',
    sku: {
      sku: 'ELVX-BAAS-STARTER',
      name: 'Permafrost Cloud BaaS — Starter (250 GiB)',
      priceLabel: '$9',
      unitPriceCents: 900,
      billingLabel: '/ month (250 GiB)',
      prelaunchReserve: true,
      lockedRateLabel: '$8/TB/mo locked rate on expansion',
      category: 'baas',
    },
  },
  {
    badge: 'FOUNDING COHORT · PRELAUNCH RESERVE',
    title: 'Standard',
    price: '$9',
    unit: '/ TB / mo (5 TB min) · $8/TB annual',
    summary:
      'Air-gapped Tier-3 colocation OpenZFS + SeaweedFS pods for enterprise Proxmox, TrueNAS, and Veeam v12+ replication.',
    bullets: [
      'Lock $8/TB/mo Founding Cohort rate ($0 due today)',
      '36%–62% below Veeam Data Cloud Vault ($14–$24/TB/mo)',
      'Post-quantum WireGuard/TLS + zfs hold -r eluvixos_worm',
    ],
    ctaLabel: 'Reserve at $8/TB/mo ($0 today)',
    sku: {
      sku: 'ELVX-BAAS-STD',
      name: 'Permafrost Cloud BaaS — Standard',
      priceLabel: '$8',
      unitPriceCents: 800,
      billingLabel: '/ TB / month (Founding Cohort · 5 TB min)',
      prelaunchReserve: true,
      lockedRateLabel: '$8/TB/mo locked rate',
      quantityLabel: 'Estimated Capacity (TB, 5 TB min)',
      defaultQuantity: 10,
      minQuantity: 5,
      maxQuantity: 500,
      category: 'baas',
    },
  },
  {
    badge: 'FOUNDING COHORT · MSP WHOLESALE',
    title: 'MSP Wholesale',
    price: '$6',
    unit: '/ TB / mo (20 TB min)',
    summary:
      'Multi-tenant wholesale WORM capacity for MSPs and regional hosting providers managing client backup fleets.',
    bullets: [
      '20 TB minimum commitment · $0 egress & $0 API fees',
      'Per-tenant isolated S3 & append-only PBS datastores',
      'Priority cohort allocation while new enterprise drives arrive',
    ],
    ctaLabel: 'Reserve MSP Allocation ($0)',
    sku: {
      sku: 'ELVX-BAAS-MSP',
      name: 'Permafrost Cloud BaaS — MSP Wholesale',
      priceLabel: '$6',
      unitPriceCents: 600,
      billingLabel: '/ TB / month (20 TB min)',
      prelaunchReserve: true,
      lockedRateLabel: '$8/TB/mo locked (drops to $6/TB at 20 TB+)',
      quantityLabel: 'Committed Capacity (TB, 20 TB min)',
      defaultQuantity: 25,
      minQuantity: 20,
      maxQuantity: 1000,
      category: 'baas',
    },
  },
  {
    badge: 'LIVE NOW · CYBER-INSURANCE & DR DRILLS',
    title: 'Assurance',
    price: '$2,400',
    unit: '/ site / year',
    summary:
      'Managed disaster-recovery compliance subscription for on-prem or hybrid Permafrost deployments requiring verifiable restore evidence.',
    bullets: [
      'Daily 4-probe SigV4 & PBS cryptographic immutability receipts',
      ':8443 monotonic retention-ratchet tamper monitoring',
      'Quarterly clean-room VM boot cert (NIST 800-53 CP-9 / SOC 2)',
    ],
    liveNow: true,
    ctaLabel: 'Order Assurance Now',
    sku: {
      sku: 'ELVX-BAAS-ASSURANCE',
      name: 'Permafrost Assurance',
      priceLabel: '$2,400',
      unitPriceCents: 240000,
      billingLabel: '/ site / year',
      depositAllowed: false,
      quantityLabel: 'Number of Sites',
      defaultQuantity: 1,
      minQuantity: 1,
      maxQuantity: 50,
      category: 'assurance',
    },
  },
  {
    badge: 'LIVE NOW · UNDERWRITER BUNDLE',
    title: 'Ransomware Readiness',
    price: '$3,600',
    unit: '/ site / year',
    summary:
      'Everything in Assurance plus a signed cyber-insurance attestation bundle mapping WORM controls to underwriter renewal questionnaires.',
    bullets: [
      'Includes full Permafrost Assurance ($2,400/yr value)',
      'Printable SigV4 HTTP 403 + PBS ACL + zfs hold manifest',
      'Executive renewal packet for SOC 2, 1 TAC 202 & insurance',
    ],
    liveNow: true,
    ctaLabel: 'Order Readiness Bundle',
    sku: RANSOMWARE_READINESS_SKU,
  },
];

const HARDWARE_LINEUP: Array<{
  sku: CommercialSku;
  tag: string;
  title: string;
  price: string;
  specs: string;
  highlight?: boolean;
}> = [
  {
    tag: 'BUILT-TO-ORDER · COMPACT EDGE',
    title: 'Edge Mini',
    price: '$1,499',
    specs: 'Silent desktop / short-depth WORM vault for branch offices, clinics & OPNsense edge racks. Ready for :8007 PBS & :8333 S3.',
    sku: {
      sku: 'ELVX-HW-EDGE-MINI',
      name: 'Permafrost Edge Mini Appliance',
      priceLabel: '$1,499',
      unitPriceCents: 149900,
      billingLabel: 'one-time · built to order',
      depositAllowed: true,
      depositCents: 50000,
      category: 'hardware',
    },
  },
  {
    tag: 'BUILT-TO-ORDER · 1U RACK',
    title: '1U-32TB',
    price: '$4,999',
    specs: 'Populated 1U rackmount OpenZFS WORM appliance with 32 TB enterprise storage, dual NICs & Day-0 sealed Glass Console.',
    sku: {
      sku: 'ELVX-HW-1U-32TB',
      name: 'Permafrost 1U-32TB Populated Appliance',
      priceLabel: '$4,999',
      unitPriceCents: 499900,
      billingLabel: 'one-time · populated 32 TB',
      depositAllowed: true,
      depositCents: 50000,
      category: 'hardware',
    },
  },
  {
    tag: 'POPULAR · INCLUDES YEAR-1 ASSURANCE',
    title: '2U-96TB',
    price: '$8,999',
    specs: 'Populated 2U 25GbE data-center WORM vault with 96 TB enterprise drives. Includes Year-1 Permafrost Assurance ($2,400 value).',
    highlight: true,
    sku: {
      sku: 'ELVX-HW-2U-96TB',
      name: 'Permafrost 2U-96TB Populated Appliance',
      priceLabel: '$8,999',
      unitPriceCents: 899900,
      billingLabel: 'one-time · populated 96 TB',
      includedNote: 'Includes Year-1 Assurance ($2,400 value)',
      depositAllowed: true,
      depositCents: 50000,
      category: 'hardware',
    },
  },
  {
    tag: 'FLAGSHIP · INCLUDES YEAR-1 ASSURANCE',
    title: '2U-192TB',
    price: '$14,999',
    specs: 'High-density 2U 25GbE vault populated with 192 TB enterprise drives for multi-rack estates. Includes Year-1 Permafrost Assurance.',
    sku: {
      sku: 'ELVX-HW-2U-192TB',
      name: 'Permafrost 2U-192TB Populated Appliance',
      priceLabel: '$14,999',
      unitPriceCents: 1499900,
      billingLabel: 'one-time · populated 192 TB',
      includedNote: 'Includes Year-1 Assurance ($2,400 value)',
      depositAllowed: true,
      depositCents: 50000,
      category: 'hardware',
    },
  },
];

const TCO_BENCHMARK_50TB = [
  {
    stack: 'Eluvix Permafrost Hybrid (2U-96TB incl. Y1 Assurance + 50 TB Cohort Cloud)',
    hw3Yr: '$8,999',
    sw3Yr: '$4,800 (Y2–Y3)',
    cloud3Yr: '$14,400 ($8/TB)',
    total3Yr: '$28,199',
    note: 'Populated 96 TB local WORM + native :8007 + :8333 + quarterly boot certs',
    highlight: true,
  },
  {
    stack: 'Veeam Data Cloud Vault Foundation + 60-VM Pack + Entry Ootbi',
    hw3Yr: '$15,000+',
    sw3Yr: '$27,900 ($1,550 x 6/yr)',
    cloud3Yr: '$25,200 ($14/TB/mo)',
    total3Yr: '$68,100+',
    note: 'Veeam-only S3 target; no native Proxmox :8007 chunk ingestion',
    highlight: false,
  },
  {
    stack: 'Rubrik Security Cloud Foundation ($130/TB/mo) + Rubrik Cloud Vault ($20/TB)',
    hw3Yr: 'Bundled / Extra',
    sw3Yr: '$234,000',
    cloud3Yr: '$36,000',
    total3Yr: '$270,000+',
    note: '3-year enterprise commitment floor; Fortune 500 VMware pricing',
    highlight: false,
  },
];

export function PermafrostProductView({
  canonicalRoute = '/permafrost',
}: {
  canonicalRoute?: '/permafrost' | '/vault';
}) {
  const [activeTab, setActiveTab] = useState<ClientTabId>('pve');
  const [copied, setCopied] = useState(false);
  const [modalSku, setModalSku] = useState<CommercialSku | null>(null);
  const [modalMode, setModalMode] = useState<CommercialMode>('checkout');
  const currentTab = CLIENT_INTEGRATIONS[activeTab];

  function openCommercial(sku: CommercialSku, mode?: CommercialMode) {
    setModalSku(sku);
    setModalMode(mode || (sku.prelaunchReserve ? 'reserve' : 'checkout'));
  }

  function handleCopy() {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(currentTab.command).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      });
    }
  }

  return (
    <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* HERO */}
        <section className="pcb-ground border-b border-[var(--theme-gold-border)]">
          <div className="mx-auto max-w-[1280px] px-5 md:px-10 py-16 md:py-24">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-2 border border-[var(--theme-cyan)] bg-[var(--theme-surface)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--theme-cyan)]">
                <ShieldCheck className="w-3.5 h-3.5" />
                Eluvix Permafrost &middot; Spec 007 Immutable Vault
              </span>
              <span className="inline-flex items-center gap-2 border border-[var(--theme-gold-border)] bg-[var(--theme-card)] px-3 py-1 font-mono text-[11px] text-[var(--theme-gold)]">
                eluvixos-vault.deb &middot; {RELEASE_TAG}
              </span>
              {canonicalRoute === '/vault' && (
                <Link
                  href="/permafrost"
                  className="font-mono text-[11px] text-[var(--theme-text-muted)] hover:text-[var(--theme-cyan)] underline underline-offset-4"
                >
                  Canonical route: eluvix.com/permafrost
                </Link>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-6">
                <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.06]">
                  Eluvix Permafrost
                  <span className="block text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--theme-cyan)] mt-3">
                    The Zero-Privilege Immutable Backup Vault for Data Centers.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-[var(--theme-text-secondary)] leading-relaxed max-w-2xl">
                  Deploy a dedicated, air-gap-ready Linux 6.12 LTS WORM vault alongside your
                  existing <strong className="text-[var(--theme-text)]">OPNsense</strong>,{' '}
                  <strong className="text-[var(--theme-text)]">Proxmox VE</strong>,{' '}
                  <strong className="text-[var(--theme-text)]">TrueNAS</strong>, and{' '}
                  <strong className="text-[var(--theme-text)]">Veeam / Kopia</strong> infrastructure
                  with zero rip-and-replace. Even total compromise of your hypervisor cluster or
                  Active Directory domain cannot delete, encrypt, or shorten a single locked
                  restore point.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href="https://permafrost.eluvix.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-[13px] tracking-[0.02em] px-6 py-3 transition-colors"
                  >
                    Launch Permafrost BaaS Portal
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <Link
                    href="/releases"
                    className="inline-flex items-center gap-2 border border-[var(--theme-cyan)] bg-[var(--theme-surface)] hover:bg-[var(--theme-card-hover)] text-[var(--theme-cyan)] font-mono text-xs uppercase tracking-[0.08em] px-5 py-3 transition-colors"
                  >
                    Download On-Prem ISO ({RELEASE_TAG})
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/docs/vault-operator-guide"
                    className="inline-flex items-center gap-2 border border-[var(--theme-gold-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-cyan)] px-5 py-3 font-mono text-xs uppercase tracking-[0.08em] text-[var(--theme-text)] transition-colors"
                  >
                    Operator Guide
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-2xl">
                  <div className="p-4 border border-[var(--theme-cyan)]/40 bg-[var(--theme-surface)]/90">
                    <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--theme-cyan)]">
                      Cloud Backup-as-a-Service
                    </div>
                    <p className="text-xs text-[var(--theme-text-secondary)] mt-1 leading-relaxed">
                      Self-service <span className="font-mono text-[var(--theme-text)]">permafrost.eluvix.com</span> portal.
                      Single sign-on via <strong>FreeIPA</strong>, metered plans &amp; invoices via{' '}
                      <a
                        href="https://portal.billama.net"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--theme-gold)] underline underline-offset-2"
                      >
                        Billama
                      </a>
                      .
                    </p>
                  </div>
                  <div className="p-4 border border-[var(--theme-gold-border)] bg-[var(--theme-surface)]/90">
                    <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--theme-gold)]">
                      On-Premises Spec 007 Appliance
                    </div>
                    <p className="text-xs text-[var(--theme-text-secondary)] mt-1 leading-relaxed">
                      Dedicated air-gap-ready Linux 6.12 LTS ISO running the same Glass Console locally on{' '}
                      <span className="font-mono text-[var(--theme-text)]">:8443</span> with OpenZFS holds &amp; Embedded PBS.
                    </p>
                  </div>
                </div>
              </div>

              {/* Simulated :8443 Permafrost Glass Console Preview Card */}
              <div className="lg:col-span-5 border border-[var(--theme-gold-border)] bg-[var(--theme-card)] shadow-2xl">
                <div className="px-4 py-3 border-b border-[var(--theme-border)] bg-[var(--theme-surface)] flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--theme-cyan)]">
                    <Lock className="w-3.5 h-3.5" />
                    <span>https://permafrost.local:8443</span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                    DAY-0 SEALED
                  </span>
                </div>
                <div className="p-5 space-y-4 font-mono text-xs">
                  <div className="flex items-center justify-between border-b border-[var(--theme-border)] pb-3">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-[var(--theme-text-muted)]">
                        Appliance Posture
                      </div>
                      <div className="text-sm font-bold text-[var(--theme-text)] mt-0.5">
                        COMPLIANCE WORM ACTIVE
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] uppercase tracking-widest text-[var(--theme-text-muted)]">
                        Monotonic Ratchet
                      </div>
                      <div className="text-sm font-bold text-[var(--theme-gold)] mt-0.5">
                        90 DAYS (&uarr; ONLY)
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 bg-[var(--theme-surface)] border border-[var(--theme-border)]">
                      <div className="text-[10px] text-[var(--theme-text-muted)]">:8333 WORM S3</div>
                      <div className="text-xs font-semibold text-emerald-400 mt-1">
                        backups &middot; LOCKED
                      </div>
                      <div className="text-[10px] text-[var(--theme-text-secondary)] mt-0.5">
                        4/4 SigV4 probes green
                      </div>
                    </div>
                    <div className="p-3 bg-[var(--theme-surface)] border border-[var(--theme-border)]">
                      <div className="text-[10px] text-[var(--theme-text-muted)]">:8007 Native PBS</div>
                      <div className="text-xs font-semibold text-[var(--theme-cyan)] mt-1">
                        pve-writer@pbs!ingest
                      </div>
                      <div className="text-[10px] text-[var(--theme-text-secondary)] mt-0.5">
                        Append-only ACL verified
                      </div>
                    </div>
                    <div className="p-3 bg-[var(--theme-surface)] border border-[var(--theme-border)]">
                      <div className="text-[10px] text-[var(--theme-text-muted)]">OpenZFS Kernel</div>
                      <div className="text-xs font-semibold text-[var(--theme-gold)] mt-1">
                        90 eluvixos_worm holds
                      </div>
                      <div className="text-[10px] text-[var(--theme-text-secondary)] mt-0.5">
                        vaultdata@vault-worm-*
                      </div>
                    </div>
                    <div className="p-3 bg-[var(--theme-surface)] border border-[var(--theme-border)]">
                      <div className="text-[10px] text-[var(--theme-text-muted)]">VLAN Isolation</div>
                      <div className="text-xs font-semibold text-[var(--theme-text)] mt-1">
                        @mgmt &ne; @ingest
                      </div>
                      <div className="text-[10px] text-[var(--theme-text-secondary)] mt-0.5">
                        Dual-stack bypass flushed
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-[var(--theme-bg)] border border-[var(--theme-border)] text-[11px] text-[var(--theme-text-muted)]">
                    <div className="flex items-center justify-between text-[var(--theme-text-secondary)] mb-1">
                      <span>Attestation SHA-256</span>
                      <span className="text-[var(--theme-cyan)]">User=axonwall-vault</span>
                    </div>
                    <div className="truncate text-[10px] text-[var(--theme-gold)]">
                      sha256:9f4c8e2a17b0d5413e88c21b04a7d96f5e31c8a04d2b6f1e8c73a9105d4e2b1c
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PROOF STRIP */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--theme-border)] mt-14">
              {PROOF_STRIP.map((item) => (
                <div
                  key={item.value}
                  className="p-5 border-r border-b border-[var(--theme-border)] bg-[var(--theme-card)]"
                >
                  <div className={`font-mono text-xs font-bold tracking-[0.1em] ${item.accent}`}>
                    {item.value}
                  </div>
                  <p className="text-xs text-[var(--theme-text-muted)] mt-2 leading-relaxed">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: Interactive Day-0 Client Integration Switcher */}
        <section className="border-b border-[var(--theme-gold-border)] bg-[var(--theme-bg-alt)]">
          <div className="mx-auto max-w-[1280px] px-5 md:px-10 py-20">
            <div className="max-w-3xl mb-10">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--theme-gold)]">
                Zero Rip-and-Replace Data-Center Foothold
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight mt-2">
                Plug Directly Into Your Existing Proxmox, TrueNAS &amp; S3 Stack
              </h2>
              <p className="text-sm sm:text-base text-[var(--theme-text-muted)] mt-3 leading-relaxed">
                On initial boot, Permafrost&apos;s <code className="font-mono text-[var(--theme-cyan)]">:8443</code>{' '}
                Glass Console generates copy-ready client onboarding snippets with pinned TLS
                fingerprints. Once your backup writers are connected, one click on{' '}
                <strong className="text-[var(--theme-text)]">Seal Day-0 Bootstrap</strong> overwrites
                the bootstrap bundle with three passes of zeros and unlinks it permanently.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Backup client integrations">
              {(Object.keys(CLIENT_INTEGRATIONS) as ClientTabId[]).map((tabId) => {
                const tab = CLIENT_INTEGRATIONS[tabId];
                const isActive = activeTab === tabId;
                return (
                  <button
                    key={tabId}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tabId)}
                    className={`px-4 py-2.5 font-mono text-xs uppercase tracking-[0.06em] border transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[var(--theme-cyan)] bg-[var(--theme-card)] text-[var(--theme-cyan)] font-semibold'
                        : 'border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text-secondary)] hover:border-[var(--theme-gold-border)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--theme-border)] bg-[var(--theme-card)]">
              <div className="lg:col-span-5 p-7 border-b lg:border-b-0 lg:border-r border-[var(--theme-border)] flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <span className="inline-block font-mono text-[11px] uppercase tracking-[0.1em] px-2.5 py-1 border border-[var(--theme-gold-border)] bg-[var(--theme-surface)] text-[var(--theme-gold)]">
                    {currentTab.portBadge}
                  </span>
                  <h3 className="font-display font-bold text-xl text-[var(--theme-text)]">
                    {currentTab.headline}
                  </h3>
                  <p className="text-sm text-[var(--theme-text-muted)] leading-relaxed">
                    {currentTab.summary}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-2 border-t border-[var(--theme-border)]">
                  {currentTab.guarantees.map((g) => (
                    <li key={g} className="flex items-start gap-2 text-xs text-[var(--theme-text-secondary)]">
                      <CheckCircle2 className="w-4 h-4 text-[var(--theme-cyan)] shrink-0 mt-0.5" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7 bg-[var(--theme-bg)] p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-[var(--theme-border)] pb-3 mb-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-[var(--theme-text-muted)]">
                    <Terminal className="w-4 h-4 text-[var(--theme-gold)]" />
                    <span>Day-0 Client Bootstrap Snippet</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3 py-1 border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-cyan)] font-mono text-[11px] text-[var(--theme-text-secondary)] hover:text-[var(--theme-cyan)] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Snippet</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="font-mono text-xs text-[var(--theme-text)] overflow-x-auto leading-relaxed whitespace-pre-wrap">
                  {currentTab.command}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: 4-Plane Defense-in-Depth Architecture */}
        <section className="pcb-ground border-b border-[var(--theme-gold-border)]">
          <div className="mx-auto max-w-[1280px] px-5 md:px-10 py-20">
            <div className="max-w-3xl mb-12">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--theme-cyan)]">
                Spec 007 Isolation Architecture
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight mt-2">
                Why Stripping Out the General-Purpose OS Stack Matters
              </h2>
              <p className="text-sm sm:text-base text-[var(--theme-text-muted)] mt-3 leading-relaxed">
                Unlike converged NAS appliances that expose container runtimes, SMB/NFS shares, and
                privileged Node/Python web stacks on the same kernel holding your last-resort
                backups, <code className="font-mono text-[var(--theme-gold)]">eluvixos-vault</code>{' '}
                ships no K3s, no KVM, no general admin API, and no destructive remote RPCs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--theme-border)]">
              {ARCHITECTURE_PLANES.map((plane) => {
                const Icon = plane.icon;
                return (
                  <div
                    key={plane.step}
                    className="p-7 border-r border-b border-[var(--theme-border)] bg-[var(--theme-card)] flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--theme-gold)]">
                        {plane.step}
                      </span>
                      <Icon className="w-5 h-5 text-[var(--theme-cyan)]" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-[var(--theme-text)]">
                      {plane.title}
                    </h3>
                    <p className="text-sm text-[var(--theme-text-muted)] leading-relaxed">
                      {plane.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 3.5: Transparent 3-2-1-1-0 Permafrost BaaS Pricing & 3-Year TCO */}
        <section className="bg-[var(--theme-surface)] border-b border-[var(--theme-gold-border)]">
          <div className="mx-auto max-w-[1280px] px-5 md:px-10 py-20 space-y-12">
            <div className="max-w-3xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--theme-gold)]">
                Complete 3-2-1-1-0 Backup-as-a-Solution Economics
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight mt-2">
                Transparent BaaS Pricing. Zero Per-VM Tax. Zero Egress Fees.
              </h2>
              <p className="text-sm sm:text-base text-[var(--theme-text-muted)] mt-3 leading-relaxed">
                Self-host <code className="font-mono text-[var(--theme-cyan)]">eluvixos-vault.deb</code>{' '}
                100% free forever, or deploy a complete hybrid local-plus-offsite ransomware recovery
                pod metered purely on active WORM terabytes via{' '}
                <a
                  href="https://portal.billama.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--theme-gold)] underline underline-offset-4"
                >
                  Billama
                </a>
                .
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
              {CLOUD_BAAS_TIERS.map((tier) => (
                <div
                  key={tier.title}
                  className={`p-6 border bg-[var(--theme-card)] flex flex-col justify-between gap-5 ${
                    tier.liveNow
                      ? 'border-[var(--theme-gold)]'
                      : 'border-[var(--theme-border)]'
                  }`}
                >
                  <div className="space-y-3.5">
                    <span
                      className={`inline-block font-mono text-[10px] uppercase tracking-[0.1em] px-2 py-0.5 border ${
                        tier.liveNow
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                          : 'border-[var(--theme-cyan)]/40 bg-[var(--theme-surface)] text-[var(--theme-cyan)]'
                      }`}
                    >
                      {tier.badge}
                    </span>
                    <h3 className="font-display font-bold text-2xl text-[var(--theme-text)]">
                      {tier.title}
                    </h3>
                    <div className="space-y-0.5">
                      <span className="font-display font-extrabold text-3xl text-[var(--theme-gold)]">
                        {tier.price}
                      </span>
                      <div className="font-mono text-[11px] text-[var(--theme-text-muted)]">
                        {tier.unit}
                      </div>
                    </div>
                    <p className="text-xs text-[var(--theme-text-secondary)] leading-relaxed">
                      {tier.summary}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <ul className="space-y-2 pt-3 border-t border-[var(--theme-border)] text-xs text-[var(--theme-text)]">
                      {tier.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          openCommercial(
                            tier.sku,
                            tier.liveNow ? 'checkout' : 'reserve'
                          )
                        }
                        className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                          tier.liveNow
                            ? 'bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)]'
                            : 'border border-[var(--theme-cyan)] bg-[var(--theme-surface)] hover:bg-[var(--theme-card-hover)] text-[var(--theme-cyan)]'
                        }`}
                      >
                        <span>{tier.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openCommercial(tier.sku, 'quote')}
                        className="w-full py-1.5 font-mono text-[11px] text-[var(--theme-text-muted)] hover:text-[var(--theme-gold)] underline underline-offset-4 cursor-pointer"
                      >
                        Formal Quote / Net-30 PO
                      </button>
                      {tier.sku.sku === 'ELVX-BAAS-STD' && (
                        <button
                          type="button"
                          onClick={() => openCommercial(FOUNDING_ANNUAL_PREPAY_SKU, 'checkout')}
                          className="w-full py-2 px-3 border border-[var(--theme-gold-border)] bg-[var(--theme-bg)] hover:border-[var(--theme-gold)] font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--theme-gold)] cursor-pointer transition-colors"
                        >
                          Annual ACH Prepay ($96/TB/yr)
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Founding Cohort Annual ACH Prepay Banner + Sample Attestation Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="border border-[var(--theme-gold)] bg-[var(--theme-bg)] p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--theme-gold)]">
                    <span>Founding Cohort Annual ACH Prepay</span>
                    <span className="px-2 py-0.5 border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                      Guaranteed Wave-1 Slot
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[var(--theme-text)]">
                    $8/TB/mo Locked &middot; $96/TB/yr (5 TB min)
                  </h3>
                  <p className="text-xs text-[var(--theme-text-secondary)] leading-relaxed">
                    Skip the waitlist and lock a guaranteed Wave-1 enterprise drive slot with annual
                    US Bank ACH prepay (<strong className="text-[var(--theme-text)]">0.8% capped at $5</strong>).
                    Prefer $0 today? Keep your priority reservation on the Standard tier above.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5 pt-2 border-t border-[var(--theme-border)]">
                  <button
                    type="button"
                    onClick={() => openCommercial(FOUNDING_ANNUAL_PREPAY_SKU, 'checkout')}
                    className="inline-flex items-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] text-xs font-semibold px-4 py-2.5 transition-colors cursor-pointer"
                  >
                    <span>Prepay Annual Slot (ACH)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openCommercial(FOUNDING_ANNUAL_PREPAY_SKU, 'quote')}
                    className="inline-flex items-center gap-2 border border-[var(--theme-gold-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-gold)] text-[var(--theme-gold)] font-mono text-xs px-4 py-2.5 transition-colors cursor-pointer"
                  >
                    Formal Quote / PO
                  </button>
                </div>
              </div>

              <div className="border border-[var(--theme-cyan)]/60 bg-[var(--theme-bg)] p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--theme-cyan)]">
                    <FileCheck2 className="w-3.5 h-3.5" />
                    <span>Sample Technical Attestation Artifact &mdash; Reference Schema</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[var(--theme-text)]">
                    Cyber-Insurance Ransomware Readiness Packet
                  </h3>
                  <p className="text-xs text-[var(--theme-text-secondary)] leading-relaxed">
                    Inspect the standalone printable HTML schema showing 4-probe SeaweedFS SigV4{' '}
                    <code className="font-mono text-[var(--theme-cyan)]">HTTP 403 AccessDenied</code>{' '}
                    Object-Lock receipts, PBS <code className="font-mono text-[var(--theme-gold)]">pve-writer@pbs!ingest</code>{' '}
                    append-only ACL proof, and <code className="font-mono text-[var(--theme-text)]">zfs hold -r eluvixos_worm</code> manifest.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[var(--theme-border)]">
                  <a
                    href="/samples/permafrost-cyber-insurance-attestation-sample.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[var(--theme-cyan)] bg-[var(--theme-surface)] hover:bg-[var(--theme-card-hover)] text-[var(--theme-cyan)] font-mono text-xs px-4 py-2.5 transition-colors"
                  >
                    <span>Preview Sample Artifact</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="/samples/permafrost-cyber-insurance-attestation-sample.html"
                    download="permafrost-cyber-insurance-attestation-sample.html"
                    className="font-mono text-xs text-[var(--theme-text-muted)] hover:text-[var(--theme-gold)] underline underline-offset-4"
                  >
                    Download HTML
                  </a>
                </div>
              </div>
            </div>

            {/* Built-to-Order Populated Hardware Lineup */}
            <div className="space-y-5 pt-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--theme-cyan)]">
                    Built-to-Order Populated Hardware Lineup
                  </div>
                  <h3 className="font-display font-bold text-2xl md:text-3xl text-[var(--theme-text)] mt-1">
                    Turnkey On-Prem Permafrost WORM Appliances
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-[var(--theme-text-muted)]">
                  Card, US Bank ACH, $500 Deposit, or Net-30 PO · Or self-host eluvixos-vault.deb ($0)
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                {HARDWARE_LINEUP.map((hw) => (
                  <div
                    key={hw.sku.sku}
                    className={`p-6 border bg-[var(--theme-bg)] flex flex-col justify-between gap-5 ${
                      hw.highlight
                        ? 'border-[var(--theme-gold)]'
                        : 'border-[var(--theme-border)]'
                    }`}
                  >
                    <div className="space-y-3">
                      <span
                        className={`inline-block font-mono text-[10px] uppercase tracking-[0.1em] ${
                          hw.highlight
                            ? 'text-[var(--theme-gold)] font-semibold'
                            : 'text-[var(--theme-cyan)]'
                        }`}
                      >
                        {hw.tag}
                      </span>
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="font-display font-bold text-2xl text-[var(--theme-text)]">
                          {hw.title}
                        </h4>
                        <span className="font-display font-extrabold text-2xl text-[var(--theme-gold)]">
                          {hw.price}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--theme-text-secondary)] leading-relaxed">
                        {hw.specs}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2 pt-3 border-t border-[var(--theme-border)]">
                      <button
                        type="button"
                        onClick={() => openCommercial(hw.sku, 'checkout')}
                        className="w-full inline-flex items-center justify-center gap-1.5 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] text-xs font-semibold px-4 py-2.5 transition-colors cursor-pointer"
                      >
                        <span>Checkout / $500 Deposit</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openCommercial(hw.sku, 'quote')}
                        className="w-full border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-gold)] text-[var(--theme-text-secondary)] hover:text-[var(--theme-gold)] font-mono text-[11px] px-3 py-2 transition-colors cursor-pointer"
                      >
                        Instant Formal Quote / PO
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <PermafrostTcoCalculator onRequestQuote={(sku, mode) => openCommercial(sku, mode)} />

            <div className="space-y-3">
              <div className="font-mono text-xs uppercase tracking-wider text-[var(--theme-cyan)]">
                3-Year Reference TCO Benchmark (50 TB Protected · 60 VMs · 1 Primary Rack + Offsite Air-Gap)
              </div>
              <div className="overflow-x-auto border border-[var(--theme-border)]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[var(--theme-bg)] border-b border-[var(--theme-border)] font-mono text-xs uppercase tracking-wider">
                      <th className="p-4 text-[var(--theme-text-secondary)]">Solution Stack</th>
                      <th className="p-4 text-right text-[var(--theme-text-secondary)]">Local WORM HW</th>
                      <th className="p-4 text-right text-[var(--theme-text-secondary)]">3-Yr Software / DR</th>
                      <th className="p-4 text-right text-[var(--theme-text-secondary)]">3-Yr Cloud Vault</th>
                      <th className="p-4 text-right text-[var(--theme-cyan)]">3-Yr All-In TCO</th>
                      <th className="p-4 text-[var(--theme-text-secondary)]">Protocol Coverage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--theme-border)] text-sm">
                    {TCO_BENCHMARK_50TB.map((r) => (
                      <tr
                        key={r.stack}
                        className={r.highlight ? 'bg-[var(--theme-bg)] font-medium' : 'bg-[var(--theme-card)]'}
                      >
                        <td className="p-4 text-[var(--theme-text)] font-semibold">{r.stack}</td>
                        <td className="p-4 text-right font-mono text-xs text-[var(--theme-text-secondary)]">{r.hw3Yr}</td>
                        <td className="p-4 text-right font-mono text-xs text-[var(--theme-text-secondary)]">{r.sw3Yr}</td>
                        <td className="p-4 text-right font-mono text-xs text-[var(--theme-text-secondary)]">{r.cloud3Yr}</td>
                        <td className="p-4 text-right font-mono font-bold text-[var(--theme-gold)]">{r.total3Yr}</td>
                        <td className="p-4 text-xs text-[var(--theme-text-muted)]">{r.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Foothold Comparison Matrix & Compliance Attestation */}
        <section className="bg-[var(--theme-bg)] border-b border-[var(--theme-gold-border)]">
          <div className="mx-auto max-w-[1280px] px-5 md:px-10 py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--theme-gold)]">
                  Adversarial Ransomware Survivability
                </div>
                <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight mt-2">
                  Eluvix Permafrost vs. Mutable Backup Targets
                </h2>
              </div>
              <Link
                href="/security"
                className="font-mono text-xs text-[var(--theme-cyan)] hover:text-[var(--theme-gold)] underline underline-offset-4"
              >
                Pair with Red-Team Backup Survivability Assessment &rarr;
              </Link>
            </div>

            <div className="overflow-x-auto border border-[var(--theme-border)]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[var(--theme-surface)] border-b border-[var(--theme-border)] font-mono text-xs uppercase tracking-wider">
                    <th className="p-4 text-[var(--theme-text-secondary)]">Security Control</th>
                    <th className="p-4 text-[var(--theme-cyan)]">Eluvix Permafrost (Spec 007)</th>
                    <th className="p-4 text-[var(--theme-text-muted)]">Standalone PBS Host</th>
                    <th className="p-4 text-[var(--theme-text-muted)]">Generic NAS / S3 Target</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--theme-border)] text-sm">
                  {FOOTHOLD_MATRIX.map((row) => (
                    <tr key={row.capability} className="bg-[var(--theme-card)]">
                      <td className="p-4 font-semibold text-[var(--theme-text)]">
                        {row.capability}
                      </td>
                      <td className="p-4 text-[var(--theme-text)] font-medium">
                        <span className="inline-flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{row.permafrost}</span>
                        </span>
                      </td>
                      <td className="p-4 text-[var(--theme-text-muted)]">{row.standalonePbs}</td>
                      <td className="p-4 text-[var(--theme-text-muted)]">{row.genericNas}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Compliance & Consulting CTA Banner */}
            <div className="mt-12 p-8 border border-[var(--theme-gold-border)] bg-[var(--theme-surface)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[var(--theme-gold)]">
                  <FileCheck2 className="w-4 h-4" />
                  <span>Audit-Ready WORM Attestation &middot; NIST SP 800-53 CP-9 / 1 TAC Ch. 202 / SOC 2</span>
                </div>
                <h3 className="font-display font-bold text-2xl text-[var(--theme-text)]">
                  Ready to Lock Down Your Last-Resort Recovery Plane?
                </h3>
                <p className="text-sm text-[var(--theme-text-muted)] leading-relaxed">
                  Deploy open-source <code className="font-mono text-[var(--theme-cyan)]">eluvixos-vault</code>{' '}
                  on your own bare-metal OpenZFS hardware today, or engage our Austin, TX security
                  engineering team for turnkey appliance sizing, out-of-band IPMI/VLAN isolation, and
                  adversarial ransomware tabletop validation.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/docs/vault-operator-guide"
                  className="inline-flex items-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-[13px] px-6 py-3 transition-colors"
                >
                  Open Operator Guide
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://github.com/Eluvixos/eluvixos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--theme-border)] bg-[var(--theme-card)] hover:border-[var(--theme-cyan)] px-5 py-3 font-mono text-xs text-[var(--theme-text)] transition-colors"
                >
                  Inspect Source <ExternalLink className="w-3.5 h-3.5" />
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
                Open-source AI, routing, immutable backup &amp; Linux infrastructure ({RELEASE_TAG})
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-[var(--theme-text-secondary)]">
              <Link href="/eluvix" className="hover:text-[var(--theme-cyan)] transition-colors">
                Eluvix AI
              </Link>
              <Link href="/router" className="hover:text-[var(--theme-cyan)] transition-colors">
                Router
              </Link>
              <Link href="/os" className="hover:text-[var(--theme-cyan)] transition-colors">
                EluvixOS
              </Link>
              <Link href="/permafrost" className="text-[var(--theme-cyan)] transition-colors">
                Permafrost
              </Link>
              <Link href="/security" className="hover:text-[var(--theme-cyan)] transition-colors">
                Consulting
              </Link>
              <Link href="/docs/vault-operator-guide" className="hover:text-[var(--theme-cyan)] transition-colors">
                Vault Docs
              </Link>
              <Link href="/releases" className="hover:text-[var(--theme-cyan)] transition-colors">
                Releases
              </Link>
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
              <span>eluvix.com/permafrost</span>
            </span>
          </div>
        </div>
      </footer>

      <CommercialActionModal
        open={Boolean(modalSku)}
        onClose={() => setModalSku(null)}
        sku={modalSku}
        initialMode={modalMode}
      />
    </div>
  );
}
