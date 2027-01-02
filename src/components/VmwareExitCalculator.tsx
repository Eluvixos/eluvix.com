'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  Check,
  Copy,
  HardDrive,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import {
  CommercialActionModal,
  type CommercialMode,
  type CommercialSku,
} from './CommercialActionModal';

const EOGS_TARGET_MS = Date.parse('2027-10-11T00:00:00Z');

const AUDIT_SKU: CommercialSku = {
  sku: 'svc-vmware-exit-audit',
  name: 'VMware vSphere 8 Exit Readiness Audit',
  priceLabel: '$1,500',
  unitPriceCents: 150000,
  billingLabel: 'fixed-scope · 2 days · 100% credited to Exit Sprint',
  description:
    '2-day vSphere 8 inventory, storage/VLAN dependency mapping, Broadcom renewal delta review, and Proxmox VE + Permafrost pilot readiness brief.',
  includedNote: '100% credited toward the $14,500 2-Week Exit Sprint',
  category: 'security',
  depositAllowed: false,
};

const SPRINT_SKU: CommercialSku = {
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

type StageId = 'inventory' | 'cutover' | 'verify';

const CUTOVER_STAGES: Record<
  StageId,
  {
    step: string;
    label: string;
    title: string;
    summary: string;
    command: string;
  }
> = {
  inventory: {
    step: 'STAGE 01',
    label: 'vSphere 8 Inventory',
    title: 'Export VM, datastore, VLAN & snapshot topology before touching production',
    summary:
      'Enumerate ESXi host cores, Thin/Thick VMDKs, distributed port groups, and Veeam/backup dependencies. Identify quick-win wave-1 workloads with zero downtime risk.',
    command: `# Read-only vSphere 8 inventory capture (reference workflow)
govc find / -type m | xargs -r govc vm.info -json > vsphere-wave-inventory.json

# Summarize total vCPU, RAM, provisioned TB & core-licensing exposure
jq '{
  vms: length,
  vcpu: (map(.virtualMachine.config.hardware.numCPU) | add),
  ram_gb: ((map(.virtualMachine.config.hardware.memoryMB) | add) / 1024 | floor)
}' vsphere-wave-inventory.json

# Sample reference output:
# { "vms": 68, "vcpu": 312, "ram_gb": 1024 }
# Wave-1 candidates identified: 14 stateless/app VMs (low-risk pilot)`,
  },
  cutover: {
    step: 'STAGE 02',
    label: 'Live Block-Stream Cutover',
    title: 'Import VMs directly into Proxmox VE / KVM with VirtIO & VLAN parity',
    summary:
      'Use Proxmox VE native ESXi storage import or staged block-level replication to move pilot workloads onto OpenZFS/Ceph storage while keeping source vSphere VMs intact for instant rollback.',
    command: `# Proxmox VE native ESXi import (reference command — source VM stays untouched)
pvesm add esxi vsphere-src \\
  --server vcenter.corp.internal \\
  --username 'readonly-migrator@vsphere.local' \\
  --password '<SCOPED_RO_SECRET>' \\
  --skip-cert-verification 0

# Stream VMDK directly to local OpenZFS pool as sparse VirtIO disk
qm create 210 --name app-pilot-01 --memory 16384 --cores 4 --scsihw virtio-scsi-single \\
  --net0 virtio,bridge=vmbr0,tag=40
qm disk import 210 vsphere-src:ha-datacenter/datastore1/app-pilot-01/app-pilot-01.vmdk tank-vms
qm set 210 --scsi0 tank-vms:vm-210-disk-0,discard=on,ssd=1 --boot order=scsi0`,
  },
  verify: {
    step: 'STAGE 03',
    label: 'Permafrost :8007 & :8333 Proof',
    title: 'Verify append-only PBS ingestion & SigV4 HTTP 403 WORM immutability',
    summary:
      'Attach the migrated Proxmox VE cluster to Permafrost using an append-only token and confirm live S3 COMPLIANCE Object-Lock refuses deletion before sealing Day-0.',
    command: `# 1. Attach append-only Proxmox Backup Server (:8007)
pvesm add pbs permafrost-vault \\
  --server permafrost.corp.internal \\
  --datastore vault \\
  --username 'pve-writer@pbs!ingest' \\
  --password '<DAY0_SEALED_PBS_SECRET>' \\
  --fingerprint '<LEAF_SHA256_FINGERPRINT>'

# 2. Verify live SeaweedFS S3 Object Lock (:8333) refuses DeleteObject
curl -si -X DELETE "https://permafrost.corp.internal:8333/backups/probe-worm.bin" \\
  --aws-sigv4 "aws:amz:us-east-1:s3" -u "<WRITER_KEY>:<WRITER_SECRET>"
# Expected: HTTP/1.1 403 Forbidden (AccessDenied: Object Lock COMPLIANCE active)

# 3. Confirm daily kernel OpenZFS hold
zfs holds -r vaultdata/pbs | head -n 5
# vaultdata/pbs@vault-worm-2027-01-02   eluvixos_worm   2027-01-02 03:00`,
  },
};

function formatUsd(amount: number): string {
  return '$' + Math.round(amount).toLocaleString('en-US');
}

function getCountdownParts(nowMs: number) {
  const diff = Math.max(0, EOGS_TARGET_MS - nowMs);
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, expired: diff === 0 };
}

