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

export const metadata: Metadata = {
  title:
    'Eluvix Security Consulting | Enterprise & Public-Sector Penetration Testing, Threat Hunts & Hardening',
  description:
    'Austin, TX security engineering: adversarial web application, citizen portal, API, network, Active Directory, and enclave penetration testing with zero-exfiltration AIeBPF + Vigilante evidence.',
};

const PROOF_STRIP = [
  {
    value: 'SOVEREIGN BOUNDARY',
    label: 'x-eluvix-model-ceiling: local-only enforced; zero telemetry leaves your enclave',
    accent: 'text-[var(--theme-crimson)]',
  },
  {
    value: 'FULL-STACK SCOPE',
    label: 'Citizen web portals & APIs, enterprise cores, public-sector, air-gapped & OSS',
    accent: 'text-[var(--theme-cyan)]',
  },
  {
    value: 'RING-0 + WIRE AI',
    label: 'Linux CO-RE BPF-LSM, NetFlow/IPFIX, full-packet PCAP & directory graphs',
    accent: 'text-[var(--theme-gold)]',
  },
  {
    value: 'VERIFIABLE EVIDENCE',
    label: '100%-inspectable Vigilante SOC with RFC 3161 & Merkle-sealed audit trails',
    accent: 'text-[var(--theme-text)]',
  },
];

const ENVIRONMENT_DOMAINS = [
  {
    name: 'Web Applications, Citizen Portals & APIs',
    tag: 'OWASP ASVS · REST/GraphQL · OIDC/SAML',
    icon: Lock,
    items: [
      'Adversarial grey-box and black-box penetration testing of public-facing web applications, high-volume citizen/applicant and grant portals, GIS/asset systems, and REST/GraphQL/gRPC APIs aligned to OWASP ASVS (L2/L3), OWASP Top 10, and OWASP API Security Top 10.',
      'Deep authorization and business-logic exploitation: cross-applicant IDOR/BOLA record exposure, multi-tenant isolation flaws, OAuth 2.0 / OIDC / SAML token and session bypasses, SSRF, file-upload deserialization, and injection chains (combining local ZAP automation with senior manual exploitation).',
      'Sensitive PII data-flow tracing, pre-production release verification, and statutory compliance testing for public-facing government web and mobile applications (including Tex. Gov\'t Code § 2054.516).',
    ],
  },
  {
    name: 'Perimeter, WAN & Cross-Domain Routing',
    tag: 'Enterprise Cores · SD-WAN · NGFWs',
    icon: Network,
    items: [
      'Multi-vendor perimeter and internal East-West segmentation pen-testing across enterprise routers, switches, and firewalls (Cisco, Juniper, Palo Alto, Fortinet, Arista, Linux/FRR, as well as open-source gateways such as OPNsense and pfSense).',
      'Standards-based passive telemetry ingestion (NetFlow v5/v9, IPFIX over TLS 1.3 mTLS, sFlow v5, SPAN/TAP PCAP, Suricata/Zeek) into Vigilante + AIeBPF to uncover covert C2, DNS tunneling, and lateral pivots without disrupting production forwarding.',
      'Cryptographic WAN hardening, HA state-sync validation (VRRP/CARP/BFD), and Post-Quantum Rosenpass (Classic McEliece + ML-KEM-512 over WireGuard) architecture to protect long-horizon and remote links against Harvest-Now-Decrypt-Later collection.',
    ],
  },
  {
    name: 'Compute, Virtualization & Container Enclaves',
    tag: 'VMware · Kubernetes · Bare-Metal · KVM',
    icon: HardDrive,
    items: [
      'Adversarial assessment of hypervisor control planes, out-of-band BMC/IPMI/Redfish management networks, and multi-tenant VLAN/VXLAN/CNI boundaries across VMware vSphere, Kubernetes (RKE2, K3s, OpenShift), bare-metal Linux, and KVM platforms (including Proxmox VE).',
      'Container, UserNS, and guest-to-host escape auditing paired with non-disruptive Linux CO-RE eBPF and 5-hook BPF-LSM kernel sequence hunting.',
      'Hardened boot integrity (UEFI Secure Boot, TPM2, signed Unified Kernel Images) and air-gapped sovereign compute enclave validation.',
    ],
  },
  {
    name: 'Storage Fabrics & Immutable Recovery',
    tag: 'Enterprise SAN/NAS · S3 · Ceph · OpenZFS',
    icon: Database,
    items: [
      'Lateral-movement and privilege-boundary testing across SMB3, NFSv4, iSCSI, NVMe-oF, and S3 object interfaces from compromised workload segments across enterprise SAN/NAS arrays, Ceph, MinIO/SeaweedFS, and OpenZFS platforms (such as TrueNAS).',
      'Snapshot-destruction resilience, replication key hygiene, and administrative plane isolation audits.',
      'WORM survivability against ransomware and destructive wipers: append-only backup ingest tokens, S3 COMPLIANCE Object-Lock, and kernel-enforced snapshot holds verified via live recovery drills.',
    ],
  },
  {
    name: 'Identity, Directory & Privilege Graphs',
    tag: 'AD · Entra/SSO · FreeIPA · LDAP/PKI',
    icon: Shield,
    items: [
      'Multi-hop privilege-escalation and credential-exposure graph analysis across Active Directory, hybrid Entra ID / SSO federations, FreeIPA, OpenLDAP, Kerberos, RADIUS (EAP-TLS), PKI, and OIDC/SAML boundaries (BloodHound + guardrailed MCP workflows).',
      'Service-account kerberoasting, ADCS certificate template abuse, lateral delegation paths, and administrative tier-isolation verification.',
      'Hardware-backed FIDO2 / WebAuthn Passkey approval enforcement and privileged session containment across operator consoles.',
    ],
  },
  {
    name: 'Public-Sector, Air-Gapped & Field Enclaves',
    tag: '1 TAC Ch. 202 · NIST 800-115 · Offline',
    icon: ShieldAlert,
    items: [
      'Portable "fly-away" penetration testing and threat-hunting deployments operating 100% offline inside air-gapped facilities, field offices, or restricted enclaves with zero external cloud dependencies or call-home traffic.',
      'Findings mapped directly to NIST SP 800-53 Rev. 5, NIST SP 800-115, PTES, TX-RAMP, and Texas 1 TAC Chapter 202 / DIR Security Control Standards Catalog.',
      'Confidential chain of custody structured for statutory vulnerability-report protection (including Tex. Gov\'t Code §§ 2054.515 & 2054.077): Merkle-sealed logs, RFC 3161 timestamps, pre-disk PrivacyGuard DLP, and AES-128 Crypto-PAn IP anonymization.',
    ],
  },
];

