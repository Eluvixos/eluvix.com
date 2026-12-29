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
  title: 'Eluvix Security Consulting | Pen-Testing, Network Hardening, Vigilante & AIeBPF',
  description:
    'Eluvix security consultants help existing Proxmox VE, TrueNAS, OPNsense, and pfSense operators run adversarial pen-tests, zero-exfiltration threat hunts, and Ring-0 hardening with open-source Vigilante and AIeBPF.',
};

const PROOF_STRIP = [
  {
    value: 'LOCAL-ONLY',
    label: 'x-eluvix-model-ceiling enforced; zero telemetry leaves your rack',
    accent: 'text-[#e13b5a]',
  },
  {
    value: 'RING-0 + WIRE',
    label: '5-Hook CO-RE BPF-LSM, syscall lineage & NetFlow/IPFIX/PCAP',
    accent: 'text-[#28e5ff]',
  },
  {
    value: '12 MODULES · 78 TOOLS',
    label: '100% open-source Vigilante SOC you keep after engagement',
    accent: 'text-[#e2b857]',
  },
  {
    value: 'ZERO RIP & REPLACE',
    label: 'Native audits for Proxmox VE, TrueNAS, OPNsense & pfSense',
    accent: 'text-[#f2edd9]',
  },
];

const BROWNFIELD_STACKS = [
  {
    name: 'Proxmox VE',
    tag: 'KVM / LXC / PBS',
    icon: HardDrive,
    items: [
      'Hypervisor, corosync, and management-plane pen-testing with Linux bridge and 802.1Q VLAN isolation review.',
      'Guest-to-host escape checks, UserNS / BPF_TOKEN delegation audits, and non-disruptive host eBPF sensor threat hunting.',
      'Ransomware-resilient backup hardening via append-only PBS remotes (:8007 pve-writer@pbs!ingest) so compromised root credentials cannot prune snapshots.',
    ],
  },
  {
    name: 'TrueNAS',
    tag: 'OpenZFS / SMB3 / iSCSI / NFS',
    icon: Database,
    items: [
      'Dataset ACL, SMB3/NFS/iSCSI share-enumeration, and lateral-movement testing from untrusted workload VLANs.',
      'Snapshot rollback permissions, replication SSH key hygiene, and out-of-band management interface lockdown.',
      'Immutable S3 COMPLIANCE Object-Lock architecture and kernel-enforced zfs hold air-gap recovery drills.',
    ],
  },
  {
    name: 'OPNsense',
    tag: 'Edge / Internal Segmentation',
    icon: Shield,
    items: [
      'External perimeter and East-West VLAN segmentation pen-testing against stateful rule drift and over-broad aliases.',
      'Passive NetFlow/IPFIX and Suricata telemetry taps into Vigilante + AIeBPF to expose quiet C2, DNS tunneling, and beaconing.',
      'WireGuard/IPsec cipher audits, split-tunnel exposure checks, and CARP/VRRP high-availability failover validation.',
    ],
  },
  {
    name: 'pfSense',
    tag: 'CE & Plus',
    icon: Network,
    items: [
      'Stateful pf rulebase shadow, redundancy, and overly permissive pass-rule auditing across WAN, DMZ, and management zones.',
      'NAT/BINAT, UPnP, remote VPN, and Unbound RPZ resolver hardening to eliminate accidental internal exposure.',
      'Optional deterministic rulebase translation (D14b 15-subsystem compiler) or Post-Quantum Rosenpass WireGuard overlay design.',
    ],
  },
];

