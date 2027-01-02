import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Binary,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  HardDrive,
  Lock,
  Network,
  Shield,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Logo } from '../../components/Logo';
import { RELEASE_TAG } from '@/lib/release';
import {
  CommercialActionButton,
  type CommercialSku,
} from '../../components/CommercialActionModal';
import { VmwareExitCalculator } from '../../components/VmwareExitCalculator';

const VMWARE_EXIT_SPRINT_SKU: CommercialSku = {
  sku: 'ELVX-SEC-VMW-EXIT',
  name: 'VMware vSphere 8 Exit + Permafrost Pod 2-Week Sprint',
  priceLabel: '$14,500',
  unitPriceCents: 1450000,
  billingLabel: 'fixed-scope sprint',
  description:
    '2-week co-engineered migration blueprint and pilot from VMware vSphere 8 to Proxmox VE / KVM plus a deployed Permafrost immutable WORM backup pod.',
  includedNote: '$500 refundable deposit available to lock sprint dates',
  depositAllowed: true,
  depositCents: 50000,
  category: 'security',
};

const SECURITY_ASSESSMENT_SKU: CommercialSku = {
  sku: 'ELVX-SEC-ASSESS',
  name: 'Sovereign Security Assessment',
  priceLabel: '$7,500',
  unitPriceCents: 750000,
  billingLabel: 'fixed-scope engagement',
  description:
    'Senior-led architectural due-diligence, ransomware backup survivability review, AD/SSO privilege audit, and AIeBPF boundary threat hunt with executive crosswalk report.',
  includedNote: '$500 refundable deposit available to lock kickoff',
  depositAllowed: true,
  depositCents: 50000,
  category: 'security',
};

export const metadata: Metadata = {
  title:
    'Eluvix Security Consulting | Sovereign Hardening, Architectural Due-Diligence & Threat Defense',
  description:
    'Senior security engineering focused on infrastructure hardening, architectural uplift, immutable ransomware recovery, statutory public-sector assessments, and zero-exfiltration AIeBPF + Vigilante threat defense.',
};

const PROOF_STRIP = [
  {
    value: 'SOVEREIGN BOUNDARY',
    label: 'x-eluvix-model-ceiling: local-only enforced; zero telemetry leaves your enclave',
    accent: 'text-[var(--theme-crimson)]',
  },
  {
    value: 'OUTCOME-FIRST UPLIFT',
    label: 'Co-engineered hardening, segmentation & immutable WORM recovery — not just a PDF',
    accent: 'text-[var(--theme-gold)]',
  },
  {
    value: 'RING-0 + WIRE AI',
    label: 'Linux CO-RE BPF-LSM, NetFlow/IPFIX, full-packet PCAP & identity exposure analysis',
    accent: 'text-[var(--theme-cyan)]',
  },
  {
    value: 'VERIFIABLE EVIDENCE',
    label: '100%-inspectable Vigilante SOC with RFC 3161 & Merkle-sealed audit trails',
    accent: 'text-[var(--theme-text)]',
  },
];

const PRACTICE_VERTICALS = [
  {
    href: '/security/enterprise-hardening',
    tag: 'Ransomware · Segmentation · Recovery',
    accent: 'text-[var(--theme-gold)]',
    icon: Database,
    title: 'Enterprise Hardening & Immutable Recovery',
    pain: 'Protect hypervisors, storage arrays, and backups from domain-admin compromise and runaway SIEM/cloud AI bills.',
    outcomes: [
      'Permafrost triple-lock WORM backup isolation (S3 Object Lock, append-only PBS, OpenZFS holds)',
      'East-West firewall segmentation, Ring-0 BPF-LSM confinement & PQ WireGuard/Rosenpass links',
      'Mapped to SOC 2 Type II, HIPAA, GLBA & PCI-DSS 4.0 controls',
    ],
  },
  {
    href: '/security/public-sector',
    tag: '1 TAC Ch. 202 · Air-Gap · § 2054.516',
    accent: 'text-[var(--theme-cyan)]',
    icon: ShieldAlert,
    title: 'Public-Sector & Air-Gapped Enclaves',
    pain: 'Meet statutory portal assessment mandates and protect citizen PII without letting raw logs leave agency premises.',
    outcomes: [
      'Offline fly-away testing inside restricted & air-gapped facilities with zero cloud egress',
      'Direct crosswalks for NIST SP 800-53 Rev. 5, 1 TAC Ch. 202, TX-RAMP & Tex. Gov\'t Code §§ 2054.515/.516',
      'Confidential § 2054.077 chain of custody with Austin, TX US-based senior engineers',
    ],
  },
  {
    href: '/security/identity-and-apis',
    tag: 'OWASP ASVS · AD / SSO / FreeIPA',
    accent: 'text-[var(--theme-crimson)]',
    icon: Lock,
    title: 'Identity, Privilege & Web/API Security',
    pain: 'Eliminate cross-tenant data exposure, broken OIDC/SAML sessions, and silent privilege-escalation paths to Domain Admin.',
    outcomes: [
      'Manual + automated OWASP ASVS (L2/L3) & API Security Top 10 exploitation testing',
      'Active Directory, Entra ID, FreeIPA & LDAP tier-isolation and credential hardening',
      'Hardware-backed FIDO2 / WebAuthn Passkey gates for privileged operator actions',
    ],
  },
];

