'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  Check,
  Copy,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import type { CommercialMode, CommercialSku } from './CommercialActionModal';

type ApplianceSkuId = 'edge_mini' | '1u_32' | '2u_96' | '2u_192' | 'byo';
type VeeamTierId = 'foundation' | 'advanced';
type DiyCloudId = 'b2_overdrive' | 'aws_s3_ia';

interface PresetConfig {
  id: string;
  label: string;
  tb: number;
  vms: number;
  sites: number;
  drillsPerYr: number;
  appliance: ApplianceSkuId;
  includeAssurance: boolean;
  includeCloudVault: boolean;
}

const PRESETS: PresetConfig[] = [
  {
    id: 'edge_20',
    label: '20 TB Edge (1 Site)',
    tb: 20,
    vms: 25,
    sites: 1,
    drillsPerYr: 1,
    appliance: 'edge_mini',
    includeAssurance: true,
    includeCloudVault: true,
  },
  {
    id: 'ref_50_1s',
    label: '50 TB Reference (1 Site)',
    tb: 50,
    vms: 60,
    sites: 1,
    drillsPerYr: 1,
    appliance: '2u_96',
    includeAssurance: true,
    includeCloudVault: true,
  },
  {
    id: 'mid_50_2s',
    label: '50 TB Dual-Site (2 Sites)',
    tb: 50,
    vms: 60,
    sites: 2,
    drillsPerYr: 2,
    appliance: '2u_96',
    includeAssurance: true,
    includeCloudVault: true,
  },
  {
    id: 'dc_150_3s',
    label: '150 TB Regional DC (3 Sites)',
    tb: 150,
    vms: 150,
    sites: 3,
    drillsPerYr: 2,
    appliance: '2u_192',
    includeAssurance: true,
    includeCloudVault: true,
  },
  {
    id: 'msp_300_6s',
    label: '300 TB MSP Fleet (6 Sites)',
    tb: 300,
    vms: 350,
    sites: 6,
    drillsPerYr: 2,
    appliance: '2u_192',
    includeAssurance: true,
    includeCloudVault: true,
  },
];

const APPLIANCE_PRICES: Record<
  ApplianceSkuId,
  { label: string; unitPrice: number; includesYear1Assurance?: boolean }
> = {
  edge_mini: { label: 'Edge Mini ($1,499 / site)', unitPrice: 1499 },
  '1u_32': { label: '1U-32TB ($4,999 / site)', unitPrice: 4999 },
  '2u_96': {
    label: '2U-96TB ($8,999 / site · incl. Y1 Assurance)',
    unitPrice: 8999,
    includesYear1Assurance: true,
  },
  '2u_192': {
    label: '2U-192TB ($14,999 / site · incl. Y1 Assurance)',
    unitPrice: 14999,
    includesYear1Assurance: true,
  },
  byo: { label: 'BYO Server · Free eluvixos-vault.deb ($0)', unitPrice: 0 },
};

function fmtUsd(n: number): string {
  return '$' + Math.round(n).toLocaleString('en-US');
}

function estimateOotbiPerSitePrice(tbPerSite: number): number {
  if (tbPerSite <= 64) return 15000;
  if (tbPerSite <= 128) return 26000;
  return Math.ceil(tbPerSite / 192) * 42000;
}

