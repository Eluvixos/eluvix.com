import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Handshake,
  Landmark,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Logo } from '../../components/Logo';
import { RELEASE_TAG } from '@/lib/release';
import {
  CommercialActionButton,
  type CommercialSku,
} from '../../components/CommercialActionModal';

export const metadata: Metadata = {
  title: 'MSP Partners & Texas Public-Sector Co-Delivery | Eluvix',
  description:
    'Wholesale $6/TB/mo immutable WORM storage with 50–60% partner margin, $2,900 VMware exit bounties, and Texas DIR/TIPS/BuyBoard 1 TAC Ch. 202 co-delivery subcontracting.',
};

const MSP_WHOLESALE_SKU: CommercialSku = {
  sku: 'permafrost-msp-wholesale',
  name: 'Eluvix Permafrost — MSP Wholesale Partner Track',
  priceLabel: '$6',
  unitPriceCents: 600,
  billingLabel: '/ TB / month (20 TB min · consolidated ACH)',
  description:
    'Multi-tenant wholesale WORM backup capacity with isolated S3 Object Lock and append-only PBS datastores, 50–60% resale margin, and consolidated multi-org ACH billing.',
  includedNote: 'Consolidated multi-org ACH · 0.8% capped at $5',
  quantityLabel: 'Initial Committed Capacity (TB, 20 TB min)',
  defaultQuantity: 25,
  minQuantity: 20,
  maxQuantity: 1000,
  category: 'baas',
};