const ENGAGEMENT_MODES = [
  {
    index: '01 · FLAGSHIP',
    accent: 'text-[var(--theme-gold)]',
    title: 'Sovereign Hardening & Architectural Stack Uplift',
    desc: 'Our highest-impact engagement: hands-on co-engineering alongside your team to segment East-West networks, deploy Permafrost immutable WORM recovery, enforce Ring-0 BPF-LSM kernel confinement, modernize identity tiering, and build Post-Quantum WireGuard/Rosenpass WAN links.',
  },
  {
    index: '02 · DIAGNOSTIC',
    accent: 'text-[var(--theme-crimson)]',
    title: 'Architectural Due-Diligence, Gap Assessment & Pen-Testing',
    desc: 'Before hardening comes clarity. We run holistic discovery, architectural review, and authorized NIST SP 800-115 / OWASP ASVS penetration testing across web portals, APIs, AD/SSO, hypervisors, and backups to surface real exploit chains and audit gaps.',
  },
  {
    index: '03 · HUNT',
    accent: 'text-[var(--theme-cyan)]',
    title: 'Zero-Exfiltration AIeBPF Boundary Threat Hunts',
    desc: 'Portable or in-enclave passive wire capture (SPAN, NetFlow/IPFIX, PCAP) and optional Linux eBPF sequence evaluation running strictly inside your facility to uncover living-off-the-land chains, persistence, and blind spots static rules miss.',
  },
];

const ENGAGEMENT_STEPS = [
  {
    step: '01',
    title: 'Discovery, Due-Diligence & Boundary Tap',
    desc: 'Align on business risk, regulatory scope, and Rules of Engagement across portals, cores, directories, and backups. Deploy passive local telemetry taps strictly inside your boundary.',
  },
  {
    step: '02',
    title: 'Architectural & Adversarial Validation',
    desc: 'Combine network discovery, architecture review, and authorized pen-testing (OWASP ASVS, perimeter, AD/SSO, hypervisors, backup immutability) to prove real exploit paths.',
  },
  {
    step: '03',
    title: 'AIeBPF Sequence Hunt',
    desc: 'Run AIeBPF + Vigilante locally over live and captured kernel/flow timelines to detect stealthy behaviors, C2 cadences, and low-and-slow traffic with zero cloud egress.',
  },
  {
    step: '04',
    title: 'Co-Engineered Hardening & Uplift',
    desc: 'Fix root causes side by side: tighten firewall segmentation, harden identity tiers, deploy Ring-0 BPF-LSM policies, and isolate WORM backup targets (Permafrost).',
  },
  {
    step: '05',
    title: 'Signed Evidence & Hand-Off',
    desc: 'Deliver audit-ready crosswalked reports (SOC 2 / HIPAA / NIST 800-53 / 1 TAC Ch. 202), 30-day retest verification, RFC 3161 Merkle evidence packs, and optional Vigilante SOC.',
  },
];

const OPERATING_COMMITMENTS = [
  {
    title: 'Offline & Air-Gap Native',
    desc: 'Portable or on-prem execution; zero internet link or SaaS license server required.',
  },
  {
    title: 'Fail-Closed Data Residency',
    desc: 'x-eluvix-model-ceiling: local-only prevents raw PII, captures, or logs from leaving your boundary.',
  },
  {
    title: 'No Black-Box Telemetry',
    desc: 'Inspectable open-source SOC fabric with zero hidden call-home beacons.',
  },
  {
    title: 'Cryptographic Chain of Custody',
    desc: 'Merkle-sealed ledgers, RFC 3161 evidence packs, and FIDO2/WebAuthn human approval gates.',
  },
];

const STANDARDS_ALIGNMENT = [
  {
    code: 'SOC 2 · HIPAA · GLBA · PCI-DSS 4.0',
    title: 'Enterprise Audit & Compliance Readiness',
    desc: 'Clear evidence mapping for commercial security reviews, cyber-insurance renewals, and regulated healthcare, financial, and SaaS audits without sacrificing real defensive rigor.',
  },
  {
    code: 'NIST SP 800-115 · PTES · OWASP',
    title: 'Recognized Offensive Methodology',
    desc: 'Executed against NIST SP 800-115, PTES, OWASP ASVS (L2/L3), OWASP API Top 10, and MITRE ATT&CK technique mappings with reproducible proof-of-exploitation.',
  },
  {
    code: '1 TAC CH. 202 · § 2054.515 / .516 / .077',
    title: 'Public-Sector Statutory Crosswalk',
    desc: 'Maps directly to NIST SP 800-53 Rev. 5, Texas 1 TAC Ch. 202, TX-RAMP, biennial agency assessments, and sensitive PII portal pen-test mandates with confidential report handling.',
  },
  {
    code: 'AUSTIN, TX HQ · US-BASED STAFF',
    title: 'Sovereign Delivery & Rapid Procurement',
    desc: 'Headquartered in Austin, Texas and staffed by US-based senior engineers (§ 2054.5192 compliance-ready). Available via fixed-scope uplift pilots or DIR / HUB subcontracting.',
  },
];