const ENGAGEMENT_MODES = [
  {
    index: '01',
    accent: 'text-[var(--theme-crimson)]',
    title: 'Adversarial Penetration Testing & Red-Team Validation',
    desc: 'Authorized offensive testing across public-facing web applications, citizen/grant portals, REST/OIDC APIs (OWASP ASVS), external perimeters, East-West segmentation, Active Directory / SSO privilege paths (BloodHound), hypervisors, and storage fabrics — paired with purple-team detection verification.',
  },
  {
    index: '02',
    accent: 'text-[var(--theme-cyan)]',
    title: 'Zero-Exfiltration Boundary Threat Hunts',
    desc: 'Portable or in-enclave passive wire capture (SPAN, NetFlow/IPFIX, PCAP) and optional Linux eBPF sequence evaluation running strictly inside your facility or air-gapped cage to uncover persistence, living-off-the-land chains, and blind spots static rules missed.',
  },
  {
    index: '03',
    accent: 'text-[var(--theme-gold)]',
    title: 'Defense-in-Depth Network, Identity & Kernel Hardening',
    desc: 'Hands-on architecture and remediation alongside your engineering team: multi-vendor firewall and VLAN segmentation, Post-Quantum WireGuard/Rosenpass links, CO-RE BPF-LSM Ring-0 confinement, identity tiering, and immutable WORM backup isolation.',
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
    code: 'NIST SP 800-115 · PTES · OWASP',
    title: 'Recognized Offensive Methodology',
    desc: 'Executed against NIST SP 800-115, PTES, OWASP ASVS (L2/L3), OWASP API Top 10, and MITRE ATT&CK technique mappings with reproducible proof-of-exploitation.',
  },
  {
    code: '1 TAC CH. 202 · NIST 800-53 REV. 5',
    title: 'State & Enterprise Control Crosswalk',
    desc: 'Every finding maps directly to NIST SP 800-53 Rev. 5, Texas 1 TAC Chapter 202, DIR Security Control Standards (CA-8, RA-5, SC-7, SI-4), and TX-RAMP control families.',
  },
  {
    code: "TEX. GOV'T CODE §§ 2054.516 & .077",
    title: 'Statutory Portal & Evidence Readiness',
    desc: 'Satisfies biennial agency security assessments (§ 2054.515) and sensitive PII web/mobile portal pen-test mandates (§ 2054.516) with confidential § 2054.077 / Ch. 552 report handling.',
  },
  {
    code: 'AUSTIN, TX HQ · US-BASED STAFF',
    title: 'Sovereign Delivery & Rapid Procurement',
    desc: 'Headquartered in Austin, Texas and staffed by US-based senior engineers (§ 2054.5192 compliance-ready). Available via rapid fixed-scope pilot engagements or DIR / HUB subcontracting.',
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
    desc: 'Ingests universal multi-vendor telemetry — NetFlow v5/v9, IPFIX, sFlow, SPAN/PCAP, Suricata/Zeek, Syslog/Sigma, Active Directory/LDAP audit streams, and Linux CO-RE eBPF / BPF-LSM kernel hooks (sched_process_exec, sys_enter_memfd_create, lsm/socket_bind, lsm/uring_sqpoll, uprobe/SSL_write) — across any vendor network, compute, or storage tier. Applies pre-disk PrivacyGuard DLP scrubbing and prefix-preserving AES-128 Crypto-PAn anonymization where required.',
  },
  {
    step: '02',
    title: 'Sequence',
    desc: 'Stitches isolated events into chronological behavioral timelines across processes, hosts, VLANs, and storage targets: what binary spawned what socket, at what cadence, and toward which backup or management endpoint.',
  },
  {
    step: '03',
    title: 'Embed & Score',
    desc: 'AIeBPF encodes and evaluates full behavioral sequences locally inside your boundary to separate multi-stage malicious tradecraft (fileless memfd execution, credential-pivot movement, unauthorized destructive calls) from routine administrative activity.',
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

const ENGAGEMENT_STEPS = [
  {
    step: '01',
    title: 'Rules of Engagement & Boundary Tap',
    desc: 'Establish authorized RoE across public web portals, APIs, routing cores, hypervisors, directories, and storage tiers, and deploy passive local telemetry taps strictly inside your boundary.',
  },
  {
    step: '02',
    title: 'Adversarial Pen-Test',
    desc: 'Test OWASP web/API authorization boundaries, external perimeters, East-West segmentation, AD/SSO privilege graphs, hypervisors, and backup immutability to surface real pivot chains.',
  },
  {
    step: '03',
    title: 'AIeBPF Sequence Hunt',
    desc: 'Run AIeBPF + Vigilante locally over live and captured kernel/flow timelines to detect stealthy behaviors, C2 cadences, and evasive, low-and-slow traffic without cloud egress.',
  },
  {
    step: '04',
    title: 'Co-Engineered Hardening',
    desc: 'Remediate findings side by side: tighten firewall rules, enforce VPN and RBAC boundaries, add CO-RE BPF-LSM policies, and isolate WORM backup targets.',
  },
  {
    step: '05',
    title: 'Signed Evidence & Hand-Off',
    desc: 'Deliver NIST 800-53 / 1 TAC Ch. 202 crosswalked reports, 30-day remediation retest verification, RFC 3161 Merkle-sealed evidence packs, and an optional leave-behind Vigilante SOC.',
  },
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

              <h1 className="mt-6 font-display font-bold text-[38px] sm:text-[50px] lg:text-[58px] leading-[1.06] tracking-[0.02em] text-[var(--theme-text)]">
                Sovereign Penetration Testing, Threat Evaluation &amp; Hardening
              </h1>

              <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.6] text-[var(--theme-text-secondary)] max-w-3xl">
                Headquartered in Austin, Texas, Eluvix senior security engineers penetrate, hunt live
                threats inside, and harden mission-critical estates — spanning public-facing citizen
                web portals and APIs, multi-vendor enterprise routing cores, public-sector and
                air-gapped enclaves, hybrid Kubernetes/VMware clusters, and open-source
                infrastructure (Proxmox VE, TrueNAS, OPNsense, pfSense). Powered by open-source{' '}
                <span className="text-[var(--theme-gold)] font-medium">Vigilante</span> and our{' '}
                <span className="text-[var(--theme-cyan)] font-medium">AIeBPF</span> kernel and wire sequence
                model, zero agency PII or telemetry ever leaves your security boundary.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="mailto:security@eluvix.com?subject=Confidential%20Security%20Assessment%20%26%20Hardening%20Inquiry"
                  className="inline-flex items-center justify-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-[14px] tracking-[0.02em] px-6 py-3 transition-colors"
                >
                  Request a Confidential Scoping Briefing
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/docs/vigilante-cyber-ops"
                  className="inline-flex items-center justify-center gap-2 border border-[var(--theme-cyan)]/55 bg-[var(--theme-surface)] hover:bg-[var(--theme-card-hover)] text-[var(--theme-cyan)] font-mono text-[12px] uppercase tracking-[0.06em] px-5 py-3 transition-colors"
                >
                  Vigilante SOC Architecture
                </Link>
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

        {/* 2. FULL-SPECTRUM ENVIRONMENT MATRIX */}
        <section className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
          <div className="mb-10 max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-gold)] mb-2">
              Platform-Agnostic &middot; Representative Domains
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--theme-text)] tracking-tight">
              Built for Heterogeneous Enterprise, Sovereign &amp; Open-Source Estates
            </h2>
            <p className="text-base text-[var(--theme-text-muted)] mt-3 leading-relaxed">
              Our methodology operates across standard protocols, kernel telemetry, and identity
              fabrics — allowing us to assess and harden virtually any commercial, government,
              air-gapped, or open-source environment without requiring a platform migration.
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

        {/* 3. ENGAGEMENT MODES & OPERATING COMMITMENTS */}
        <section className="border-t border-[var(--theme-gold-border)] bg-[var(--theme-bg-alt)]">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
            <div className="mb-10 max-w-3xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-gold)] mb-2">
                Engagement Modes
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--theme-text)] tracking-tight">
                Three Ways to Harden Your Perimeter
              </h2>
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
                Public-Sector, Statutory &amp; Regulatory Standards Alignment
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

        {/* 4. AIeBPF: SEQUENCE MODEL + LOCAL REASONING */}
        <section className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
          <div className="max-w-3xl mb-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-cyan)] mb-2">
              AIeBPF &middot; Kernel &amp; Wire Sequence LLM
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--theme-text)] tracking-tight">
              Sequence Model + Local Reasoning, Not a Cloud Chatbot
            </h2>
            <p className="text-base text-[var(--theme-text-muted)] mt-3 leading-relaxed">
              Userspace text logs (<code className="font-mono text-[var(--theme-gold)]">syslog</code>) can be
              silenced or forged after root compromise, and forwarding raw packet or process streams
              to external per-token LLM APIs breaks both sovereignty and budget.{' '}
              <span className="text-[var(--theme-text)]">AIeBPF</span> scores high-volume Ring-0 kernel and
              network timelines locally inside your boundary and escalates only high-signal behavioral
              chains to Vigilante&apos;s specialist reasoning agents behind{' '}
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
        </section>

        {/* 5. 4-STAGE PIPELINE + ILLUSTRATIVE FINDING JSON */}
        <section className="border-t border-[var(--theme-gold-border)] bg-[var(--theme-bg-alt)]">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
            <div className="max-w-3xl mb-10">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-gold)] mb-2">
                How AIeBPF Works
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--theme-text)] tracking-tight">
                From Raw Kernel &amp; Wire Telemetry to an Actionable Finding
              </h2>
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
                      <h3 className="font-display font-bold text-xl text-[var(--theme-text)]">
                        {stage.title}
                      </h3>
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
                Point-in-time assessments lose value as soon as environments evolve. Alongside
                formal executive briefings and reproducible engineering findings, Eluvix conducts
                operations through <span className="text-[var(--theme-text)]">Vigilante</span> — a
                100%-open-source cyber operations platform your internal team can optionally retain
                on-premises (<code className="font-mono text-[var(--theme-cyan)]">k3s</code>,{' '}
                <code className="font-mono text-[var(--theme-cyan)]">k3d</code>, or{' '}
                <code className="font-mono text-[var(--theme-cyan)]">EluvixOS</code>) with no license key, no
                vendor lock-in, and no call-home telemetry.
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
                Full operational parity across the Next.js Web Operations Portal, the React Ink
                terminal UI (<code className="font-mono text-[var(--theme-cyan)]">vigilante</code>), and a
                78-tool stdio MCP server — spanning Sigma/OpenSearch correlation, PCAP forensics, and
                exploitation triage workbenches.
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
                trails, RFC 3161 evidence packs, and FIDO2 / WebAuthn Passkey human-approval gates
                before any containment action executes.
              </p>
            </div>
          </div>

          {/* Self-Hosted Quick Start */}
          <div className="mt-8 border border-[var(--theme-border)] bg-[var(--theme-surface)]">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[var(--theme-border)] font-mono text-[11px]">
              <span className="text-[var(--theme-gold)] uppercase tracking-[0.1em]">
                Self-Hosted Vigilante Quick Start
              </span>
              <span className="text-[var(--theme-text-muted)]">
                Works with Ollama / vLLM &amp; Eluvix Router (:3588) &middot; No cloud API key
                required
              </span>
            </div>
            <pre className="p-5 overflow-x-auto font-mono text-[12px] leading-relaxed text-[var(--theme-cyan)]">
              <code>{`git clone https://github.com/DeployCoop/vigilante.git
cd vigilante && pnpm install
node apps/ink/bin/vigilante.js doctor
# Pair with local Ollama/vLLM or Eluvix Router at http://127.0.0.1:3588`}</code>
            </pre>
          </div>
        </section>

        {/* 7. ANATOMY OF AN ENGAGEMENT */}
        <section className="border-t border-[var(--theme-gold-border)] bg-[var(--theme-bg-alt)]">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
            <div className="max-w-3xl mb-10">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-gold)] mb-2">
                Anatomy of an Engagement
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--theme-text)] tracking-tight">
                From Boundary Tap to Signed Evidence
              </h2>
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
                  <h3 className="font-display font-bold text-lg text-[var(--theme-text)] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. CLOSING CTA BAND */}
        <section className="pcb-ground border-t border-[var(--theme-gold-border)]">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20 text-center">
            <div className="max-w-3xl mx-auto">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--theme-gold)] mb-3">
                Zero Cloud Egress &middot; Zero Rip-and-Replace
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--theme-text)] tracking-tight">
                Evaluate Threats Inside Your Boundary — Across Any Architecture
              </h2>
              <p className="mt-4 text-base text-[var(--theme-text-secondary)] leading-relaxed">
                Whether you operate multi-vendor enterprise data centers, remote or air-gapped
                mission enclaves, hybrid Kubernetes clusters, or open-source infrastructure such as
                Proxmox VE, TrueNAS, OPNsense, and pfSense, engage directly with the security
                engineers behind Vigilante, AIeBPF, and EluvixOS.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="mailto:security@eluvix.com?subject=Confidential%20Security%20Assessment%20%26%20Hardening%20Inquiry"
                  className="inline-flex items-center justify-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-[14px] px-7 py-3 transition-colors"
                >
                  Request a Briefing &mdash; security@eluvix.com
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/docs/vigilante-cyber-ops"
                  className="border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-cyan)] text-[var(--theme-text)] hover:text-[var(--theme-cyan)] font-mono text-xs uppercase tracking-[0.06em] px-4 py-3 transition-colors"
                >
                  Vigilante Docs
                </Link>
                <Link
                  href="/docs/ghost-in-the-ring-rootkits"
                  className="border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-cyan)] text-[var(--theme-text)] hover:text-[var(--theme-cyan)] font-mono text-xs uppercase tracking-[0.06em] px-4 py-3 transition-colors"
                >
                  Ring-0 BPF-LSM Guide
                </Link>
                <Link
                  href="/docs/migration"
                  className="border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-gold)] text-[var(--theme-text)] hover:text-[var(--theme-gold)] font-mono text-xs uppercase tracking-[0.06em] px-4 py-3 transition-colors"
                >
                  Migration &amp; Interop Docs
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
              <Link href="/os" className="hover:text-[var(--theme-cyan)] transition-colors">
                EluvixOS
              </Link>
              <Link href="/security" className="text-[var(--theme-gold)] hover:text-[var(--theme-cyan)] transition-colors">
                Consulting
              </Link>
              <Link href="/docs" className="hover:text-[var(--theme-cyan)] transition-colors">
                Docs
              </Link>
              <Link href="/releases" className="hover:text-[var(--theme-cyan)] transition-colors">
                Releases
              </Link>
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