const PARTNER_PILLARS = [
  {
    icon: TrendingUp,
    badge: 'PERMAFROST WHOLESALE',
    title: '$6/TB/mo MSP Wholesale WORM',
    metric: '50–60% Resale Margin',
    desc: 'Resell isolated, triple-lock immutable S3 (:8333) and append-only PBS (:8007) backup vaults at $12–$15/TB/mo while paying $6/TB/mo wholesale with zero egress fees.',
    bullets: [
      '20 TB minimum commitment across all client tenants',
      'Per-tenant IAM keys, buckets & monotonic retention ratchets',
      'Consolidated multi-org US Bank ACH billing (0.8% capped at $5)',
    ],
  },
  {
    icon: Handshake,
    badge: 'REFERRAL & CO-DELIVERY',
    title: 'VMware vSphere 8 Exit Bounty',
    metric: '20% ($2,900) Per Sprint',
    desc: 'Refer or co-deliver our fixed-scope $14,500 VMware vSphere 8 Exit + Permafrost Pod 2-Week Sprint and earn a 20% ($2,900) partner payout upon kickoff settlement.',
    bullets: [
      'Paid on every closed $14,500 2-Week Exit Sprint',
      'Co-branded migration runbooks & clean-room restore proofs',
      'Keep ongoing Proxmox VE + Permafrost managed-services MRR',
    ],
  },
  {
    icon: Landmark,
    badge: 'TEXAS PUBLIC SECTOR',
    title: 'Prime Subcontracting Track',
    metric: '1 TAC Ch. 202 · § 2054.515/516',
    desc: 'Purpose-built for Texas DIR, TIPS, and BuyBoard prime contractors serving cities, counties, water districts, and ISDs requiring US-based, zero-egress security delivery.',
    bullets: [
      'Aligned to 1 TAC Ch. 202 & Tex. Gov Code §§ 2054.515 / 2054.516',
      'Austin, TX HQ · US-based senior engineering delivery team',
      'Zero cloud log egress with inspectable open-source Vigilante SOC',
    ],
  },
];

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="pcb-ground border-b border-[var(--theme-gold-border)]">
          <div className="mx-auto max-w-[1280px] px-5 md:px-10 py-16 md:py-24">
            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2 border border-[var(--theme-cyan)] bg-[var(--theme-surface)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--theme-cyan)]">
                <Handshake className="w-3.5 h-3.5 text-[var(--theme-gold)]" />
                <span>Eluvix Partner Program &middot; MSPs, VARs &amp; Public-Sector Primes</span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.06]">
                MSP Partner &amp; Texas Public-Sector Co-Delivery
              </h1>

              <p className="text-base sm:text-lg text-[var(--theme-text-secondary)] leading-relaxed max-w-3xl">
                Turn ransomware immutability and the Broadcom VMware vSphere 8 exit wave into
                high-margin recurring revenue. Eluvix provides wholesale WORM storage, co-delivered
                migration sprints, and sovereign public-sector subcontracting — without competing
                for your managed-services relationship.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <CommercialActionButton
                  sku={MSP_WHOLESALE_SKU}
                  initialMode="quote"
                  className="inline-flex items-center justify-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-sm px-6 py-3 transition-colors cursor-pointer"
                >
                  Apply for MSP Partner Quote
                  <ArrowRight className="w-4 h-4" />
                </CommercialActionButton>
                <Link
                  href="/permafrost"
                  className="inline-flex items-center gap-2 border border-[var(--theme-cyan)]/55 bg-[var(--theme-surface)] hover:border-[var(--theme-cyan)] text-[var(--theme-cyan)] font-mono text-xs uppercase tracking-[0.06em] px-5 py-3 transition-colors"
                >
                  Explore Permafrost WORM
                </Link>
                <Link
                  href="/security/public-sector"
                  className="inline-flex items-center gap-2 border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-gold)] text-[var(--theme-text)] font-mono text-xs uppercase tracking-[0.06em] px-5 py-3 transition-colors"
                >
                  Public-Sector Briefing
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Three Partner Tracks */}
        <section className="mx-auto max-w-[1280px] px-5 md:px-10 py-20 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PARTNER_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="border border-[var(--theme-border)] bg-[var(--theme-card)] p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <Icon className="w-5 h-5 text-[var(--theme-cyan)]" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] px-2 py-0.5 border border-[var(--theme-gold-border)] bg-[var(--theme-surface)] text-[var(--theme-gold)]">
                        {pillar.badge}
                      </span>
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-2xl text-[var(--theme-text)] leading-snug">
                        {pillar.title}
                      </h2>
                      <div className="font-mono text-sm font-bold text-emerald-400 mt-1.5">
                        {pillar.metric}
                      </div>
                    </div>
                    <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-[var(--theme-border)] text-xs text-[var(--theme-text)]">
                    {pillar.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[var(--theme-cyan)] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Partner Margin Snapshot Table */}
          <div className="space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--theme-gold)]">
              Illustrative MSP Unit Economics &middot; Wholesale vs. Typical Resale
            </div>
            <div className="overflow-x-auto border border-[var(--theme-border)]">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[var(--theme-surface)] border-b border-[var(--theme-border)] font-mono text-xs uppercase tracking-wider">
                    <th className="p-4 text-[var(--theme-text-secondary)]">Fleet Size</th>
                    <th className="p-4 text-right text-[var(--theme-text-secondary)]">Wholesale Cost ($6/TB/mo)</th>
                    <th className="p-4 text-right text-[var(--theme-text-secondary)]">Resale @ $12/TB/mo (50%)</th>
                    <th className="p-4 text-right text-[var(--theme-cyan)]">Resale @ $15/TB/mo (60%)</th>
                    <th className="p-4 text-right text-[var(--theme-gold)]">Monthly Gross Margin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--theme-border)] bg-[var(--theme-card)] font-mono text-xs">
                  <tr>
                    <td className="p-4 font-sans font-semibold text-[var(--theme-text)]">20 TB (minimum)</td>
                    <td className="p-4 text-right">$120/mo</td>
                    <td className="p-4 text-right">$240/mo</td>
                    <td className="p-4 text-right text-[var(--theme-cyan)]">$300/mo</td>
                    <td className="p-4 text-right font-bold text-emerald-400">$120–$180/mo</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-sans font-semibold text-[var(--theme-text)]">50 TB</td>
                    <td className="p-4 text-right">$300/mo</td>
                    <td className="p-4 text-right">$600/mo</td>
                    <td className="p-4 text-right text-[var(--theme-cyan)]">$750/mo</td>
                    <td className="p-4 text-right font-bold text-emerald-400">$300–$450/mo</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-sans font-semibold text-[var(--theme-text)]">100 TB</td>
                    <td className="p-4 text-right">$600/mo</td>
                    <td className="p-4 text-right">$1,200/mo</td>
                    <td className="p-4 text-right text-[var(--theme-cyan)]">$1,500/mo</td>
                    <td className="p-4 text-right font-bold text-emerald-400">$600–$900/mo</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Enrollment CTA */}
          <div className="border border-[var(--theme-gold-border)] bg-[var(--theme-surface)] p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[var(--theme-gold)]">
                <Building2 className="w-4 h-4" />
                <span>Consolidated Multi-Org ACH &middot; Partner Onboarding</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--theme-text)]">
                Ready to Enroll as an Eluvix Partner?
              </h2>
              <p className="text-sm text-[var(--theme-text-muted)] leading-relaxed">
                Generate a formal wholesale quote (<code className="font-mono text-[var(--theme-gold)]">permafrost-msp-wholesale</code>)
                or note your Texas DIR / TIPS / BuyBoard contract vehicle for public-sector
                co-delivery subcontracting.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <CommercialActionButton
                sku={MSP_WHOLESALE_SKU}
                initialMode="quote"
                className="inline-flex items-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-sm px-6 py-3 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Enroll &amp; Request Partner Quote</span>
              </CommercialActionButton>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--theme-gold-border)] bg-[var(--theme-bg-footer)] pt-12 pb-10">
        <div className="mx-auto max-w-[1280px] px-5 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--theme-text-muted)]">
          <Logo size="sm" />
          <span>Eluvix Project &middot; Austin, Texas HQ &middot; {RELEASE_TAG}</span>
        </div>
      </footer>
    </div>
  );
}