const ENVIRONMENT_DOMAINS = [
  {
    name: 'Perimeter, WAN & Cross-Domain Routing',
    tag: 'Enterprise Cores · SD-WAN · NGFWs',
    icon: Network,
    items: [
      'Multi-vendor perimeter and East-West segmentation hardening across Cisco, Juniper, Palo Alto, Fortinet, Arista, Linux/FRR, OPNsense, and pfSense.',
      'Passive telemetry ingestion (NetFlow v5/v9, IPFIX over TLS 1.3 mTLS, sFlow v5, SPAN/TAP PCAP, Suricata/Zeek) without disrupting forwarding.',
      'HA state-sync validation and Post-Quantum Rosenpass (Classic McEliece + ML-KEM-512 over WireGuard) architecture for long-horizon links.',
    ],
  },
  {
    name: 'Compute, Virtualization & Container Enclaves',
    tag: 'VMware · Kubernetes · Bare-Metal · KVM',
    icon: HardDrive,
    items: [
      'Control-plane, BMC/IPMI/Redfish, and VLAN/VXLAN/CNI isolation hardening across VMware vSphere, RKE2, K3s, OpenShift, bare-metal Linux, and Proxmox VE.',
      'Container, UserNS, and guest-to-host escape auditing paired with non-disruptive Linux CO-RE eBPF and 5-hook BPF-LSM sequence hunting.',
      'UEFI Secure Boot, TPM2, signed Unified Kernel Images, and air-gapped sovereign compute enclave validation.',
    ],
  },
  {
    name: 'Storage Fabrics & Immutable Recovery',
    tag: 'Permafrost · SAN/NAS · S3 · OpenZFS',
    icon: Database,
    items: [
      'Lateral-movement resilience across SMB3, NFSv4, iSCSI, NVMe-oF, Ceph, SeaweedFS, and OpenZFS platforms (including TrueNAS).',
      'Snapshot-destruction defense, replication key hygiene, and administrative plane separation.',
      'WORM survivability via append-only ingest tokens, S3 COMPLIANCE Object-Lock, and kernel-enforced snapshot holds validated with live recovery drills.',
    ],
  },
  {
    name: 'Identity, Directory & Applications',
    tag: 'AD · Entra/SSO · FreeIPA · OWASP ASVS',
    icon: Shield,
    items: [
      'Eliminating multi-hop privilege escalation across Active Directory, hybrid Entra ID, FreeIPA, OpenLDAP, Kerberos, RADIUS (EAP-TLS), and OIDC/SAML.',
      'Service-account kerberoasting, ADCS certificate template abuse, and cross-tenant IDOR/BOLA business-logic remediation.',
      'Hardware-backed FIDO2 / WebAuthn Passkey approval enforcement for privileged consoles.',
    ],
  },
];

const COMPARISON_ROWS = [
  {
    capability: 'Primary Telemetry',
    aiebpf: 'Ring-0 CO-RE eBPF syscalls, BPF-LSM hooks, L7/TLS probes + NetFlow/IPFIX/Suricata',
    siem: 'Userspace text logs (syslog, auth.log) and static packet signatures',
    cloudLlm: 'Forwarded log snippets pasted or streamed to external third-party APIs',
  },
  {
    capability: 'Job in the SOC',
    aiebpf: 'Score high-volume behavioral sequences locally; escalate rare chains to local Vigilante agents',
    siem: 'Match known IOCs and hand-written correlation rules across individual events',
    cloudLlm: 'Generate prose summaries over already-triaged tickets or chat prompts',
  },
  {
    capability: 'Adaptation & Baselining',
    aiebpf: 'Evaluates behavioral timelines on arrival; no multi-month labeling project required',
    siem: 'Requires continuous rule tuning and manual exception lists to tame noise',
    cloudLlm: 'Prompt-engineered per query with no persistent kernel/wire sequence state',
  },
  {
    capability: 'Data Residency',
    aiebpf: '100% inside your enclave or air-gapped cage (x-eluvix-model-ceiling: local-only)',
    siem: 'On-prem or cloud SaaS, often with mutable userspace log forwarders',
    cloudLlm: 'Leaves your security boundary over external HTTPS endpoints',
  },
  {
    capability: 'Economics',
    aiebpf: 'Predictable local compute on hardware you own; zero per-GB SIEM or per-token tax',
    siem: 'Scales steeply with daily log ingest volume and retention windows',
    cloudLlm: 'Per-token billing that spikes during incident surges and full-stream hunts',
  },
  {
    capability: 'Output & Actionability',
    aiebpf: 'MITRE ATT&CK-mapped JSON findings + human-gated BPF-LSM / nftables containment',
    siem: 'High-volume alert queues requiring manual cross-console correlation',
    cloudLlm: 'Unstructured narrative text requiring manual verification and re-entry',
  },
];

const PIPELINE_STAGES = [
  {
    step: '01',
    title: 'Normalize & Scrub',
    desc: 'Ingests NetFlow v5/v9, IPFIX, sFlow, SPAN/PCAP, Suricata/Zeek, Syslog/Sigma, AD/LDAP audit streams, and Linux CO-RE eBPF / BPF-LSM kernel hooks. Applies pre-disk PrivacyGuard DLP scrubbing and AES-128 Crypto-PAn anonymization where required.',
  },
  {
    step: '02',
    title: 'Sequence',
    desc: 'Stitches isolated events into chronological behavioral timelines across processes, hosts, VLANs, and storage targets: what binary spawned what socket, at what cadence, and toward which backup or management endpoint.',
  },
  {
    step: '03',
    title: 'Embed & Score',
    desc: 'AIeBPF encodes and evaluates full behavioral sequences locally inside your boundary to separate multi-stage malicious tradecraft (fileless memfd execution, credential pivots, destructive calls) from routine admin work.',
  },
  {
    step: '04',
    title: 'Classify & Escalate',
    desc: 'Emits structured, MITRE ATT&CK-mapped JSON findings straight into Vigilante for multi-agent investigation, human validation, and optional BPF-LSM or nftables micro-quarantine.',
  },
];