const ENGAGEMENT_MODES = [
  {
    index: '01',
    accent: 'text-[#e13b5a]',
    title: 'Adversarial Pen-Testing & Red-Team Validation',
    desc: 'Authorized offensive testing across your external perimeter, internal East-West VLANs, Active Directory / OpenLDAP attack paths (BloodHound), hypervisors, BMCs, and storage networks — paired with purple-team detection checks.',
  },
  {
    index: '02',
    accent: 'text-[#28e5ff]',
    title: 'Zero-Exfiltration Boundary Threat Hunts',
    desc: 'Drop-in passive wire capture (SPAN, NetFlow/IPFIX, PCAP) and optional Linux eBPF sequence evaluation running strictly inside your physical rack or colocation cage to uncover persistence, living-off-the-land chains, and blind spots static rules missed.',
  },
  {
    index: '03',
    accent: 'text-[#e2b857]',
    title: 'General-Purpose Network & Kernel Hardening',
    desc: 'Hands-on architecture and remediation alongside your ops team: VLAN/zone segmentation, firewall rulesets, WireGuard/Rosenpass zero-trust meshes, CO-RE BPF-LSM Ring-0 confinement, and immutable WORM backup isolation.',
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
    aiebpf: '100% inside your rack or air-gapped cage (x-eluvix-model-ceiling: local-only)',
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
    desc: 'Ingests OPNsense/pfSense NetFlow v5/v9/IPFIX and Suricata alerts, Proxmox/Linux CO-RE eBPF hooks (sched_process_exec, sys_enter_memfd_create, lsm/socket_bind, lsm/uring_sqpoll, uprobe/SSL_write), and TrueNAS ZFS/SMB audit streams. Applies pre-disk PrivacyGuard DLP scrubbing and prefix-preserving AES-128 Crypto-PAn anonymization where required.',
  },
  {
    step: '02',
    title: 'Sequence',
    desc: 'Stitches isolated events into chronological behavioral timelines across processes, hosts, VLANs, and storage targets: what binary spawned what socket, at what cadence, and toward which backup or datastore endpoint.',
  },
  {
    step: '03',
    title: 'Embed & Score',
    desc: 'AIeBPF encodes and evaluates full behavioral sequences locally inside your boundary to separate multi-stage malicious tradecraft (fileless memfd execution, credential-pivot movement, unauthorized prune calls) from routine admin maintenance.',
  },
  {
    step: '04',
    title: 'Classify & Escalate',
    desc: 'Emits structured, MITRE ATT&CK-mapped JSON findings straight into Vigilante for multi-agent investigation, human consultant validation, and optional BPF-LSM or nftables micro-quarantine.',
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
    "src_host": "pve-node-02 (vmbr1 / vlan-40)",
    "src_proc": "/usr/bin/python3 -> memfd:anon",
    "firewall_hop": "opnsense-core-01 (vlan-40 -> vlan-90)",
    "dst_target": "truenas-01:443 / pbs-vault:8007"
  },
  "kernel_sequence": [
    "sys_enter_memfd_create",
    "sched_process_exec (unbacked fd)",
    "lsm/socket_bind (ephemeral egress)",
    "tcp_connect -> mgmt_subnet:8007 (backup API)"
  ],
  "mitre": [
    { "tactic": "TA0002", "technique": "T1620" },
    { "tactic": "TA0008", "technique": "T1021" },
    { "tactic": "TA0040", "technique": "T1490" }
  ],
  "hardening_action": {
    "mode": "human_approval_required",
    "proposal": "Enforce VLAN-40->90 nftables deny + pve-writer@pbs!ingest append-only scope"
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
    title: 'Boundary Tap & Scope',
    desc: 'Agree on rules of engagement, crown-jewel assets (Proxmox clusters, TrueNAS pools, OPNsense/pfSense edges), and deploy passive telemetry taps strictly inside your boundary.',
  },
  {
    step: '02',
    title: 'Adversarial Pen-Test',
    desc: 'Probe external exposure, East-West segmentation, identity paths, hypervisor boundaries, and backup immutability to surface exploitable pivot chains.',
  },
  {
    step: '03',
    title: 'AIeBPF Sequence Hunt',
    desc: 'Run AIeBPF + Vigilante locally over live and captured kernel/flow timelines to detect stealthy behaviors, C2 cadences, and ruleblind traffic without cloud egress.',
  },
  {
    step: '04',
    title: 'Co-Engineered Hardening',
    desc: 'Remediate findings side by side: tighten firewall rules, enforce VPN and RBAC boundaries, add CO-RE BPF-LSM policies, and isolate WORM backup targets.',
  },
  {
    step: '05',
    title: 'Signed Evidence & Hand-Off',
    desc: 'Deliver reproducible remediation playbooks, RFC 3161 / Merkle-sealed evidence bundles, and an operational Vigilante SOC your team owns outright.',
  },
];

