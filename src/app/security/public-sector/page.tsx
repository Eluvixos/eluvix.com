import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, FileCheck2, Lock, ShieldAlert, Server } from 'lucide-react';
import { Navbar } from '../../../components/Navbar';
import { Logo } from '../../../components/Logo';

export const metadata: Metadata = {
  title: 'Public-Sector, Air-Gapped Enclaves & Statutory Portal Assessments | Eluvix Security',
  description:
    'Austin, TX US-based senior security engineering for state agencies, municipalities, and restricted enclaves: Tex. Gov’t Code §§ 2054.515 & 2054.516, 1 TAC Ch. 202, NIST 800-53 & offline testing.',
};

const PILLARS = [
  {
    icon: ShieldAlert,
    title: 'Statutory Citizen Portal & API Testing',
    desc: 'Pre-production and annual adversarial assessments for high-volume citizen, applicant, grant, and GIS portals handling sensitive PII under Texas and federal mandates.',
    bullets: [
      'Cross-applicant IDOR/BOLA, multi-tenant isolation & OIDC/SAML session testing',
      'Aligned to OWASP ASVS (L2/L3), NIST SP 800-115 & Tex. Gov\'t Code § 2054.516',
      'Executive summary + developer-ready reproduction steps for fast remediation',
    ],
  },
  {
    icon: Server,
    title: 'Offline & Air-Gapped Fly-Away Enclaves',
    desc: 'Bring senior engineers directly into restricted facilities, field offices, or isolated networks with zero internet dependency, SaaS beacons, or external LLM calls.',
    bullets: [
      'Enforced x-eluvix-model-ceiling: local-only data residency boundary',
      'Pre-disk PrivacyGuard DLP scrubbing & AES-128 Crypto-PAn IP anonymization',
      'Leave-behind open-source Vigilante SOC optional with zero license fees',
    ],
  },
  {
    icon: FileCheck2,
    title: '1 TAC Ch. 202 & NIST 800-53 Crosswalks',
    desc: 'Every technical finding maps directly to control families your agency auditors and DIR reviewers already expect.',
    bullets: [
      'NIST SP 800-53 Rev. 5, Texas 1 TAC Chapter 202 & TX-RAMP control mappings',
      'Supports biennial agency security assessments (Tex. Gov\'t Code § 2054.515)',
      '30-day remediation retest letter confirming closure of critical/high findings',
    ],
  },
  {
    icon: Lock,
    title: 'Protected Chain of Custody & Procurement',
    desc: 'Deliverables are structured for confidential statutory vulnerability handling with clear US-based engineering provenance.',
    bullets: [
      'Structured for Tex. Gov\'t Code § 2054.077 / Ch. 552 confidentiality protection',
      'Merkle-sealed audit trails and RFC 3161 cryptographic evidence timestamps',
      'Austin, TX HQ · US-based senior staff (§ 2054.5192) · DIR/HUB subcontracting ready',
    ],
  },
];

export default function PublicSectorSecurityPage() {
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
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--theme-cyan)] mb-3">
                Practice 02 &middot; Public-Sector &amp; Air-Gapped Enclaves
              </div>
              <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.06] tracking-tight">
                Statutory Portal Assessments &amp; Hardening Without Cloud Egress
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[var(--theme-text-secondary)] leading-relaxed max-w-3xl">
                State agencies, municipalities, and critical-infrastructure operators cannot stream
                citizen PII or packet captures to third-party SaaS clouds. We deliver offline-capable
                due-diligence, portal penetration testing, and co-engineered hardening directly
                mapped to NIST 800-53, 1 TAC Chapter 202, and Texas Government Code requirements.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="mailto:security@eluvix.com?subject=Public-Sector%20Security%20Assessment%20%26%201%20TAC%20202%20Briefing"
                  className="inline-flex items-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-sm px-6 py-3 transition-colors"
                >
                  Request Agency Scoping Briefing
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="/.well-known/security.txt"
                  className="inline-flex items-center gap-2 border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-cyan)] text-[var(--theme-text-secondary)] font-mono text-xs px-4 py-3 transition-colors"
                >
                  PGP &amp; security.txt
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--theme-border)]">
            {PILLARS.map((d) => {
              const Icon = d.icon;
              return (
                <div key={d.title} className="p-8 border-r border-b border-[var(--theme-border)] bg-[var(--theme-card)] space-y-4">
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-[var(--theme-cyan)] shrink-0" />
                    <h2 className="font-display font-bold text-2xl">{d.title}</h2>
                  </div>
                  <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">{d.desc}</p>
                  <ul className="space-y-2.5 text-xs text-[var(--theme-text-muted)] leading-relaxed">
                    {d.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--theme-cyan)] shrink-0 mt-0.5" />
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
          <span>security@eluvix.com &middot; Austin, TX HQ &middot; US-Based Engineers</span>
        </div>
      </footer>
    </div>
  );
}