const SAMPLE_FINDING_JSON = `{
  "finding_id": "elvx-hunt-0042-9a1c",
  "schema_note": "illustrative_example_output",
  "engine": "aiebpf-sequence-local",
  "router_port": 3588,
  "ceiling": "local-only",
  "verdict": "suspicious_lateral_pivot",
  "entities": {
    "src_host": "compute-node-04 (vlan-40)",
    "src_proc": "/usr/bin/python3 -> memfd:anon",
    "firewall_hop": "core-fw-01 (vlan-40 -> mgmt-vlan-90)",
    "dst_target": "san-mgmt-01:443 / backup-vault:8007"
  },
  "kernel_sequence": [
    "sys_enter_memfd_create",
    "sched_process_exec (unbacked fd)",
    "lsm/socket_bind (ephemeral egress)",
    "tcp_connect -> mgmt-vlan-90:8007 (backup API)"
  ],
  "mitre": [
    { "tactic": "TA0002", "technique": "T1620" },
    { "tactic": "TA0008", "technique": "T1021" },
    { "tactic": "TA0040", "technique": "T1490" }
  ],
  "hardening_action": {
    "mode": "human_approval_required",
    "proposal": "Enforce vlan-40->mgmt-vlan-90 policy deny + append-only backup ingest scope"
  }
}`;

const VIGILANTE_MODULES = [
  'vigil-soc',
  'opensearch',
  'wazuh',
  'bloodhound',
  'falco',
  'suricata',
  'zeek',
  'zap',
  'flamingo',
  'kctf',
  'openvas',
  'vigil-local',
];