export default function SecurityConsultingPage() {
  return (
    <div className="min-h-screen bg-[#07070d] text-[#f2edd9] flex flex-col">
      <Navbar />

      <main id="main-content" className="flex-1 flex flex-col">
        {/* 1. HERO BAND */}
        <section className="pcb-ground relative w-full border-b border-[#e2b857]/25">
          <div className="mx-auto max-w-[1280px] px-5 md:px-10 pt-16 pb-12 lg:pt-24 lg:pb-16">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 border border-[#e2b857]/40 bg-[#070812]/90 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#e2b857]">
                <ShieldAlert className="w-3.5 h-3.5 text-[#e13b5a]" />
                <span>Eluvix Security Consulting &middot; Vigilante SOC + AIeBPF</span>
              </div>

              <h1 className="mt-6 font-display font-bold text-[38px] sm:text-[50px] lg:text-[58px] leading-[1.06] tracking-[0.02em] text-[#f2edd9]">
                Pen-Testing, Threat Hunts &amp; Ring-0 Hardening
              </h1>

              <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.6] text-[#c8c0ac] max-w-3xl">
                Detect what static rules miss — inside the infrastructure you already run. Eluvix
                security consultants partner with existing{' '}
                <span className="text-[#f2edd9] font-medium">Proxmox VE</span>,{' '}
                <span className="text-[#f2edd9] font-medium">TrueNAS</span>,{' '}
                <span className="text-[#f2edd9] font-medium">OPNsense</span>, and{' '}
                <span className="text-[#f2edd9] font-medium">pfSense</span> operators to pen-test
                networks, hunt live threats with 100%-open-source{' '}
                <span className="text-[#e2b857] font-medium">Vigilante</span> and our custom{' '}
                <span className="text-[#28e5ff] font-medium">AIeBPF</span> sequence LLM, and harden
                systems end to end with zero cloud telemetry egress.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="mailto:security@eluvix.com?subject=Eluvix%20Security%20Consulting%20%26%20Threat%20Assessment"
                  className="inline-flex items-center justify-center gap-2 bg-[#e2b857] hover:bg-[#f0cc74] text-[#07070d] font-semibold text-[14px] tracking-[0.02em] px-6 py-3 transition-colors"
                >
                  Schedule a Boundary Threat Hunt
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/docs/vigilante-cyber-ops"
                  className="inline-flex items-center justify-center gap-2 border border-[#28e5ff]/55 bg-[#0b0d17] hover:bg-[#28e5ff]/10 text-[#28e5ff] font-mono text-[12px] uppercase tracking-[0.06em] px-5 py-3 transition-colors"
                >
                  Vigilante SOC Docs
                </Link>
                <a
                  href="https://github.com/DeployCoop/vigilante"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-mono text-[#d4c49a] hover:text-[#28e5ff] underline underline-offset-4 transition-colors"
                >
                  Inspect Open-Source Vigilante
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* 4-Stat Architectural Proof Strip */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#e2b857]/25 bg-[#070810]/95">
              {PROOF_STRIP.map((item) => (
                <div
                  key={item.value}
                  className="p-5 border-r border-b border-[#e2b857]/25 flex flex-col gap-1.5"
                >
                  <div className={`font-mono text-sm font-semibold tracking-[0.08em] ${item.accent}`}>
                    {item.value}
                  </div>
                  <div className="text-xs text-[#9e9684] leading-relaxed">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. BROWNFIELD INFRASTRUCTURE MATRIX */}
        <section className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
          <div className="mb-10 max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e2b857] mb-2">
              Brownfield First &middot; Zero Rip-and-Replace
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-[#f2edd9] tracking-tight">
              First-Class Support for Your Existing Stack
            </h2>
            <p className="text-base text-[#9e9684] mt-3 leading-relaxed">
              You do not have to migrate off your production firewalls, hypervisors, or storage
              arrays to work with us. We assess, hunt, and harden the exact open-source platforms
              already running in your racks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#2a2419]">
            {BROWNFIELD_STACKS.map((stack) => {
              const Icon = stack.icon;
              return (
                <div
                  key={stack.name}
                  className="p-8 border-r border-b border-[#2a2419] bg-[#080a14] flex flex-col gap-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-[#e2b857] shrink-0" />
                      <h3 className="font-display font-bold text-2xl text-[#f2edd9]">
                        {stack.name}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] px-2.5 py-0.5 border border-[#2a2419] bg-[#07070d] text-[#28e5ff] shrink-0">
                      {stack.tag}
                    </span>
                  </div>
                  <ul className="space-y-3 text-sm text-[#c8c0ac] leading-relaxed">
                    {stack.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#e2b857] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. ENGAGEMENT MODES */}
        <section className="border-t border-[#e2b857]/25 bg-[#060811]">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
            <div className="mb-10 max-w-3xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e2b857] mb-2">
                Engagement Modes
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[#f2edd9] tracking-tight">
                Three Ways to Harden Your Perimeter
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#2a2419]">
              {ENGAGEMENT_MODES.map((mode) => (
                <div
                  key={mode.index}
                  className="p-8 border-r border-b border-[#2a2419] bg-[#0b0d17] flex flex-col gap-3"
                >
                  <span className={`font-mono text-xs tracking-[0.16em] ${mode.accent}`}>
                    {mode.index}
                  </span>
                  <h3 className="font-display font-bold text-xl text-[#f2edd9] leading-snug">
                    {mode.title}
                  </h3>
                  <p className="text-sm text-[#9e9684] leading-relaxed">{mode.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. AIeBPF: SEQUENCE MODEL + LOCAL REASONING */}
        <section className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
          <div className="max-w-3xl mb-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#28e5ff] mb-2">
              AIeBPF &middot; Kernel &amp; Wire Sequence LLM
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-[#f2edd9] tracking-tight">
              Sequence Model + Local Reasoning, Not a Cloud Chatbot
            </h2>
            <p className="text-base text-[#9e9684] mt-3 leading-relaxed">
              Userspace text logs (<code className="font-mono text-[#e2b857]">syslog</code>) can be
              silenced or forged after root compromise, and forwarding raw packet or process streams
              to external per-token LLM APIs breaks both sovereignty and budget.{' '}
              <span className="text-[#f2edd9]">AIeBPF</span> scores high-volume Ring-0 kernel and
              network timelines locally inside your boundary and escalates only high-signal behavioral
              chains to Vigilante&apos;s specialist reasoning agents behind{' '}
              <code className="font-mono text-[#28e5ff]">Eluvix Router (:3588)</code> under{' '}
              <code className="font-mono text-[#e13b5a]">x-eluvix-model-ceiling: local-only</code>.
            </p>
          </div>

          <div className="overflow-x-auto border border-[#2a2419]">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#0b0d17] border-b border-[#e2b857]/35 font-mono text-[11px] uppercase tracking-[0.1em]">
                  <th className="p-4 text-[#9e9684] border-r border-[#2a2419]">Capability</th>
                  <th className="p-4 text-[#28e5ff] border-r border-[#2a2419]">
                    AIeBPF + Local Vigilante (:3588)
                  </th>
                  <th className="p-4 text-[#c8c0ac] border-r border-[#2a2419]">
                    Legacy Rule SIEM / NDR
                  </th>
                  <th className="p-4 text-[#c8c0ac]">Cloud Chatbot LLM APIs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2a2419] bg-[#080a14]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.capability}>
                    <td className="p-4 font-mono text-xs text-[#e2b857] border-r border-[#2a2419] align-top whitespace-nowrap">
                      {row.capability}
                    </td>
                    <td className="p-4 text-[#f2edd9] border-r border-[#2a2419] align-top leading-relaxed">
                      {row.aiebpf}
                    </td>
                    <td className="p-4 text-[#9e9684] border-r border-[#2a2419] align-top leading-relaxed">
                      {row.siem}
                    </td>
                    <td className="p-4 text-[#9e9684] align-top leading-relaxed">
                      {row.cloudLlm}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. 4-STAGE PIPELINE + ILLUSTRATIVE FINDING JSON */}
        <section className="border-t border-[#e2b857]/25 bg-[#060811]">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
            <div className="max-w-3xl mb-10">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e2b857] mb-2">
                How AIeBPF Works
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[#f2edd9] tracking-tight">
                From Raw Kernel &amp; Wire Telemetry to an Actable Finding
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 border-t border-l border-[#2a2419]">
                {PIPELINE_STAGES.map((stage) => (
                  <div
                    key={stage.step}
                    className="p-6 border-r border-b border-[#2a2419] bg-[#0b0d17]"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-xs px-2 py-0.5 border border-[#e2b857]/40 bg-[#07070d] text-[#e2b857]">
                        {stage.step}
                      </span>
                      <h3 className="font-display font-bold text-xl text-[#f2edd9]">
                        {stage.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#9e9684] leading-relaxed">{stage.desc}</p>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-6 border border-[#2a2419] bg-[#07070d]">
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[#2a2419] bg-[#0b0d17] font-mono text-[11px]">
                  <span className="flex items-center gap-2 text-[#28e5ff]">
                    <Binary className="w-3.5 h-3.5" />
                    Illustrative Finding Schema (JSON)
                  </span>
                  <span className="text-[#9e9684]">example only &middot; not live telemetry</span>
                </div>
                <pre className="p-5 overflow-x-auto font-mono text-[12px] leading-relaxed text-[#f2edd9]">
                  <code>{SAMPLE_FINDING_JSON}</code>
                </pre>
                <div className="px-4 py-3 border-t border-[#2a2419] bg-[#0b0d17] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[#9e9684]">
                    Backed by{' '}
                    <code className="text-[#e2b857]">ebpf-threat-harvester</code> &amp;{' '}
                    <code className="text-[#28e5ff]">PrivacyGuard</code>
                  </span>
                  <Link
                    href="/docs/threat-harvester"
                    className="text-[#e2b857] hover:text-[#28e5ff] underline underline-offset-4"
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
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e2b857] mb-2">
                DeployCoop/vigilante &middot; Zero Vendor Lock-In
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[#f2edd9] tracking-tight">
                The 100% Open-Source AI SOC You Keep After We Leave
              </h2>
              <p className="text-base text-[#9e9684] mt-3 leading-relaxed">
                Most consultancies leave behind a static PDF and disappear. Eluvix executes hunts
                and hardening inside <span className="text-[#f2edd9]">Vigilante</span> — an
                open-source cyber operations platform your team can keep running on{' '}
                <code className="font-mono text-[#28e5ff]">k3s</code>,{' '}
                <code className="font-mono text-[#28e5ff]">k3d</code>, or{' '}
                <code className="font-mono text-[#28e5ff]">EluvixOS</code> with no license key and
                no call-home telemetry.
              </p>
            </div>
            <a
              href="https://github.com/DeployCoop/vigilante"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-mono text-[#e2b857] hover:text-[#28e5ff] underline underline-offset-4 shrink-0"
            >
              github.com/DeployCoop/vigilante
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#2a2419]">
            <div className="p-7 border-r border-b border-[#2a2419] bg-[#080a14] flex flex-col gap-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[#28e5ff]">
                <Cpu className="w-4 h-4" />
                <span>12 Deployable Security Modules</span>
              </div>
              <p className="text-sm text-[#9e9684] leading-relaxed">
                Orchestrated on local Kubernetes with zero external SaaS requirement:
              </p>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                {VIGILANTE_MODULES.map((mod) => (
                  <span
                    key={mod}
                    className="px-2 py-0.5 border border-[#2a2419] bg-[#07070d] text-[#f2edd9]"
                  >
                    {mod}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-7 border-r border-b border-[#2a2419] bg-[#080a14] flex flex-col gap-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[#e2b857]">
                <Terminal className="w-4 h-4" />
                <span>78 MCP Tools &amp; Playbooks</span>
              </div>
              <p className="text-sm text-[#9e9684] leading-relaxed">
                Full operational parity across the Next.js Web Operations Portal, the React Ink
                terminal UI (<code className="font-mono text-[#28e5ff]">vigilante</code>), and a
                78-tool stdio MCP server — spanning Sigma/OpenSearch correlation, PCAP forensics, and
                exploitation triage workbenches.
              </p>
            </div>

            <div className="p-7 border-r border-b border-[#2a2419] bg-[#080a14] flex flex-col gap-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[#e13b5a]">
                <Lock className="w-4 h-4" />
                <span>Human-Earned Autonomy</span>
              </div>
              <p className="text-sm text-[#9e9684] leading-relaxed">
                CASL RBAC/ABAC scoped from <code className="font-mono text-[#f2edd9]">owner</code>{' '}
                to <code className="font-mono text-[#f2edd9]">viewer</code>, Merkle-sealed audit
                trails, RFC 3161 evidence packs, and Passkey / WatchTalk human-approval gates before
                any containment action executes.
              </p>
            </div>
          </div>

          {/* Self-Hosted Quick Start */}
          <div className="mt-8 border border-[#2a2419] bg-[#0b0d17]">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[#2a2419] font-mono text-[11px]">
              <span className="text-[#e2b857] uppercase tracking-[0.1em]">
                Self-Hosted Vigilante Quick Start
              </span>
              <span className="text-[#9e9684]">
                Works with Ollama / vLLM &amp; Eluvix Router (:3588) &middot; No cloud API key
                required
              </span>
            </div>
            <pre className="p-5 overflow-x-auto font-mono text-[12px] leading-relaxed text-[#28e5ff]">
              <code>{`git clone https://github.com/DeployCoop/vigilante.git
cd vigilante && pnpm install
node apps/ink/bin/vigilante.js doctor
# Pair with local Ollama/vLLM or Eluvix Router at http://127.0.0.1:3588`}</code>
            </pre>
          </div>
        </section>

        {/* 7. ANATOMY OF AN ENGAGEMENT */}
        <section className="border-t border-[#e2b857]/25 bg-[#060811]">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
            <div className="max-w-3xl mb-10">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e2b857] mb-2">
                Anatomy of an Engagement
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[#f2edd9] tracking-tight">
                From Boundary Tap to Signed Evidence
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 border-t border-l border-[#2a2419]">
              {ENGAGEMENT_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-6 border-r border-b border-[#2a2419] bg-[#0b0d17] flex flex-col gap-2.5"
                >
                  <div className="font-mono text-xs text-[#28e5ff] tracking-[0.14em]">
                    {item.step}
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#f2edd9] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#9e9684] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. CLOSING CTA BAND */}
        <section className="pcb-ground border-t border-[#e2b857]/25">
          <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20 text-center">
            <div className="max-w-3xl mx-auto">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e2b857] mb-3">
                Zero Cloud Egress &middot; Zero Rip-and-Replace
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[#f2edd9] tracking-tight">
                See What Your Current Rules Miss — Inside Your Own Rack
              </h2>
              <p className="mt-4 text-base text-[#c8c0ac] leading-relaxed">
                Running Proxmox VE, TrueNAS, OPNsense, or pfSense and want an honest adversarial
                assessment paired with practical hardening? Talk directly with the engineers who
                build Vigilante, AIeBPF, and EluvixOS.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="mailto:security@eluvix.com?subject=Eluvix%20Security%20Consulting%20%26%20Threat%20Assessment"
                  className="inline-flex items-center justify-center gap-2 bg-[#e2b857] hover:bg-[#f0cc74] text-[#07070d] font-semibold text-[14px] px-7 py-3 transition-colors"
                >
                  Email security@eluvix.com
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/docs/vigilante-cyber-ops"
                  className="border border-[#2a2419] bg-[#0b0d17] hover:border-[#28e5ff] text-[#f2edd9] hover:text-[#28e5ff] font-mono text-xs uppercase tracking-[0.06em] px-4 py-3 transition-colors"
                >
                  Vigilante Docs
                </Link>
                <Link
                  href="/docs/ghost-in-the-ring-rootkits"
                  className="border border-[#2a2419] bg-[#0b0d17] hover:border-[#28e5ff] text-[#f2edd9] hover:text-[#28e5ff] font-mono text-xs uppercase tracking-[0.06em] px-4 py-3 transition-colors"
                >
                  Ring-0 BPF-LSM Guide
                </Link>
                <Link
                  href="/docs/migration"
                  className="border border-[#2a2419] bg-[#0b0d17] hover:border-[#e2b857] text-[#f2edd9] hover:text-[#e2b857] font-mono text-xs uppercase tracking-[0.06em] px-4 py-3 transition-colors"
                >
                  Migration &amp; Interop Docs
                </Link>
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
              <Link href="/os" className="hover:text-[#28e5ff] transition-colors">
                EluvixOS
              </Link>
              <Link href="/security" className="text-[#e2b857] hover:text-[#28e5ff] transition-colors">
                Consulting
              </Link>
              <Link href="/docs" className="hover:text-[#28e5ff] transition-colors">
                Docs
              </Link>
              <Link href="/releases" className="hover:text-[#28e5ff] transition-colors">
                Releases
              </Link>
              <a
                href="https://github.com/DeployCoop/vigilante"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#e2b857] transition-colors"
              >
                Vigilante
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
            <span>eluvix.com/security</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