export function VmwareExitCalculator() {
  const [hosts, setHosts] = useState(4);
  const [coresPerHost, setCoresPerHost] = useState(32);
  const [protectedTb, setProtectedTb] = useState(30);
  const [broadcomPerCoreYr, setBroadcomPerCoreYr] = useState(350);
  const [activeStage, setActiveStage] = useState<StageId>('inventory');
  const [copiedStage, setCopiedStage] = useState(false);

  const [countdown, setCountdown] = useState<ReturnType<typeof getCountdownParts> | null>(null);
  const [modalSku, setModalSku] = useState<CommercialSku | null>(null);
  const [modalMode, setModalMode] = useState<CommercialMode>('checkout');

  useEffect(() => {
    setCountdown(getCountdownParts(Date.now()));
    const id = window.setInterval(() => {
      setCountdown(getCountdownParts(Date.now()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const calc = useMemo(() => {
    // Broadcom VCF enforces a minimum of 16 cores per CPU (typical dual-socket = 32 cores/host min)
    const billableCoresPerHost = Math.max(16, coresPerHost);
    const totalCores = hosts * billableCoresPerHost;
    const broadcomAnnual = totalCores * broadcomPerCoreYr;
    const broadcom3Yr = broadcomAnnual * 3;

    // Proxmox VE + Permafrost Pod 3-Year Model (transparent list pricing):
    // - One-time 2-Week Exit Sprint: $14,500
    // - Proxmox VE Basic/Standard community-or-standard support allowance: $115/socket/yr (2 sockets/host -> $230/host/yr)
    const proxmoxSupport3Yr = hosts * 2 * 115 * 3;
    // - Permafrost hardware pod sizing:
    //   <= 32 TB -> 1U-32TB ($4,999), <= 96 TB -> 2U-96TB ($8,999 incl Y1 Assurance), > 96 TB -> 2U-192TB ($14,999 incl Y1 Assurance)
    const permafrostHw =
      protectedTb <= 32 ? 4999 : protectedTb <= 96 ? 8999 : 14999;
    const includesY1Assurance = protectedTb > 32;
    const assuranceYears = includesY1Assurance ? 2 : 3;
    const assurance3Yr = assuranceYears * 2400;
    const exitSprint = 14500;

    const eluvix3Yr = exitSprint + proxmoxSupport3Yr + permafrostHw + assurance3Yr;
    const savings3Yr = broadcom3Yr - eluvix3Yr;
    const savingsPct = broadcom3Yr > 0 ? Math.round((savings3Yr / broadcom3Yr) * 100) : 0;

    return {
      totalCores,
      broadcomAnnual,
      broadcom3Yr,
      proxmoxSupport3Yr,
      permafrostHw,
      includesY1Assurance,
      assurance3Yr,
      exitSprint,
      eluvix3Yr,
      savings3Yr,
      savingsPct,
    };
  }, [hosts, coresPerHost, protectedTb, broadcomPerCoreYr]);

  const stage = CUTOVER_STAGES[activeStage];

  function openModal(sku: CommercialSku, mode: CommercialMode) {
    setModalSku(sku);
    setModalMode(mode);
  }

  function handleCopyStage() {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(stage.command).then(() => {
        setCopiedStage(true);
        setTimeout(() => setCopiedStage(false), 1800);
      });
    }
  }

  return (
    <section className="border-t border-b border-[var(--theme-gold-border)] bg-[var(--theme-bg-alt)]">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-16 space-y-14">
        {/* Countdown Banner */}
        <div className="border border-[var(--theme-crimson)]/50 bg-[var(--theme-surface)] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--theme-crimson)]">
              <CalendarClock className="w-4 h-4" />
              <span>VMware vSphere 8 End of General Support (EoGS) &middot; October 11, 2027</span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--theme-text)]">
              Countdown to Broadcom vSphere 8 EoGS
            </h2>
            <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">
              Plan your migration wave on your own schedule instead of signing an emergency
              multi-year Broadcom core-tax renewal under deadline pressure.
            </p>
          </div>

          <div
            className="grid grid-cols-4 gap-2 sm:gap-3 shrink-0 font-mono"
            aria-label="Countdown to October 11, 2027 VMware vSphere 8 EoGS"
          >
            {[
              { label: 'DAYS', value: countdown ? String(countdown.days) : '---' },
              { label: 'HRS', value: countdown ? String(countdown.hours).padStart(2, '0') : '--' },
              { label: 'MIN', value: countdown ? String(countdown.minutes).padStart(2, '0') : '--' },
              { label: 'SEC', value: countdown ? String(countdown.seconds).padStart(2, '0') : '--' },
            ].map((item) => (
              <div
                key={item.label}
                className="border border-[var(--theme-gold-border)] bg-[var(--theme-bg)] px-3 sm:px-4 py-3 text-center min-w-[68px]"
              >
                <div className="text-xl sm:text-2xl font-bold text-[var(--theme-gold)] tabular-nums">
                  {item.value}
                </div>
                <div className="text-[10px] tracking-[0.14em] text-[var(--theme-text-muted)] mt-0.5">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Calculator + $1,500 Audit Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 border border-[var(--theme-border)] bg-[var(--theme-card)] p-6 sm:p-8 space-y-6">
            <div className="space-y-1.5">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--theme-cyan)]">
                Interactive 3-Year Savings Estimator &middot; Transparent List-Price Formula
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[var(--theme-text)]">
                Broadcom Renewal vs. Proxmox VE + Permafrost Pod
              </h3>
            </div>

            {/* Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <label className="space-y-2 block">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[var(--theme-text-secondary)]">
                    <Server className="w-3.5 h-3.5 text-[var(--theme-gold)]" />
                    ESXi / Proxmox Hosts
                  </span>
                  <span className="text-[var(--theme-gold)] font-bold">{hosts} hosts</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={24}
                  step={1}
                  value={hosts}
                  onChange={(e) => setHosts(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </label>

              <label className="space-y-2 block">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[var(--theme-text-secondary)]">
                    <Server className="w-3.5 h-3.5 text-[var(--theme-cyan)]" />
                    Physical Cores / Host
                  </span>
                  <span className="text-[var(--theme-cyan)] font-bold">{coresPerHost} cores</span>
                </div>
                <input
                  type="range"
                  min={16}
                  max={128}
                  step={8}
                  value={coresPerHost}
                  onChange={(e) => setCoresPerHost(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </label>

              <label className="space-y-2 block">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[var(--theme-text-secondary)]">
                    <HardDrive className="w-3.5 h-3.5 text-[var(--theme-cyan)]" />
                    Protected Backup Capacity
                  </span>
                  <span className="text-[var(--theme-cyan)] font-bold">{protectedTb} TB</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={180}
                  step={5}
                  value={protectedTb}
                  onChange={(e) => setProtectedTb(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </label>

              <label className="space-y-2 block">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[var(--theme-text-secondary)]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[var(--theme-crimson)]" />
                    Broadcom VCF / Core / Yr
                  </span>
                  <span className="text-[var(--theme-crimson)] font-bold">${broadcomPerCoreYr}/core</span>
                </div>
                <input
                  type="range"
                  min={150}
                  max={450}
                  step={25}
                  value={broadcomPerCoreYr}
                  onChange={(e) => setBroadcomPerCoreYr(Number(e.target.value))}
                  className="w-full accent-rose-400 cursor-pointer"
                />
              </label>
            </div>

            {/* Results */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 border border-[var(--theme-border)] bg-[var(--theme-surface)]">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--theme-text-muted)]">
                  Estimated Broadcom 3-Yr
                </div>
                <div className="font-display font-bold text-2xl text-[var(--theme-crimson)] mt-1 tabular-nums">
                  {formatUsd(calc.broadcom3Yr)}
                </div>
                <div className="font-mono text-[11px] text-[var(--theme-text-muted)] mt-1">
                  {calc.totalCores} cores &times; ${broadcomPerCoreYr}/yr &times; 3
                </div>
              </div>

              <div className="p-4 border border-[var(--theme-cyan)]/50 bg-[var(--theme-surface)]">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--theme-cyan)]">
                  Proxmox + Permafrost 3-Yr
                </div>
                <div className="font-display font-bold text-2xl text-[var(--theme-text)] mt-1 tabular-nums">
                  {formatUsd(calc.eluvix3Yr)}
                </div>
                <div className="font-mono text-[11px] text-[var(--theme-text-muted)] mt-1">
                  Sprint + HW + Support + Assurance
                </div>
              </div>

              <div className="p-4 border border-[var(--theme-gold)] bg-[var(--theme-bg)]">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--theme-gold)]">
                  Est. 3-Yr Net Savings
                </div>
                <div className="font-display font-extrabold text-2xl text-emerald-400 mt-1 tabular-nums">
                  {calc.savings3Yr >= 0 ? formatUsd(calc.savings3Yr) : `-${formatUsd(Math.abs(calc.savings3Yr))}`}
                </div>
                <div className="font-mono text-[11px] text-[var(--theme-text-secondary)] mt-1">
                  {calc.savings3Yr >= 0 ? `${calc.savingsPct}% lower 3-yr spend` : 'Adjust slider range'}
                </div>
              </div>
            </div>

            <div className="p-3.5 border border-[var(--theme-border)] bg-[var(--theme-bg)] font-mono text-[11px] text-[var(--theme-text-muted)] leading-relaxed">
              <strong className="text-[var(--theme-text)]">Formula Notes (illustrative estimate):</strong>{' '}
              Broadcom = {calc.totalCores} billable cores (min 16/host) &times; ${broadcomPerCoreYr}/core/yr &times; 3 yrs ({formatUsd(calc.broadcomAnnual)}/yr).{' '}
              Proxmox + Permafrost = {formatUsd(calc.exitSprint)} Exit Sprint + {formatUsd(calc.permafrostHw)} Permafrost HW ({protectedTb <= 32 ? '1U-32TB' : protectedTb <= 96 ? '2U-96TB' : '2U-192TB'}) + {formatUsd(calc.assurance3Yr)} Assurance ({calc.includesY1Assurance ? 'Y2–Y3; Y1 included' : 'Y1–Y3'}) + {formatUsd(calc.proxmoxSupport3Yr)} Proxmox VE Basic support ($115/socket/yr assumption, 2 sockets/host). Excludes optional offsite Cloud BaaS.
            </div>
          </div>

          {/* $1,500 Exit Readiness Audit Card */}
          <div className="lg:col-span-4 border border-[var(--theme-cyan)] bg-[var(--theme-card)] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--theme-cyan)]">
                  Low-Risk Entry &middot; svc-vmware-exit-audit
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                  100% Credited
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl text-[var(--theme-text)] leading-snug">
                VMware vSphere 8 Exit Readiness Audit
              </h3>
              <div className="flex items-baseline gap-2">
                <span className="font-display font-extrabold text-4xl text-[var(--theme-gold)]">
                  $1,500
                </span>
                <span className="font-mono text-xs text-[var(--theme-text-muted)]">
                  2-day engagement
                </span>
              </div>
              <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">
                Validate workload compatibility, storage/VLAN dependencies, and exact Broadcom
                renewal savings before committing to a full migration sprint.{' '}
                <strong className="text-[var(--theme-text)]">
                  100% ($1,500) is credited
                </strong>{' '}
                toward the $14,500 2-Week Exit Sprint if initiated within 60 days.
              </p>
              <ul className="space-y-2 text-xs text-[var(--theme-text)] pt-1">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[var(--theme-cyan)] shrink-0 mt-0.5" />
                  <span>Read-only vSphere 8 inventory &amp; wave-1 risk classification</span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[var(--theme-cyan)] shrink-0 mt-0.5" />
                  <span>Permafrost WORM sizing &amp; clean-room DR restore plan</span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[var(--theme-cyan)] shrink-0 mt-0.5" />
                  <span>Executive CFO/CIO 3-year Broadcom vs. Proxmox delta brief</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-[var(--theme-border)]">
              <button
                type="button"
                onClick={() => openModal(AUDIT_SKU, 'checkout')}
                className="w-full inline-flex items-center justify-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-xs px-5 py-3 transition-colors cursor-pointer"
              >
                <span>Book Readiness Audit ($1,500)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => openModal(AUDIT_SKU, 'quote')}
                className="w-full inline-flex items-center justify-center gap-2 border border-[var(--theme-cyan)]/55 bg-[var(--theme-surface)] hover:border-[var(--theme-cyan)] text-[var(--theme-cyan)] font-mono text-xs px-4 py-2.5 transition-colors cursor-pointer"
              >
                Formal Quote / Net-30 PO
              </button>
              <button
                type="button"
                onClick={() => openModal(SPRINT_SKU, 'checkout')}
                className="w-full py-1 font-mono text-[11px] text-[var(--theme-text-muted)] hover:text-[var(--theme-gold)] underline underline-offset-4 cursor-pointer"
              >
                Or jump straight to $14,500 2-Week Exit Sprint &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* 3-Stage Verifiable Cutover Terminal Walkthrough */}
        <div className="space-y-5">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--theme-gold)]">
              3-Stage Verifiable Cutover Terminal Walkthrough &middot; Reference Workflow
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-[var(--theme-text)] mt-1">
              From vSphere 8 Inventory to Verified WORM Recovery
            </h3>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Cutover stages">
            {(Object.keys(CUTOVER_STAGES) as StageId[]).map((id) => {
              const s = CUTOVER_STAGES[id];
              const active = activeStage === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveStage(id)}
                  className={`px-4 py-2.5 font-mono text-xs border transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--theme-gold)] bg-[var(--theme-card)] text-[var(--theme-gold)] font-semibold'
                      : 'border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text-secondary)] hover:border-[var(--theme-cyan)]'
                  }`}
                >
                  <span className="opacity-70 mr-2">{s.step}</span>
                  <span>{s.label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--theme-border)] bg-[var(--theme-card)]">
            <div className="lg:col-span-4 p-6 border-b lg:border-b-0 lg:border-r border-[var(--theme-border)] space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-widest text-[var(--theme-cyan)]">
                {stage.step} &middot; {stage.label}
              </div>
              <h4 className="font-display font-bold text-xl text-[var(--theme-text)] leading-snug">
                {stage.title}
              </h4>
              <p className="text-sm text-[var(--theme-text-muted)] leading-relaxed">
                {stage.summary}
              </p>
            </div>
            <div className="lg:col-span-8 bg-[var(--theme-bg)] p-5 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between border-b border-[var(--theme-border)] pb-2.5">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--theme-text-muted)]">
                  <Terminal className="w-4 h-4 text-[var(--theme-gold)]" />
                  <span>{stage.label} &mdash; Reference Commands</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyStage}
                  className="inline-flex items-center gap-1.5 px-3 py-1 border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-cyan)] font-mono text-[11px] text-[var(--theme-text-secondary)] hover:text-[var(--theme-cyan)] cursor-pointer transition-colors"
                >
                  {copiedStage ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="font-mono text-xs text-[var(--theme-text)] overflow-x-auto leading-relaxed whitespace-pre-wrap">
                {stage.command}
              </pre>
            </div>
          </div>
        </div>
      </div>

      <CommercialActionModal
        open={Boolean(modalSku)}
        onClose={() => setModalSku(null)}
        sku={modalSku}
        initialMode={modalMode}
      />
    </section>
  );
}