export default function SecurityConsultingPage() {
  return (
    <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] flex flex-col">
      <Navbar />

      <main id="main-content" className="flex-1 flex flex-col">
        {/* 1. HERO BAND */}
        <section className="pcb-ground relative w-full border-b border-[var(--theme-gold-border)]">
          <div className="mx-auto max-w-[1280px] px-5 md:px-10 pt-16 pb-12 lg:pt-24 lg:pb-16">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 border border-[var(--theme-gold-border)] bg-[var(--theme-surface)]/95 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--theme-gold)]">
                <ShieldAlert className="w-3.5 h-3.5 text-[var(--theme-crimson)]" />
                <span>Eluvix Security Consulting &middot; Austin, TX HQ &middot; Enterprise &amp; Public Sector</span>
              </div>

              <h1 className="mt-6 font-display font-bold text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.06] tracking-[0.01em] text-[var(--theme-text)]">
                Sovereign Infrastructure Hardening, Architectural Due-Diligence &amp; Threat Defense
              </h1>

              <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.6] text-[var(--theme-text-secondary)] max-w-3xl">
                Ransomware hits backups first, flat internal networks turn one phished laptop into a
                full outage, and streaming raw logs to cloud AI or per-GB SIEMs exposes sensitive data
                while draining your budget. Eluvix senior engineers uncover your real exploit paths,
                co-engineer defense-in-depth hardening inside your existing estate, and leave you with
                verifiable compliance evidence — powered by open-source{' '}
                <span className="text-[var(--theme-gold)] font-medium">Vigilante</span>,{' '}
                <span className="text-[var(--theme-cyan)] font-medium">AIeBPF</span>, and{' '}
                <span className="text-[var(--theme-text)] font-medium">Permafrost</span> with zero
                telemetry leaving your security boundary.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <CommercialActionButton
                  sku={VMWARE_EXIT_SPRINT_SKU}
                  initialMode="checkout"
                  className="inline-flex items-center justify-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-[14px] tracking-[0.02em] px-6 py-3 transition-colors cursor-pointer"
                >
                  Book VMware Exit Sprint ($14,500)
                  <ArrowRight className="w-4 h-4" />
                </CommercialActionButton>
                <CommercialActionButton
                  sku={SECURITY_ASSESSMENT_SKU}
                  initialMode="quote"
                  className="inline-flex items-center justify-center gap-2 border border-[var(--theme-cyan)]/55 bg-[var(--theme-surface)] hover:bg-[var(--theme-card-hover)] text-[var(--theme-cyan)] font-mono text-[12px] uppercase tracking-[0.06em] px-5 py-3 transition-colors cursor-pointer"
                >
                  Request Assessment Quote ($7,500)
                </CommercialActionButton>
                <a
                  href="https://github.com/DeployCoop/vigilante"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-mono text-[var(--theme-text-secondary)] hover:text-[var(--theme-cyan)] underline underline-offset-4 transition-colors"
                >
                  Inspect Open-Source Vigilante
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* 4-Stat Architectural Proof Strip */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--theme-gold-border)] bg-[var(--theme-surface)]/95">
              {PROOF_STRIP.map((item) => (
                <div
                  key={item.value}
                  className="p-5 border-r border-b border-[var(--theme-gold-border)] flex flex-col gap-1.5"
                >
                  <div className={`font-mono text-sm font-semibold tracking-[0.08em] ${item.accent}`}>
                    {item.value}
                  </div>
                  <div className="text-xs text-[var(--theme-text-muted)] leading-relaxed">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 1.25 VMWARE VSPHERE 8 EOGS COUNTDOWN, SAVINGS CALCULATOR, $1,500 AUDIT & 3-STAGE CUTOVER */}
        <VmwareExitCalculator />

        {/* 1.5 FIXED-SCOPE COMMERCIAL PACKAGES */}
        <section className="mx-auto w-full max-w-[1280px] px-5 md:px-10 pt-16 pb-4">
          <div className="mb-8 max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-cyan)] mb-2">
              Fixed-Scope Turnkey Engagements &middot; Online Checkout, $500 Deposit, or Net-30 PO
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--theme-text)] tracking-tight">
              Start Fast With Transparent Fixed Pricing
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* VMware Exit Sprint */}
            <div className="border border-[var(--theme-gold)] bg-[var(--theme-card)] p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--theme-gold)]">
                    Flagship 2-Week Sprint &middot; ELVX-SEC-VMW-EXIT
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                    $500 Deposit Eligible
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[var(--theme-text)]">
                  VMware vSphere 8 Exit + Permafrost Pod 2-Week Sprint
                </h3>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display font-extrabold text-4xl text-[var(--theme-gold)]">
                    $14,500
                  </span>
                  <span className="font-mono text-xs text-[var(--theme-text-muted)]">
                    fixed-scope · card, ACH, or Net-30 PO
                  </span>
                </div>
                <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">
                  Escape Broadcom renewal shock without risking downtime. We architect and stand up
                  a pilot Proxmox VE / KVM cluster alongside a locked Permafrost triple-WORM backup
                  pod, complete with VLAN segmentation and restore validation.
                </p>
                <ul className="space-y-2 text-xs text-[var(--theme-text)]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Workload inventory, migration wave plan &amp; cutover runbook from vSphere 8</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Deployed Permafrost WORM pod (:8007 PBS + :8333 S3 Object Lock + :8443 Glass Console)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Live clean-room VM restore proof &amp; executive hand-off packet</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-wrap gap-3 pt-2 border-t border-[var(--theme-border)]">
                <CommercialActionButton
                  sku={VMWARE_EXIT_SPRINT_SKU}
                  initialMode="checkout"
                  className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-xs px-5 py-3 transition-colors cursor-pointer"
                >
                  Checkout / $500 Deposit
                  <ArrowRight className="w-3.5 h-3.5" />
                </CommercialActionButton>
                <CommercialActionButton
                  sku={VMWARE_EXIT_SPRINT_SKU}
                  initialMode="quote"
                  className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 border border-[var(--theme-gold-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-gold)] text-[var(--theme-gold)] font-mono text-xs px-5 py-3 transition-colors cursor-pointer"
                >
                  Formal Quote / Net-30 PO
                </CommercialActionButton>
              </div>
            </div>

            {/* Sovereign Security Assessment */}
            <div className="border border-[var(--theme-border)] bg-[var(--theme-card)] p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--theme-cyan)]">
                    Diagnostic Engagement &middot; ELVX-SEC-ASSESS
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                    $500 Deposit Eligible
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[var(--theme-text)]">
                  Sovereign Security Assessment
                </h3>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display font-extrabold text-4xl text-[var(--theme-gold)]">
                    $7,500
                  </span>
                  <span className="font-mono text-xs text-[var(--theme-text-muted)]">
                    fixed-scope · card, ACH, or Net-30 PO
                  </span>
                </div>
                <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">
                  Zero-exfiltration architectural due-diligence across your hypervisors, backups,
                  Active Directory / SSO identity tiers, and East-West network boundary—delivered
                  with reproducible findings and a prioritized uplift roadmap.
                </p>
                <ul className="space-y-2 text-xs text-[var(--theme-text)]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--theme-cyan)] shrink-0 mt-0.5" />
                    <span>Ransomware backup survivability &amp; domain-admin blast-radius review</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--theme-cyan)] shrink-0 mt-0.5" />
                    <span>Local AIeBPF passive boundary &amp; kernel sequence hunt (zero cloud egress)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--theme-cyan)] shrink-0 mt-0.5" />
                    <span>SOC 2 / HIPAA / NIST 800-53 / 1 TAC Ch. 202 crosswalked remediation plan</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-wrap gap-3 pt-2 border-t border-[var(--theme-border)]">
                <CommercialActionButton
                  sku={SECURITY_ASSESSMENT_SKU}
                  initialMode="checkout"
                  className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-xs px-5 py-3 transition-colors cursor-pointer"
                >
                  Checkout / $500 Deposit
                  <ArrowRight className="w-3.5 h-3.5" />
                </CommercialActionButton>
                <CommercialActionButton
                  sku={SECURITY_ASSESSMENT_SKU}
                  initialMode="quote"
                  className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 border border-[var(--theme-cyan)]/55 bg-[var(--theme-surface)] hover:border-[var(--theme-cyan)] text-[var(--theme-cyan)] font-mono text-xs px-5 py-3 transition-colors cursor-pointer"
                >
                  Formal Quote / Net-30 PO
                </CommercialActionButton>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FOCUSED PRACTICE VERTICALS (ONE PAIN = ONE PAINKILLER) */}
        <section className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
          <div className="mb-10 max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-gold)] mb-2">
              Choose Your Practice Area
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--theme-text)] tracking-tight">
              Start with the Exact Risk Keeping You Up at Night
            </h2>
            <p className="text-base text-[var(--theme-text-muted)] mt-3 leading-relaxed">
              Every organization has a different urgent bottleneck. Pick the practice area that
              matches your immediate mandate — each links to a dedicated briefing page with
              deliverables, standards mapping, and engagement scope.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-[var(--theme-gold-border)]">
            {PRACTICE_VERTICALS.map((v) => {
              const Icon = v.icon;
              return (
                <Link
                  key={v.href}
                  href={v.href}
                  className="group p-8 border-r border-b border-[var(--theme-gold-border)] bg-[var(--theme-card)] hover:bg-[var(--theme-card-hover)] flex flex-col justify-between gap-6 transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <Icon className={`w-5 h-5 ${v.accent} shrink-0`} />
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] px-2 py-0.5 border border-[var(--theme-border)] bg-[var(--theme-bg)] text-[var(--theme-text-secondary)]">
                        {v.tag}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-2xl text-[var(--theme-text)] group-hover:text-[var(--theme-gold)] transition-colors leading-snug">
                      {v.title}
                    </h3>
                    <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">
                      {v.pain}
                    </p>
                    <ul className="space-y-2.5 text-xs text-[var(--theme-text-muted)] leading-relaxed pt-1">
                      {v.outcomes.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className={`w-3.5 h-3.5 ${v.accent} shrink-0 mt-0.5`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] ${v.accent}`}>
                    <span>Explore Practice</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 3. ENGAGEMENT MODES, ANATOMY & STANDARDS ALIGNMENT */}
        <section className="border-t border-[var(--theme-gold-border)] bg-[var(--theme-bg-alt)]">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
            <div className="mb-10 max-w-3xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-gold)] mb-2">
                Engagement Modes
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--theme-text)] tracking-tight">
                From Diagnostic Clarity to Hardened Production
              </h2>
              <p className="text-base text-[var(--theme-text-muted)] mt-3 leading-relaxed">
                We partner for lasting architectural resilience — not a one-week check-the-box report
                that gathers dust while your attack surface stays open.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[var(--theme-border)]">
              {ENGAGEMENT_MODES.map((mode) => (
                <div
                  key={mode.index}
                  className="p-8 border-r border-b border-[var(--theme-border)] bg-[var(--theme-surface)] flex flex-col gap-3"
                >
                  <span className={`font-mono text-xs tracking-[0.16em] ${mode.accent}`}>
                    {mode.index}
                  </span>
                  <h3 className="font-display font-bold text-xl text-[var(--theme-text)] leading-snug">
                    {mode.title}
                  </h3>
                  <p className="text-sm text-[var(--theme-text-muted)] leading-relaxed">{mode.desc}</p>
                </div>
              ))}
            </div>

            {/* Anatomy of an Engagement — promoted directly beneath Engagement Modes */}
            <div className="mt-16">
              <div className="mb-6 max-w-3xl">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-cyan)] mb-2">
                  Anatomy of an Engagement
                </div>
                <h3 className="font-display font-bold text-2xl md:text-3xl text-[var(--theme-text)] tracking-tight">
                  From Due-Diligence Discovery to Signed Evidence
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 border-t border-l border-[var(--theme-border)]">
                {ENGAGEMENT_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="p-6 border-r border-b border-[var(--theme-border)] bg-[var(--theme-surface)] flex flex-col gap-2.5"
                  >
                    <div className="font-mono text-xs text-[var(--theme-cyan)] tracking-[0.14em]">
                      {item.step}
                    </div>
                    <h4 className="font-display font-bold text-lg text-[var(--theme-text)] leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-cyan)] mb-4">
                High-Assurance Operating Commitments
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--theme-border)]">
                {OPERATING_COMMITMENTS.map((item) => (
                  <div
                    key={item.title}
                    className="p-5 border-r border-b border-[var(--theme-border)] bg-[var(--theme-card)] flex flex-col gap-1.5"
                  >
                    <div className="font-mono text-xs font-semibold text-[var(--theme-text)]">
                      {item.title}
                    </div>
                    <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-gold)] mb-4">
                Enterprise, Public-Sector &amp; Regulatory Standards Alignment
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--theme-border)]">
                {STANDARDS_ALIGNMENT.map((item) => (
                  <div
                    key={item.code}
                    className="p-5 border-r border-b border-[var(--theme-border)] bg-[var(--theme-surface)] flex flex-col gap-2"
                  >
                    <div className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--theme-gold)]">
                      {item.code}
                    </div>
                    <div className="font-display font-bold text-base text-[var(--theme-text)] leading-snug">
                      {item.title}
                    </div>
                    <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. REPRESENTATIVE TECHNICAL SCOPE */}
        <section className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
          <div className="mb-10 max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-gold)] mb-2">
              Platform-Agnostic &middot; Works With What You Own
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--theme-text)] tracking-tight">
              Hardening Across Enterprise, Sovereign &amp; Open-Source Estates
            </h2>
            <p className="text-base text-[var(--theme-text-muted)] mt-3 leading-relaxed">
              We operate across standard protocols, kernel telemetry, and identity fabrics — hardening
              your existing commercial or open-source stack without forcing a rip-and-replace
              migration (and introducing targeted upgrades like Permafrost WORM vaults only where a
              critical gap warrants it).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--theme-border)]">
            {ENVIRONMENT_DOMAINS.map((domain) => {
              const Icon = domain.icon;
              return (
                <div
                  key={domain.name}
                  className="p-8 border-r border-b border-[var(--theme-border)] bg-[var(--theme-card)] flex flex-col gap-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-[var(--theme-gold)] shrink-0" />
                      <h3 className="font-display font-bold text-2xl text-[var(--theme-text)] leading-snug">
                        {domain.name}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] px-2.5 py-0.5 border border-[var(--theme-border)] bg-[var(--theme-bg)] text-[var(--theme-cyan)] shrink-0">
                      {domain.tag}
                    </span>
                  </div>
                  <ul className="space-y-3 text-sm text-[var(--theme-text-secondary)] leading-relaxed">
                    {domain.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[var(--theme-gold)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. TECHNICAL PROOF: AIeBPF SEQUENCE MODEL + LOCAL REASONING */}
        <section className="border-t border-[var(--theme-gold-border)] bg-[var(--theme-bg-alt)]">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
            <div className="max-w-3xl mb-10">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-cyan)] mb-2">
                Technical Deep-Dive &middot; AIeBPF
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--theme-text)] tracking-tight">
                Sequence Model + Local Reasoning, Not a Cloud Chatbot
              </h2>
              <p className="text-base text-[var(--theme-text-muted)] mt-3 leading-relaxed">
                Auditors and regulators require defensible evidence you control. Userspace text logs
                (<code className="font-mono text-[var(--theme-gold)]">syslog</code>) can be silenced
                or forged after root compromise, and forwarding raw packet or process streams to
                external per-token LLM APIs breaks both sovereignty and budget.{' '}
                <span className="text-[var(--theme-text)]">AIeBPF</span> scores high-volume Ring-0
                kernel and network timelines locally inside your boundary and escalates only
                high-signal behavioral chains to Vigilante&apos;s reasoning agents behind{' '}
                <code className="font-mono text-[var(--theme-cyan)]">Eluvix Router (:3588)</code> under{' '}
                <code className="font-mono text-[var(--theme-crimson)]">x-eluvix-model-ceiling: local-only</code>.
              </p>
            </div>

            <div className="overflow-x-auto border border-[var(--theme-border)]">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[var(--theme-surface)] border-b border-[var(--theme-gold-border)] font-mono text-[11px] uppercase tracking-[0.1em]">
                    <th className="p-4 text-[var(--theme-text-muted)] border-r border-[var(--theme-border)]">Capability</th>
                    <th className="p-4 text-[var(--theme-cyan)] border-r border-[var(--theme-border)]">
                      AIeBPF + Local Vigilante (:3588)
                    </th>
                    <th className="p-4 text-[var(--theme-text-secondary)] border-r border-[var(--theme-border)]">
                      Legacy Rule SIEM / NDR
                    </th>
                    <th className="p-4 text-[var(--theme-text-secondary)]">Cloud Chatbot LLM APIs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--theme-border)] bg-[var(--theme-card)]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.capability}>
                      <td className="p-4 font-mono text-xs text-[var(--theme-gold)] border-r border-[var(--theme-border)] align-top whitespace-nowrap">
                        {row.capability}
                      </td>
                      <td className="p-4 text-[var(--theme-text)] border-r border-[var(--theme-border)] align-top leading-relaxed">
                        {row.aiebpf}
                      </td>
                      <td className="p-4 text-[var(--theme-text-muted)] border-r border-[var(--theme-border)] align-top leading-relaxed">
                        {row.siem}
                      </td>
                      <td className="p-4 text-[var(--theme-text-muted)] align-top leading-relaxed">
                        {row.cloudLlm}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-14 max-w-3xl mb-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-gold)] mb-2">
                How AIeBPF Works
              </div>
              <h3 className="font-display font-bold text-2xl md:text-3xl text-[var(--theme-text)] tracking-tight">
                Actionable Findings from Raw Kernel &amp; Wire Telemetry
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 border-t border-l border-[var(--theme-border)]">
                {PIPELINE_STAGES.map((stage) => (
                  <div
                    key={stage.step}
                    className="p-6 border-r border-b border-[var(--theme-border)] bg-[var(--theme-surface)]"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-xs px-2 py-0.5 border border-[var(--theme-gold-border)] bg-[var(--theme-bg)] text-[var(--theme-gold)]">
                        {stage.step}
                      </span>
                      <h4 className="font-display font-bold text-xl text-[var(--theme-text)]">
                        {stage.title}
                      </h4>
                    </div>
                    <p className="text-sm text-[var(--theme-text-muted)] leading-relaxed">{stage.desc}</p>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-6 border border-[var(--theme-border)] bg-[var(--theme-bg)]">
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[var(--theme-border)] bg-[var(--theme-surface)] font-mono text-[11px]">
                  <span className="flex items-center gap-2 text-[var(--theme-cyan)]">
                    <Binary className="w-3.5 h-3.5" />
                    Illustrative Finding Schema (JSON)
                  </span>
                  <span className="text-[var(--theme-text-muted)]">example only &middot; not live telemetry</span>
                </div>
                <pre className="p-5 overflow-x-auto font-mono text-[12px] leading-relaxed text-[var(--theme-text)]">
                  <code>{SAMPLE_FINDING_JSON}</code>
                </pre>
                <div className="px-4 py-3 border-t border-[var(--theme-border)] bg-[var(--theme-surface)] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[var(--theme-text-muted)]">
                    Backed by{' '}
                    <code className="text-[var(--theme-gold)]">ebpf-threat-harvester</code> &amp;{' '}
                    <code className="text-[var(--theme-cyan)]">PrivacyGuard</code>
                  </span>
                  <Link
                    href="/docs/threat-harvester"
                    className="text-[var(--theme-gold)] hover:text-[var(--theme-cyan)] underline underline-offset-4"
                  >
                    Read Harvester Docs &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. VIGILANTE: THE 100% OPEN-SOURCE AI SOC */}
        <section className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-3xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-gold)] mb-2">
                DeployCoop/vigilante &middot; Zero Vendor Lock-In
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--theme-text)] tracking-tight">
                The 100% Open-Source AI SOC You Keep After We Leave
              </h2>
              <p className="text-base text-[var(--theme-text-muted)] mt-3 leading-relaxed">
                Alongside formal executive briefings and hardened production changes, Eluvix operates
                through <span className="text-[var(--theme-text)]">Vigilante</span> — an open-source
                cyber operations platform your team can optionally retain on-premises with no license
                key, no vendor lock-in, and no call-home telemetry.
              </p>
            </div>
            <a
              href="https://github.com/DeployCoop/vigilante"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-mono text-[var(--theme-gold)] hover:text-[var(--theme-cyan)] underline underline-offset-4 shrink-0"
            >
              github.com/DeployCoop/vigilante
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[var(--theme-border)]">
            <div className="p-7 border-r border-b border-[var(--theme-border)] bg-[var(--theme-card)] flex flex-col gap-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[var(--theme-cyan)]">
                <Cpu className="w-4 h-4" />
                <span>12 Deployable Security Modules</span>
              </div>
              <p className="text-sm text-[var(--theme-text-muted)] leading-relaxed">
                Orchestrated on local Kubernetes with zero external SaaS requirement:
              </p>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                {VIGILANTE_MODULES.map((mod) => (
                  <span
                    key={mod}
                    className="px-2 py-0.5 border border-[var(--theme-border)] bg-[var(--theme-bg)] text-[var(--theme-text)]"
                  >
                    {mod}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-7 border-r border-b border-[var(--theme-border)] bg-[var(--theme-card)] flex flex-col gap-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[var(--theme-gold)]">
                <Terminal className="w-4 h-4" />
                <span>78 MCP Tools &amp; Playbooks</span>
              </div>
              <p className="text-sm text-[var(--theme-text-muted)] leading-relaxed">
                Operational parity across the web portal, terminal UI, and a 78-tool stdio MCP server
                for Sigma/OpenSearch correlation, PCAP forensics, and triage workbenches.
              </p>
            </div>

            <div className="p-7 border-r border-b border-[var(--theme-border)] bg-[var(--theme-card)] flex flex-col gap-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[var(--theme-crimson)]">
                <Lock className="w-4 h-4" />
                <span>Human-Earned Autonomy</span>
              </div>
              <p className="text-sm text-[var(--theme-text-muted)] leading-relaxed">
                CASL RBAC/ABAC scoped from <code className="font-mono text-[var(--theme-text)]">owner</code>{' '}
                to <code className="font-mono text-[var(--theme-text)]">viewer</code>, Merkle-sealed audit
                trails, RFC 3161 evidence packs, and FIDO2 / WebAuthn Passkey approval gates before
                containment executes.
              </p>
            </div>
          </div>
        </section>

        {/* 7. CLOSING CTA BAND */}
        <section className="pcb-ground border-t border-[var(--theme-gold-border)]">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20 text-center">
            <div className="max-w-3xl mx-auto">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-gold)] mb-3">
                Zero Cloud Egress &middot; Zero Rip-and-Replace
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--theme-text)] tracking-tight">
                Harden Your Infrastructure With the Engineers Who Built the Stack
              </h2>
              <p className="mt-4 text-base text-[var(--theme-text-secondary)] leading-relaxed">
                Tell us your biggest exposure — ransomware backup survivability, public-sector audit
                deadlines, or identity/API blast radius — and we will schedule a focused,
                no-obligations technical scoping call.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <CommercialActionButton
                  sku={VMWARE_EXIT_SPRINT_SKU}
                  initialMode="quote"
                  className="inline-flex items-center justify-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-[14px] px-7 py-3 transition-colors cursor-pointer"
                >
                  Generate Instant Quote / Net-30 PO
                  <ArrowRight className="w-4 h-4" />
                </CommercialActionButton>
                <CommercialActionButton
                  sku={SECURITY_ASSESSMENT_SKU}
                  initialMode="checkout"
                  className="border border-[var(--theme-cyan)]/55 bg-[var(--theme-surface)] hover:border-[var(--theme-cyan)] text-[var(--theme-cyan)] font-mono text-xs uppercase tracking-[0.06em] px-5 py-3 transition-colors cursor-pointer"
                >
                  Book Assessment ($7,500)
                </CommercialActionButton>
                <Link
                  href="/docs/vigilante-cyber-ops"
                  className="border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-cyan)] text-[var(--theme-text)] hover:text-[var(--theme-cyan)] font-mono text-xs uppercase tracking-[0.06em] px-4 py-3 transition-colors"
                >
                  Vigilante Docs
                </Link>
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
                Sovereign security engineering, immutable backups &amp; local-first AI ({RELEASE_TAG})
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-[var(--theme-text-secondary)]">
              <Link href="/security" className="text-[var(--theme-gold)] hover:text-[var(--theme-cyan)] transition-colors">
                Consulting
              </Link>
              <Link href="/permafrost" className="hover:text-[var(--theme-cyan)] transition-colors">
                Permafrost
              </Link>
              <Link href="/docs" className="hover:text-[var(--theme-cyan)] transition-colors">
                Docs
              </Link>
              <a
                href="https://blog.eluvix.com"
                className="hover:text-[var(--theme-cyan)] transition-colors"
              >
                Blog
              </a>
              <a
                href="https://github.com/DeployCoop/vigilante"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--theme-gold)] transition-colors"
              >
                Vigilante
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
            <span>
              &copy; {new Date().getFullYear()} Eluvix Project &middot; Austin, Texas HQ &middot; US-Based Security Engineering
            </span>
            <span className="flex items-center gap-4">
              <a
                href="/.well-known/security.txt"
                className="hover:text-[var(--theme-cyan)] underline underline-offset-4 transition-colors"
              >
                security.txt
              </a>
              <span>eluvix.com/security</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
