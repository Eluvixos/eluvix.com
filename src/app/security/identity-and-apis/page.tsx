import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, KeyRound, Lock, Shield, Terminal } from 'lucide-react';
import { Navbar } from '../../../components/Navbar';
import { Logo } from '../../../components/Logo';

export const metadata: Metadata = {
  title: 'Identity Tiering, Directory Defense & Web/API Security | Eluvix Security',
  description:
    'Eliminate cross-tenant BOLA/IDOR leaks, broken OIDC/SAML auth flows, and Active Directory / Entra ID / FreeIPA privilege-escalation paths to Domain Admin.',
};

const SCOPES = [
  {
    icon: Lock,
    title: 'Web Application & Multi-Tenant API Hardening',
    desc: 'Automated scanners miss the authorization and business-logic flaws that expose customer or citizen records across tenants.',
    bullets: [
      'Manual + automated OWASP ASVS (L2/L3) & API Security Top 10 testing',
      'REST, GraphQL & gRPC BOLA/IDOR, SSRF, deserialization & injection chains',
      'Concrete patch guidance & retest verification across critical release branches',
    ],
  },
  {
    icon: Shield,
    title: 'Directory & Privilege-Escalation Elimination',
    desc: 'Stop a single phished endpoint or leaked service account from turning into full Active Directory, Entra ID, or FreeIPA takeover.',
    bullets: [
      'Exposure analysis across AD, hybrid Entra ID, FreeIPA, OpenLDAP, Kerberos & RADIUS',
      'Service-account kerberoasting, ADCS certificate template abuse & delegation cleanup',
      'Actionable administrative tier-isolation roadmap prioritized by real blast radius',
    ],
  },
  {
    icon: KeyRound,
    title: 'Federation, SSO & Passkey Enforcement',
    desc: 'Tighten authentication boundaries so stolen cookies or weak MFA cannot unlock production control planes or backup consoles.',
    bullets: [
      'OAuth 2.0, OIDC & SAML token forgery, redirect, and session-fixation remediation',
      'Hardware-backed FIDO2 / WebAuthn Passkey approval gates for privileged actions',
      'Unified FreeIPA / LDAP SSO integration patterns across internal portals & SOC tools',
    ],
  },
  {
    icon: Terminal,
    title: 'Developer-Ready Evidence & Retest',
    desc: 'Findings are written for the engineers fixing them — reproducible PoCs, exact control mappings, and clean sign-off.',
    bullets: [
      'Zero noisy false-positive scanner dumps — every high/critical finding is manually verified',
      'Mapped to SOC 2, HIPAA, PCI-DSS 4.0, NIST 800-53 & OWASP ASVS',
      '30-day fix verification retest and signed executive attestation letter',
    ],
  },
];

export default function IdentityAndApisPage() {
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
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--theme-crimson)] mb-3">
                Practice 03 &middot; Identity, Privilege &amp; Web/API Security
              </div>
              <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.06] tracking-tight">
                Close the Auth &amp; Privilege Paths Before Attackers Chain Them
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[var(--theme-text-secondary)] leading-relaxed max-w-3xl">
                Most high-severity breaches do not use zero-day kernel exploits — they chain broken
                API authorization, overly broad SSO tokens, and forgotten directory permissions. We
                identify the exact paths to sensitive data or Domain Admin and engineer them shut.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="mailto:security@eluvix.com?subject=Identity%2C%20Directory%20%26%20API%20Security%20Briefing"
                  className="inline-flex items-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-sm px-6 py-3 transition-colors"
                >
                  Request Identity &amp; API Briefing
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/security/enterprise-hardening"
                  className="inline-flex items-center gap-2 border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-gold)] text-[var(--theme-text-secondary)] font-mono text-xs uppercase tracking-[0.06em] px-5 py-3 transition-colors"
                >
                  See Hardening &amp; Recovery
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1280px] px-5 md:px-10 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--theme-border)]">
            {SCOPES.map((d) => {
              const Icon = d.icon;
              return (
                <div key={d.title} className="p-8 border-r border-b border-[var(--theme-border)] bg-[var(--theme-card)] space-y-4">
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-[var(--theme-crimson)] shrink-0" />
                    <h2 className="font-display font-bold text-2xl">{d.title}</h2>
                  </div>
                  <p className="text-sm text-[var(--theme-text-secondary)] leading-relaxed">{d.desc}</p>
                  <ul className="space-y-2.5 text-xs text-[var(--theme-text-muted)] leading-relaxed">
                    {d.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--theme-crimson)] shrink-0 mt-0.5" />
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