export function PermafrostTcoCalculator({
  onRequestQuote,
}: {
  onRequestQuote?: (sku: CommercialSku, mode?: CommercialMode) => void;
}) {
  const [activePreset, setActivePreset] = useState<string>('ref_50_1s');
  const [tb, setTb] = useState<number>(50);
  const [vms, setVms] = useState<number>(60);
  const [sites, setSites] = useState<number>(1);
  const [drillsPerYr, setDrillsPerYr] = useState<number>(1);
  const [appliance, setAppliance] = useState<ApplianceSkuId>('2u_96');
  const [includeAssurance, setIncludeAssurance] = useState<boolean>(true);
  const [includeCloudVault, setIncludeCloudVault] = useState<boolean>(true);
  const [veeamTier, setVeeamTier] = useState<VeeamTierId>('foundation');
  const [diyCloud, setDiyCloud] = useState<DiyCloudId>('b2_overdrive');
  const [copiedQuote, setCopiedQuote] = useState<boolean>(false);

  const applyPreset = (p: PresetConfig) => {
    setActivePreset(p.id);
    setTb(p.tb);
    setVms(p.vms);
    setSites(p.sites);
    setDrillsPerYr(p.drillsPerYr);
    setAppliance(p.appliance);
    setIncludeAssurance(p.includeAssurance);
    setIncludeCloudVault(p.includeCloudVault);
  };

  const model = useMemo(() => {
    const months = 36;
    const years = 3;
    const tbPerSite = tb / Math.max(1, sites);

    // 1. Eluvix Permafrost Hybrid BaaS (100% public retail pricing)
    const applianceMeta = APPLIANCE_PRICES[appliance];
    const eluvixHw = sites * applianceMeta.unitPrice;
    const billedAssuranceYears = applianceMeta.includesYear1Assurance ? years - 1 : years;
    const eluvixSw = includeAssurance ? sites * 2400 * billedAssuranceYears : 0;
    const cloudRate = tb >= 20 ? 6.0 : 8.0; // Founding cohort $8/TB/mo; MSP wholesale $6/TB/mo (20+ TB)
    const eluvixCloud = includeCloudVault ? tb * cloudRate * months : 0; // $0 egress, $0 API
    const eluvixTotal = eluvixHw + eluvixSw + eluvixCloud;

    // 2. Veeam Data Cloud Vault + Veeam 10-Workload Packs + Object First (Ootbi)
    const veeamPacks = Math.ceil(vms / 10);
    const veeamPackAnnual = veeamTier === 'foundation' ? 1550 : 2275;
    const veeamVaultMonthly = veeamTier === 'foundation' ? 14.0 : 24.0;
    const veeamHw = appliance === 'byo' ? 0 : sites * estimateOotbiPerSitePrice(tbPerSite);
    const veeamSw = veeamPacks * veeamPackAnnual * years;
    const veeamCloud = includeCloudVault ? tb * veeamVaultMonthly * months : 0;
    const veeamTotal = veeamHw + veeamSw + veeamCloud;

    // 3. Rubrik Security Cloud Foundation ($130/BETB/mo) + Rubrik Cloud Vault ($20/BETB/mo)
    const rubrikHw = 0; // Subscription-bundled / customer-supplied hardware
    const rubrikSw = tb * 130.0 * months;
    const rubrikCloud = includeCloudVault ? tb * 20.0 * months : 0;
    const rubrikTotal = rubrikHw + rubrikSw + rubrikCloud;

    // 4. DIY Cloud Object Lock + Standalone PBS Enterprise (~$590/site/yr) + Commodity Server
    const diyHw = appliance === 'byo' ? 0 : sites * 2200;
    const diySw = sites * 590 * years;
    const diyCloudStorage = includeCloudVault
      ? tb * (diyCloud === 'b2_overdrive' ? 15.0 : 12.5) * months
      : 0;
    const diyEgress =
      includeCloudVault && diyCloud === 'aws_s3_ia' ? tb * drillsPerYr * years * 90.0 : 0;
    const diyCloudTotal = diyCloudStorage + diyEgress;
    const diyTotal = diyHw + diySw + diyCloudTotal;

    const veeamSavings = Math.max(0, veeamTotal - eluvixTotal);
    const veeamSavingsPct = veeamTotal > 0 ? (veeamSavings / veeamTotal) * 100 : 0;
    const rubrikSavings = Math.max(0, rubrikTotal - eluvixTotal);
    const rubrikSavingsPct = rubrikTotal > 0 ? (rubrikSavings / rubrikTotal) * 100 : 0;
    const effectivePerTbMo = tb > 0 ? eluvixTotal / (tb * months) : 0;

    const rows = [
      {
        id: 'eluvix',
        name: 'Eluvix Permafrost Hybrid BaaS',
        subtitle: `Native Proxmox :8007 + S3 COMPLIANCE :8333 · $0 egress (${drillsPerYr * 3} full DR drills)`,
        hw: eluvixHw,
        sw: eluvixSw,
        cloud: eluvixCloud,
        total: eluvixTotal,
        highlight: true,
      },
      {
        id: 'diy',
        name:
          diyCloud === 'b2_overdrive'
            ? 'DIY Backblaze B2 Overdrive + PBS Enterprise'
            : 'DIY AWS S3 Standard-IA + PBS Enterprise',
        subtitle:
          diyCloud === 'b2_overdrive'
            ? '$15/TB/mo B2 Overdrive + standalone PBS subscription (no unified S3+PBS WORM ratchet)'
            : `$12.50/TB/mo S3-IA + $90/TB egress across ${drillsPerYr * 3} full DR restore drills`,
        hw: diyHw,
        sw: diySw,
        cloud: diyCloudTotal,
        total: diyTotal,
        highlight: false,
      },
      {
        id: 'veeam',
        name: `Veeam Vault (${veeamTier === 'foundation' ? 'Foundation' : 'Advanced'}) + ${
          appliance === 'byo' ? 'BYO Linux' : 'Object First Ootbi'
        }`,
        subtitle: `${veeamPacks}x 10-workload packs ($${veeamPackAnnual.toLocaleString('en-US')}/pack/yr) + $${veeamVaultMonthly}/TB/mo Vault`,
        hw: veeamHw,
        sw: veeamSw,
        cloud: veeamCloud,
        total: veeamTotal,
        highlight: false,
      },
      {
        id: 'rubrik',
        name: 'Rubrik Security Cloud + Rubrik Cloud Vault',
        subtitle: '$130/BETB/mo RSC Foundation + $20/BETB/mo RCV 3-year enterprise commitment',
        hw: rubrikHw,
        sw: rubrikSw,
        cloud: rubrikCloud,
        total: rubrikTotal,
        highlight: false,
      },
    ];

    const maxTotal = Math.max(...rows.map((r) => r.total), 1);

    return {
      eluvixHw,
      eluvixSw,
      eluvixCloud,
      eluvixTotal,
      veeamTotal,
      veeamSavings,
      veeamSavingsPct,
      rubrikTotal,
      rubrikSavings,
      rubrikSavingsPct,
      effectivePerTbMo,
      rows,
      maxTotal,
    };
  }, [tb, vms, sites, drillsPerYr, appliance, includeAssurance, includeCloudVault, veeamTier, diyCloud]);

  const handleCopyQuote = () => {
    const summary = [
      `Eluvix Permafrost 3-Year BaaS TCO Estimate (${tb} TB WORM · ${vms} VMs · ${sites} ${sites === 1 ? 'Site' : 'Sites'})`,
      `- Local WORM Hardware (${APPLIANCE_PRICES[appliance].label}): ${fmtUsd(model.eluvixHw)}`,
      `- 3-Yr Managed DR Assurance (${includeAssurance ? '$2,400/site/yr' : 'Self-managed'}): ${fmtUsd(model.eluvixSw)}`,
      `- 3-Yr Offsite Cloud Vault (${includeCloudVault ? '$9.00/TB/mo · $0 egress' : 'On-prem only'}): ${fmtUsd(model.eluvixCloud)}`,
      `- Eluvix 3-Yr All-In TCO: ${fmtUsd(model.eluvixTotal)} ($${model.effectivePerTbMo.toFixed(2)}/TB/mo effective)`,
      `- 3-Yr Savings vs. Veeam + Ootbi (${fmtUsd(model.veeamTotal)}): ${fmtUsd(model.veeamSavings)} (${model.veeamSavingsPct.toFixed(1)}%)`,
      `- 3-Yr Savings vs. Rubrik RSC + RCV (${fmtUsd(model.rubrikTotal)}): ${fmtUsd(model.rubrikSavings)} (${model.rubrikSavingsPct.toFixed(1)}%)`,
      `Configure at https://eluvix.com/permafrost`,
    ].join('\n');

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summary);
      } else {
        const ta = document.createElement('textarea');
        ta.value = summary;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedQuote(true);
      setTimeout(() => setCopiedQuote(false), 2200);
    } catch {
      // Ignore clipboard failures in restricted browser contexts
    }
  };

  return (
    <div
      id="tco-calculator"
      className="border border-[var(--theme-gold-border)] bg-[var(--theme-card)] p-6 md:p-8 space-y-8"
    >
      {/* Header & Scenario Presets */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-[var(--theme-border)] pb-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--theme-cyan)]">
            <Calculator className="w-3.5 h-3.5 text-[var(--theme-gold)]" />
            <span>Interactive 3-2-1-1-0 Backup-as-a-Solution TCO Calculator</span>
          </div>
          <h3 className="font-display font-bold text-2xl md:text-3xl text-[var(--theme-text)]">
            Size Your 3-Year Local WORM + Offsite Cloud Vault Pod
          </h3>
          <p className="text-xs sm:text-sm text-[var(--theme-text-muted)] leading-relaxed">
            Adjust active protected terabytes, VM count (which drives legacy 10-VM backup packs),
            site count, and annual full-DR restore drills to compare 3-year all-in costs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {PRESETS.map((p) => {
            const isActive = activePreset === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p)}
                className={`px-3 py-1.5 font-mono text-[11px] border transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[var(--theme-cyan)] bg-[var(--theme-bg)] text-[var(--theme-cyan)] font-semibold'
                    : 'border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text-secondary)] hover:border-[var(--theme-gold-border)]'
                }`}
              >
                {p.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => applyPreset(PRESETS[1])}
            title="Reset to 50 TB reference benchmark"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 font-mono text-[11px] border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Top 4 KPI Readout Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 border border-[var(--theme-cyan)] bg-[var(--theme-bg)] space-y-1.5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--theme-cyan)]">
            Eluvix Permafrost 3-Yr TCO
          </div>
          <div className="font-display font-extrabold text-3xl text-[var(--theme-text)]">
            {fmtUsd(model.eluvixTotal)}
          </div>
          <div className="font-mono text-[11px] text-[var(--theme-text-muted)]">
            {fmtUsd(model.eluvixCloud)} Cloud + {fmtUsd(model.eluvixSw)} DR + {fmtUsd(model.eluvixHw)} HW
          </div>
        </div>

        <div className="p-5 border border-[var(--theme-border)] bg-[var(--theme-surface)] space-y-1.5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--theme-text-secondary)]">
            3-Yr Savings vs. Veeam + Ootbi
          </div>
          <div className="font-display font-extrabold text-3xl text-emerald-400">
            {fmtUsd(model.veeamSavings)}{' '}
            <span className="text-lg font-mono">({model.veeamSavingsPct.toFixed(1)}%)</span>
          </div>
          <div className="font-mono text-[11px] text-[var(--theme-text-muted)]">
            Eliminates {Math.ceil(vms / 10)}x 10-VM software packs &amp; Ootbi CapEx
          </div>
        </div>

        <div className="p-5 border border-[var(--theme-border)] bg-[var(--theme-surface)] space-y-1.5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--theme-text-secondary)]">
            3-Yr Savings vs. Rubrik
          </div>
          <div className="font-display font-extrabold text-3xl text-[var(--theme-gold)]">
            {fmtUsd(model.rubrikSavings)}{' '}
            <span className="text-lg font-mono">({model.rubrikSavingsPct.toFixed(1)}%)</span>
          </div>
          <div className="font-mono text-[11px] text-[var(--theme-text-muted)]">
            Vs. $130/BETB RSC Foundation + $20/BETB RCV
          </div>
        </div>

        <div className="p-5 border border-[var(--theme-border)] bg-[var(--theme-surface)] space-y-1.5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--theme-text-secondary)]">
            Effective All-In Hybrid Rate
          </div>
          <div className="font-display font-extrabold text-3xl text-[var(--theme-text)]">
            ${model.effectivePerTbMo.toFixed(2)}
            <span className="text-sm font-mono font-normal text-[var(--theme-text-muted)]">
              {' '}
              / TB / mo
            </span>
          </div>
          <div className="font-mono text-[11px] text-[var(--theme-text-muted)]">
            Local LAN WORM + offsite air-gap + DR certs
          </div>
        </div>
      </div>

      {/* Main Split: Controls Left (5 cols) + Stacked Visual Breakdown Right (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Controls */}
        <div className="lg:col-span-5 p-6 border border-[var(--theme-border)] bg-[var(--theme-bg)] space-y-5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--theme-gold)] border-b border-[var(--theme-border)] pb-3">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Cluster &amp; Vault Sizing Parameters</span>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="tco-tb" className="text-[var(--theme-text-secondary)]">
                Active Protected WORM Storage
              </label>
              <span className="text-[var(--theme-cyan)] font-bold">{tb} TB</span>
            </div>
            <input
              id="tco-tb"
              type="range"
              min={5}
              max={500}
              step={5}
              value={tb}
              onChange={(e) => {
                setActivePreset('custom');
                setTb(Number(e.target.value));
              }}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <label htmlFor="tco-vms" className="text-[var(--theme-text-secondary)]">
                Protected VMs / Workloads (Veeam 10-packs)
              </label>
              <span className="text-[var(--theme-cyan)] font-bold">{vms} VMs</span>
            </div>
            <input
              id="tco-vms"
              type="range"
              min={10}
              max={500}
              step={10}
              value={vms}
              onChange={(e) => {
                setActivePreset('custom');
                setVms(Number(e.target.value));
              }}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <label htmlFor="tco-sites" className="text-[var(--theme-text-secondary)]">
                  Sites / Racks
                </label>
                <span className="text-[var(--theme-cyan)] font-bold">
                  {sites} {sites === 1 ? 'site' : 'sites'}
                </span>
              </div>
              <input
                id="tco-sites"
                type="range"
                min={1}
                max={10}
                step={1}
                value={sites}
                onChange={(e) => {
                  setActivePreset('custom');
                  setSites(Number(e.target.value));
                }}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <label htmlFor="tco-drills" className="text-[var(--theme-text-secondary)]">
                  DR Drills / Yr
                </label>
                <span className="text-[var(--theme-cyan)] font-bold">{drillsPerYr}x / yr</span>
              </div>
              <input
                id="tco-drills"
                type="range"
                min={0}
                max={4}
                step={1}
                value={drillsPerYr}
                onChange={(e) => {
                  setActivePreset('custom');
                  setDrillsPerYr(Number(e.target.value));
                }}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-[var(--theme-border)]">
            <label
              htmlFor="tco-appliance"
              className="block text-xs font-mono text-[var(--theme-text-secondary)]"
            >
              Local Permafrost WORM Appliance / Site
            </label>
            <select
              id="tco-appliance"
              value={appliance}
              onChange={(e) => {
                setActivePreset('custom');
                setAppliance(e.target.value as ApplianceSkuId);
              }}
              className="w-full px-3 py-2 text-xs font-mono bg-[var(--theme-surface)] border border-[var(--theme-border)] text-[var(--theme-text)]"
            >
              <option value="edge_mini">Edge Mini ($1,499 / site)</option>
              <option value="1u_32">1U-32TB Populated ($4,999 / site)</option>
              <option value="2u_96">2U-96TB Populated ($8,999 / site · incl. Y1 Assurance)</option>
              <option value="2u_192">2U-192TB Populated ($14,999 / site · incl. Y1 Assurance)</option>
              <option value="byo">BYO Hardware · Free eluvixos-vault.deb ($0)</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="tco-veeam-tier"
                className="block text-[11px] font-mono text-[var(--theme-text-muted)]"
              >
                Veeam Vault Benchmark
              </label>
              <select
                id="tco-veeam-tier"
                value={veeamTier}
                onChange={(e) => setVeeamTier(e.target.value as VeeamTierId)}
                className="w-full px-2.5 py-2 text-xs font-mono bg-[var(--theme-surface)] border border-[var(--theme-border)] text-[var(--theme-text)]"
              >
                <option value="foundation">Foundation ($14/TB + $1,550)</option>
                <option value="advanced">Advanced ($24/TB + $2,275)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="tco-diy-cloud"
                className="block text-[11px] font-mono text-[var(--theme-text-muted)]"
              >
                DIY Cloud S3 Baseline
              </label>
              <select
                id="tco-diy-cloud"
                value={diyCloud}
                onChange={(e) => setDiyCloud(e.target.value as DiyCloudId)}
                className="w-full px-2.5 py-2 text-xs font-mono bg-[var(--theme-surface)] border border-[var(--theme-border)] text-[var(--theme-text)]"
              >
                <option value="b2_overdrive">B2 Overdrive ($15/TB · $0 egress)</option>
                <option value="aws_s3_ia">AWS S3-IA ($12.50/TB + $90 egress)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[var(--theme-border)] text-xs font-mono">
            <label className="inline-flex items-center gap-2 cursor-pointer text-[var(--theme-text-secondary)]">
              <input
                type="checkbox"
                checked={includeCloudVault}
                onChange={(e) => {
                  setActivePreset('custom');
                  setIncludeCloudVault(e.target.checked);
                }}
                className="accent-cyan-400"
              />
              <span>Offsite Cloud Vault ({tb >= 20 ? '$6' : '$8'}/TB/mo)</span>
            </label>

            <label className="inline-flex items-center gap-2 cursor-pointer text-[var(--theme-text-secondary)]">
              <input
                type="checkbox"
                checked={includeAssurance}
                onChange={(e) => {
                  setActivePreset('custom');
                  setIncludeAssurance(e.target.checked);
                }}
                className="accent-cyan-400"
              />
              <span>DR Assurance ($2.4k/site/yr)</span>
            </label>
          </div>
        </div>

        {/* Right Stacked Cost Bars & Action Footer */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--theme-text-secondary)]">
              3-Year Cumulative Cost Breakdown by Layer
            </div>
            <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-[var(--theme-text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-cyan-400 inline-block" />
                <span>Offsite Cloud &amp; Egress</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-amber-400 inline-block" />
                <span>Software / DR Assurance</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-indigo-400 inline-block" />
                <span>Local WORM HW</span>
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {model.rows.map((row) => {
              const cloudWidth = (row.cloud / model.maxTotal) * 100;
              const swWidth = (row.sw / model.maxTotal) * 100;
              const hwWidth = (row.hw / model.maxTotal) * 100;

              return (
                <div
                  key={row.id}
                  className={`p-4 border space-y-2.5 ${
                    row.highlight
                      ? 'border-[var(--theme-cyan)] bg-[var(--theme-bg)]'
                      : 'border-[var(--theme-border)] bg-[var(--theme-surface)]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div>
                      <div className="font-semibold text-sm text-[var(--theme-text)]">
                        {row.name}
                      </div>
                      <div className="text-[11px] font-mono text-[var(--theme-text-muted)]">
                        {row.subtitle}
                      </div>
                    </div>
                    <div
                      className={`font-mono font-bold text-base shrink-0 ${
                        row.highlight ? 'text-[var(--theme-gold)]' : 'text-[var(--theme-text)]'
                      }`}
                    >
                      {fmtUsd(row.total)}
                    </div>
                  </div>

                  <div className="w-full h-3.5 bg-[var(--theme-card)] border border-[var(--theme-border)] flex overflow-hidden">
                    {cloudWidth > 0 && (
                      <div
                        style={{ width: `${cloudWidth}%` }}
                        className="h-full bg-cyan-400 transition-all duration-200"
                        title={`Cloud Vault & Egress: ${fmtUsd(row.cloud)}`}
                      />
                    )}
                    {swWidth > 0 && (
                      <div
                        style={{ width: `${swWidth}%` }}
                        className="h-full bg-amber-400 transition-all duration-200"
                        title={`3-Yr Software / DR Assurance: ${fmtUsd(row.sw)}`}
                      />
                    )}
                    {hwWidth > 0 && (
                      <div
                        style={{ width: `${hwWidth}%` }}
                        className="h-full bg-indigo-400 transition-all duration-200"
                        title={`Local WORM Hardware: ${fmtUsd(row.hw)}`}
                      />
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[11px] font-mono text-[var(--theme-text-secondary)]">
                    <span>Cloud: {fmtUsd(row.cloud)}</span>
                    <span>SW / DR: {fmtUsd(row.sw)}</span>
                    <span>Local HW: {fmtUsd(row.hw)}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--theme-border)]">
            <button
              type="button"
              onClick={handleCopyQuote}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--theme-border)] bg-[var(--theme-bg)] hover:border-[var(--theme-cyan)] font-mono text-xs text-[var(--theme-text)] transition-colors cursor-pointer"
            >
              {copiedQuote ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied 3-Yr TCO Breakdown</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[var(--theme-cyan)]" />
                  <span>Copy Procurement Summary</span>
                </>
              )}
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onRequestQuote?.(
                    {
                      sku: tb >= 20 ? 'ELVX-BAAS-MSP' : 'ELVX-BAAS-STD',
                      name:
                        tb >= 20
                          ? `Permafrost Cloud BaaS — MSP Wholesale (${tb} TB)`
                          : `Permafrost Cloud BaaS — Standard (${tb} TB)`,
                      priceLabel: tb >= 20 ? '$6' : '$8',
                      unitPriceCents: tb >= 20 ? 600 : 800,
                      billingLabel: '/ TB / month',
                      prelaunchReserve: true,
                      lockedRateLabel: '$8/TB/mo locked rate ($6/TB at 20 TB+)',
                      quantityLabel: 'Capacity (TB)',
                      defaultQuantity: tb,
                      minQuantity: tb >= 20 ? 20 : 5,
                      category: 'baas',
                    },
                    'reserve'
                  )
                }
                className="inline-flex items-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-xs px-5 py-2.5 transition-colors cursor-pointer"
              >
                <span>Reserve Founding Cohort ($0 today)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onRequestQuote?.(
                    {
                      sku: `ELVX-CUSTOM-${tb}TB-${sites}S`,
                      name: `Custom Permafrost Pod (${tb} TB · ${sites} ${
                        sites === 1 ? 'Site' : 'Sites'
                      })`,
                      priceLabel: fmtUsd(model.eluvixTotal),
                      unitPriceCents: Math.round(model.eluvixTotal * 100),
                      billingLabel: '3-year all-in estimate',
                      includedNote: APPLIANCE_PRICES[appliance].label,
                      depositAllowed: true,
                      depositCents: 50000,
                      category: 'hardware',
                    },
                    'quote'
                  )
                }
                className="inline-flex items-center gap-1.5 border border-[var(--theme-gold-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-gold)] px-4 py-2.5 font-mono text-xs text-[var(--theme-gold)] transition-colors cursor-pointer"
              >
                <span>Request Custom DC / MSP Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <p className="text-[11px] font-mono text-[var(--theme-text-muted)] leading-relaxed">
            Public list/published benchmark estimates (Dec 2026): Veeam Data Cloud Vault Foundation
            ($14/TB/mo) &amp; Advanced ($24/TB/mo) + 10-workload subscription packs; Object First
            Ootbi 64 TB–192 TB appliances; Rubrik Security Cloud Foundation ($130/BETB/mo) + Rubrik
            Cloud Vault ($20/BETB/mo); Backblaze B2 Overdrive ($15/TB/mo) &amp; AWS S3 Standard-IA
            ($12.50/TB/mo + $0.09/GB egress). Actual third-party reseller quotes vary by term and
            capacity.
          </p>
        </div>
      </div>
    </div>
  );
}
