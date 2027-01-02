'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  FileText,
  Landmark,
  Loader2,
  Printer,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';

export type CommercialMode = 'checkout' | 'quote' | 'reserve';
export type PaymentMethod = 'card' | 'ach';

export interface CommercialSku {
  sku: string;
  name: string;
  /** Short display price, e.g. "$14,500" or "$9/TB/mo" */
  priceLabel: string;
  /** Unit price in integer cents for subtotal calculations */
  unitPriceCents: number;
  /** e.g. "one-time", "/ month", "/ TB / month", "/ site / year" */
  billingLabel: string;
  description?: string;
  /** Allow toggling a $500 refundable reservation deposit on checkout */
  depositAllowed?: boolean;
  /** Deposit amount in cents (defaults to 50000 = $500) */
  depositCents?: number;
  /** Mark SKU as prelaunch Founding Cohort Reserve ($0 today, $8/TB/mo locked) */
  prelaunchReserve?: boolean;
  /** Optional locked rate text shown in Founding Cohort Reserve mode */
  lockedRateLabel?: string;
  /** Optional quantity input config (e.g. TB or sites) */
  quantityLabel?: string;
  defaultQuantity?: number;
  minQuantity?: number;
  maxQuantity?: number;
  /** Optional extra note shown on quote (e.g. "Includes Year-1 Assurance") */
  includedNote?: string;
  /** Category passed to backend */
  category?: 'baas' | 'hardware' | 'security' | 'ai_workspace' | 'assurance';
}

interface QuoteRecord {
  quoteNumber: string;
  issuedAt: string;
  validUntil: string;
  mode: 'quote' | 'reserve' | 'quote_fallback';
  company: string;
  customerName: string;
  customerEmail: string;
  poReference?: string;
  notes?: string;
  sku: string;
  productName: string;
  quantity: number;
  unitPriceCents: number;
  totalCents: number;
  billingLabel: string;
  paymentTerms: string;
  includedNote?: string;
  lockedRateLabel?: string;
  quoteUrl?: string;
  notice?: string;
}

const API_BASE = (
  process.env.NEXT_PUBLIC_BILLAMA_API_URL || 'https://portal.billama.net'
).replace(/\/+$/, '');

function formatUsdCents(cents: number): string {
  const dollars = cents / 100;
  return '$' + dollars.toLocaleString('en-US', {
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

function generateQuoteNumber(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `ELVX-2027-${rand}`;
}

function getValidityDate(days = 30): string {
  const d = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
  return d.toISOString().slice(0, 10);
}

export interface CommercialActionModalProps {
  open: boolean;
  onClose: () => void;
  sku: CommercialSku | null;
  initialMode?: CommercialMode;
}

export function CommercialActionModal({
  open,
  onClose,
  sku,
  initialMode,
}: CommercialActionModalProps) {
  const availableModes = useMemo<CommercialMode[]>(() => {
    if (!sku) return ['checkout', 'quote'];
    if (sku.prelaunchReserve) return ['reserve', 'quote'];
    return ['checkout', 'quote'];
  }, [sku]);

  const [mode, setMode] = useState<CommercialMode>(() => {
    if (initialMode && availableModes.includes(initialMode)) return initialMode;
    return availableModes[0];
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('ach');
  const [depositOnly, setDepositOnly] = useState<boolean>(false);
  const [quantity, setQuantity] = useState<number>(sku?.defaultQuantity ?? 1);

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [company, setCompany] = useState('');
  const [poReference, setPoReference] = useState('');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [quoteRecord, setQuoteRecord] = useState<QuoteRecord | null>(null);
  const [copiedQuote, setCopiedQuote] = useState(false);
  const [copiedPermalink, setCopiedPermalink] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !sku) return;
    const nextModes: CommercialMode[] = sku.prelaunchReserve
      ? ['reserve', 'quote']
      : ['checkout', 'quote'];
    const resolved =
      initialMode && nextModes.includes(initialMode) ? initialMode : nextModes[0];
    setMode(resolved);
    setQuantity(sku.defaultQuantity ?? sku.minQuantity ?? 1);
    setDepositOnly(false);
    setPaymentMethod('ach');
    setError(null);
    setQuoteRecord(null);
    setCheckoutNotice(null);
    setCopiedQuote(false);
    setCopiedPermalink(false);
  }, [open, sku, initialMode]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open || !sku) return null;

  const depositCents = sku.depositCents ?? 50000;
  const effectiveQty = Math.max(sku.minQuantity ?? 1, quantity || 1);
  const subtotalCents = sku.unitPriceCents * effectiveQty;
  const dueTodayCents =
    mode === 'reserve'
      ? 0
      : mode === 'checkout' && sku.depositAllowed && depositOnly
      ? depositCents
      : subtotalCents;

  const sourceUrl =
    typeof window !== 'undefined' ? window.location.href : 'https://eluvix.com';

  function buildQuoteRecord(
    recordMode: 'quote' | 'reserve' | 'quote_fallback',
    serverQuoteNumber?: string,
    notice?: string,
    serverQuoteUrl?: string
  ): QuoteRecord {
    const today = new Date().toISOString().slice(0, 10);
    const quoteNumber = serverQuoteNumber || generateQuoteNumber();
    const resolvedQuoteUrl =
      typeof serverQuoteUrl === 'string' && serverQuoteUrl.startsWith('http')
        ? serverQuoteUrl
        : `${API_BASE}/quote/${encodeURIComponent(quoteNumber)}`;
    return {
      quoteNumber,
      issuedAt: today,
      validUntil: getValidityDate(30),
      mode: recordMode,
      company: company.trim() || 'Authorized Organization',
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      poReference: poReference.trim() || undefined,
      notes: notes.trim() || undefined,
      sku: sku!.sku,
      productName: sku!.name,
      quantity: effectiveQty,
      unitPriceCents: sku!.unitPriceCents,
      totalCents: recordMode === 'reserve' ? 0 : subtotalCents,
      billingLabel: sku!.billingLabel,
      paymentTerms:
        recordMode === 'reserve'
          ? 'Founding Cohort Priority Reservation · $0 due today'
          : 'Net-30 Purchase Order · US Bank ACH (0.8% capped at $5), Wire, or Card accepted',
      includedNote: sku!.includedNote,
      lockedRateLabel: sku!.lockedRateLabel || '$8/TB/mo locked rate',
      quoteUrl: resolvedQuoteUrl,
      notice,
    };
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!sku) return;
    setError(null);
    setCheckoutNotice(null);

    if (!customerName.trim() || !customerEmail.trim() || !company.trim()) {
      setError('Please enter your name, work email, and company / organization.');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'checkout') {
        const res = await fetch(`${API_BASE}/api/public/checkout`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sku: sku.sku,
            productName: sku.name,
            category: sku.category || 'hardware',
            paymentMethod,
            depositOnly: Boolean(sku.depositAllowed && depositOnly),
            quantity: effectiveQty,
            unitPriceCents: sku.unitPriceCents,
            amountCents: dueTodayCents,
            billingLabel: sku.billingLabel,
            customerName: customerName.trim(),
            customerEmail: customerEmail.trim(),
            company: company.trim(),
            poReference: poReference.trim() || undefined,
            notes: notes.trim() || undefined,
            sourceUrl,
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(
            data?.error ||
              data?.message ||
              `Checkout request returned HTTP ${res.status}. You can switch to Instant Formal Quote / Net-30 PO below.`
          );
        }

        if (data?.mode === 'quote_fallback') {
          setQuoteRecord(
            buildQuoteRecord(
              'quote_fallback',
              data?.quoteNumber || data?.reference,
              data?.message ||
                'Online checkout is transitioning to invoice settlement for this SKU. Your formal numbered quote has been prepared below.',
              data?.quoteUrl
            )
          );
          return;
        }

        const redirectUrl = data?.checkoutUrl || data?.url;
        if (typeof redirectUrl === 'string' && redirectUrl.startsWith('http')) {
          setCheckoutNotice('Redirecting to secure Billama checkout...');
          window.location.href = redirectUrl;
          return;
        }

        if (data?.quoteNumber) {
          setQuoteRecord(
            buildQuoteRecord(
              'quote_fallback',
              data.quoteNumber,
              data?.message || 'Formal quote generated.',
              data?.quoteUrl
            )
          );
          return;
        }

        setQuoteRecord(
          buildQuoteRecord(
            'quote_fallback',
            undefined,
            'Order received. A formal quote & payment link summary is shown below for your records.',
            data?.quoteUrl
          )
        );
      } else if (mode === 'quote') {
        const res = await fetch(`${API_BASE}/api/public/leads`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sku: sku.sku,
            productName: sku.name,
            category: sku.category || 'hardware',
            requestType: 'formal_quote_net30',
            mode: 'quote',
            paymentTerms: 'Net-30 PO',
            quantity: effectiveQty,
            unitPriceCents: sku.unitPriceCents,
            amountCents: subtotalCents,
            billingLabel: sku.billingLabel,
            customerName: customerName.trim(),
            customerEmail: customerEmail.trim(),
            company: company.trim(),
            poReference: poReference.trim() || undefined,
            notes: notes.trim() || undefined,
            sourceUrl,
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(
            data?.error ||
              data?.message ||
              `Quote submission returned HTTP ${res.status}. Please try again.`
          );
        }

        setQuoteRecord(
          buildQuoteRecord(
            'quote',
            data?.quoteNumber || data?.reference,
            data?.message || 'Quote registered with Eluvix / Billama procurement.',
            data?.quoteUrl
          )
        );
      } else {
        // Founding Cohort Reserve (prelaunch_reserve)
        const res = await fetch(`${API_BASE}/api/public/leads`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sku: sku.sku,
            productName: sku.name,
            category: sku.category || 'baas',
            requestType: 'founding_cohort_reserve',
            mode: 'prelaunch_reserve',
            lockedRateLabel: sku.lockedRateLabel || '$8/TB/mo',
            dueTodayCents: 0,
            quantity: effectiveQty,
            unitPriceCents: sku.unitPriceCents,
            amountCents: subtotalCents,
            billingLabel: sku.billingLabel,
            customerName: customerName.trim(),
            customerEmail: customerEmail.trim(),
            company: company.trim(),
            notes: notes.trim() || undefined,
            sourceUrl,
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(
            data?.error ||
              data?.message ||
              `Reservation submission returned HTTP ${res.status}. Please try again.`
          );
        }

        setQuoteRecord(
          buildQuoteRecord(
            'reserve',
            data?.quoteNumber || data?.reservationId || data?.reference,
            data?.message ||
              'Your Founding Cohort allocation is reserved at $0 due today while new enterprise drives arrive.',
            data?.quoteUrl
          )
        );
      }
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to reach portal.billama.net right now.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  function handlePrint() {
    if (typeof window !== 'undefined') {
      window.print();
    }
  }

  function handleCopyQuote() {
    if (!quoteRecord) return;
    const text = [
      `ELUVIX ${quoteRecord.mode === 'reserve' ? 'FOUNDING COHORT RESERVATION' : 'FORMAL QUOTE'}`,
      `Reference: ${quoteRecord.quoteNumber}`,
      quoteRecord.quoteUrl ? `Permalink: ${quoteRecord.quoteUrl}` : null,
      `Issued: ${quoteRecord.issuedAt} | Valid Until: ${quoteRecord.validUntil}`,
      `Company: ${quoteRecord.company}`,
      `Contact: ${quoteRecord.customerName} <${quoteRecord.customerEmail}>`,
      quoteRecord.poReference ? `PO Ref: ${quoteRecord.poReference}` : null,
      `SKU: ${quoteRecord.sku} — ${quoteRecord.productName}`,
      `Qty: ${quoteRecord.quantity} | Unit: ${formatUsdCents(quoteRecord.unitPriceCents)} ${quoteRecord.billingLabel}`,
      quoteRecord.mode === 'reserve'
        ? `Due Today: $0 (Locked Rate: ${quoteRecord.lockedRateLabel})`
        : `Total: ${formatUsdCents(quoteRecord.totalCents)}`,
      `Terms: ${quoteRecord.paymentTerms}`,
      quoteRecord.includedNote ? `Included: ${quoteRecord.includedNote}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedQuote(true);
        setTimeout(() => setCopiedQuote(false), 2000);
      });
    }
  }

  function handleCopyPermalink() {
    if (!quoteRecord?.quoteUrl) return;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(quoteRecord.quoteUrl).then(() => {
        setCopiedPermalink(true);
        setTimeout(() => setCopiedPermalink(false), 2000);
      });
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto eluvix-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="commercial-modal-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl border border-[var(--theme-gold-border)] bg-[var(--theme-bg)] text-[var(--theme-text)] shadow-2xl my-auto max-h-[92vh] overflow-y-auto eluvix-printable-quote">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[var(--theme-border)] bg-[var(--theme-surface)] no-print">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--theme-cyan)]">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--theme-gold)]" />
              <span>Eluvix Commercial &middot; Powered by Billama</span>
            </div>
            <h2
              id="commercial-modal-title"
              className="font-display font-bold text-2xl text-[var(--theme-text)]"
            >
              {sku.name}
            </h2>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[var(--theme-text-muted)]">
              <span className="text-[var(--theme-gold)] font-semibold">
                {sku.priceLabel} {sku.billingLabel}
              </span>
              <span>SKU: {sku.sku}</span>
              {sku.includedNote && (
                <span className="text-emerald-400">{sku.includedNote}</span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close commercial modal"
            className="p-1.5 border border-[var(--theme-border)] bg-[var(--theme-bg)] text-[var(--theme-text-secondary)] hover:text-[var(--theme-gold)] hover:border-[var(--theme-gold-border)] cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Tabs (hidden once quote is rendered) */}
        {!quoteRecord && (
          <div
            role="tablist"
            aria-label="Order options"
            className="grid grid-cols-2 border-b border-[var(--theme-border)] bg-[var(--theme-card)] no-print"
          >
            {availableModes.map((m) => {
              const active = mode === m;
              const label =
                m === 'checkout'
                  ? 'Pay / Reserve Online'
                  : m === 'reserve'
                  ? 'Founding Cohort Reserve'
                  : 'Instant Formal Quote / Net-30 PO';
              const Icon =
                m === 'checkout' ? CreditCard : m === 'reserve' ? Sparkles : FileText;
              return (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setMode(m);
                    setError(null);
                  }}
                  className={`flex items-center justify-center gap-2 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.06em] border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--theme-gold)] bg-[var(--theme-bg)] text-[var(--theme-gold)] font-semibold'
                      : 'border-transparent text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Body */}
        {quoteRecord ? (
          <div className="p-6 sm:p-8 space-y-6">
            {quoteRecord.notice && (
              <div className="p-3.5 border border-[var(--theme-cyan)]/40 bg-[var(--theme-surface)] text-xs font-mono text-[var(--theme-cyan)] flex items-start gap-2.5 no-print">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                <span>{quoteRecord.notice}</span>
              </div>
            )}

            {/* Printable Quote Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[var(--theme-border)] pb-5">
              <div>
                <div className="font-display font-bold text-2xl text-[var(--theme-text)]">
                  ELUVIX
                </div>
                <div className="text-xs font-mono text-[var(--theme-text-muted)] mt-1">
                  Eluvix Project &middot; Austin, Texas HQ
                </div>
                <div className="text-xs font-mono text-[var(--theme-text-muted)]">
                  https://portal.billama.net
                </div>
              </div>
              <div className="sm:text-right font-mono text-xs space-y-1">
                <div className="uppercase tracking-[0.12em] text-[var(--theme-cyan)] font-semibold">
                  {quoteRecord.mode === 'reserve'
                    ? 'Founding Cohort Reservation'
                    : 'Formal Commercial Quote'}
                </div>
                <div className="text-base font-bold text-[var(--theme-gold)]">
                  {quoteRecord.quoteNumber}
                </div>
                <div className="text-[var(--theme-text-muted)]">
                  Issued: {quoteRecord.issuedAt}
                </div>
                <div className="text-[var(--theme-text-muted)]">
                  Valid Until: {quoteRecord.validUntil} (30 days)
                </div>
              </div>
            </div>

            {/* Quote Permalink */}
            {quoteRecord.quoteUrl && (
              <div className="p-3.5 border border-[var(--theme-gold-border)] bg-[var(--theme-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs font-mono">
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-widest text-[var(--theme-text-muted)]">
                    Shareable Quote Permalink
                  </div>
                  <a
                    href={quoteRecord.quoteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--theme-cyan)] hover:text-[var(--theme-gold)] underline underline-offset-4 break-all"
                  >
                    {quoteRecord.quoteUrl}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPermalink}
                  className="shrink-0 inline-flex items-center gap-1.5 border border-[var(--theme-border)] bg-[var(--theme-bg)] hover:border-[var(--theme-cyan)] px-3 py-1.5 text-[11px] text-[var(--theme-text)] cursor-pointer transition-colors no-print"
                >
                  {copiedPermalink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied Link</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[var(--theme-cyan)]" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Bill To */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-4 border border-[var(--theme-border)] bg-[var(--theme-surface)] space-y-1">
                <div className="text-[10px] uppercase tracking-widest text-[var(--theme-text-muted)]">
                  Prepared For
                </div>
                <div className="text-sm font-semibold text-[var(--theme-text)] font-sans">
                  {quoteRecord.company}
                </div>
                <div className="text-[var(--theme-text-secondary)]">
                  Attn: {quoteRecord.customerName}
                </div>
                <div className="text-[var(--theme-text-muted)]">
                  {quoteRecord.customerEmail}
                </div>
                {quoteRecord.poReference && (
                  <div className="text-[var(--theme-cyan)] pt-1">
                    PO Ref: {quoteRecord.poReference}
                  </div>
                )}
              </div>
              <div className="p-4 border border-[var(--theme-border)] bg-[var(--theme-surface)] space-y-1">
                <div className="text-[10px] uppercase tracking-widest text-[var(--theme-text-muted)]">
                  Settlement Terms
                </div>
                <div className="text-[var(--theme-text)] font-sans text-sm">
                  {quoteRecord.paymentTerms}
                </div>
                {quoteRecord.mode === 'reserve' && (
                  <div className="text-emerald-400 pt-1">
                    Locked Rate: {quoteRecord.lockedRateLabel}
                  </div>
                )}
              </div>
            </div>

            {/* Line Item Table */}
            <div className="border border-[var(--theme-border)] overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-mono">
                <thead>
                  <tr className="bg-[var(--theme-surface)] border-b border-[var(--theme-border)] uppercase tracking-wider text-[10px] text-[var(--theme-text-muted)]">
                    <th className="p-3">SKU</th>
                    <th className="p-3">Line Item</th>
                    <th className="p-3 text-right">Qty</th>
                    <th className="p-3 text-right">Unit</th>
                    <th className="p-3 text-right text-[var(--theme-gold)]">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-[var(--theme-card)]">
                    <td className="p-3 text-[var(--theme-cyan)] whitespace-nowrap">
                      {quoteRecord.sku}
                    </td>
                    <td className="p-3 font-sans text-sm text-[var(--theme-text)]">
                      <div className="font-semibold">{quoteRecord.productName}</div>
                      <div className="text-xs text-[var(--theme-text-muted)]">
                        {quoteRecord.billingLabel}
                        {quoteRecord.includedNote ? ` · ${quoteRecord.includedNote}` : ''}
                      </div>
                    </td>
                    <td className="p-3 text-right">{quoteRecord.quantity}</td>
                    <td className="p-3 text-right whitespace-nowrap">
                      {formatUsdCents(quoteRecord.unitPriceCents)}
                    </td>
                    <td className="p-3 text-right font-bold text-[var(--theme-gold)] whitespace-nowrap">
                      {quoteRecord.mode === 'reserve'
                        ? '$0 today'
                        : formatUsdCents(quoteRecord.totalCents)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 no-print">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] text-[var(--theme-gold-on-fill)] font-semibold text-xs px-5 py-2.5 cursor-pointer transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save Quote PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyQuote}
                  className="inline-flex items-center gap-1.5 border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-cyan)] px-4 py-2.5 font-mono text-xs text-[var(--theme-text)] cursor-pointer transition-colors"
                >
                  {copiedQuote ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[var(--theme-cyan)]" />
                      <span>Copy Summary</span>
                    </>
                  )}
                </button>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="font-mono text-xs text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] underline underline-offset-4 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {mode === 'reserve' && (
              <div className="p-4 border border-[var(--theme-cyan)]/40 bg-[var(--theme-surface)] space-y-1.5">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[var(--theme-cyan)] uppercase tracking-wider font-semibold">
                    Founding Cohort Priority Allocation
                  </span>
                  <span className="text-emerald-400 font-bold">$0 Due Today</span>
                </div>
                <p className="text-xs text-[var(--theme-text-secondary)] leading-relaxed">
                  Reserve your capacity at the locked{' '}
                  <strong className="text-[var(--theme-gold)]">
                    {sku.lockedRateLabel || '$8/TB/mo'}
                  </strong>{' '}
                  Founding Cohort rate while new enterprise drives arrive. No card charged today;
                  we confirm rack readiness before billing starts.
                </p>
              </div>
            )}

            {mode === 'checkout' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('ach')}
                    className={`p-3 border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'ach'
                        ? 'border-[var(--theme-cyan)] bg-[var(--theme-surface)]'
                        : 'border-[var(--theme-border)] bg-[var(--theme-card)] hover:border-[var(--theme-cyan)]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-xs font-semibold text-[var(--theme-text)]">
                      <span className="inline-flex items-center gap-2">
                        <Landmark className="w-4 h-4 text-[var(--theme-cyan)]" />
                        <span>US Bank ACH</span>
                      </span>
                      <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                        Recommended
                      </span>
                    </div>
                    <div className="text-[11px] text-[var(--theme-text-muted)] mt-1">
                      0.8% capped at $5 &mdash; Recommended for $1,500+ B2B orders
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-[var(--theme-gold)] bg-[var(--theme-surface)]'
                        : 'border-[var(--theme-border)] bg-[var(--theme-card)] hover:border-[var(--theme-gold-border)]'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--theme-text)]">
                      <CreditCard className="w-4 h-4 text-[var(--theme-gold)]" />
                      <span>Card</span>
                    </div>
                    <div className="text-[11px] text-[var(--theme-text-muted)] mt-1">
                      Instant confirmation · Visa / MC / Amex
                    </div>
                  </button>
                </div>

                {sku.depositAllowed && (
                  <label className="flex items-start gap-3 p-3.5 border border-[var(--theme-gold-border)] bg-[var(--theme-surface)] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={depositOnly}
                      onChange={(e) => setDepositOnly(e.target.checked)}
                      className="mt-0.5 accent-amber-400"
                    />
                    <div className="text-xs space-y-0.5">
                      <div className="font-mono font-semibold text-[var(--theme-gold)]">
                        Reserve with {formatUsdCents(depositCents)} refundable deposit today
                      </div>
                      <div className="text-[var(--theme-text-muted)]">
                        Locks your build slot or sprint dates now. Remaining balance (
                        {formatUsdCents(Math.max(0, subtotalCents - depositCents))}) invoiced on
                        shipment or kickoff.
                      </div>
                    </div>
                  </label>
                )}
              </div>
            )}

            {mode === 'quote' && (
              <div className="p-3.5 border border-[var(--theme-gold-border)] bg-[var(--theme-surface)] flex items-start gap-2.5 text-xs text-[var(--theme-text-secondary)]">
                <Building2 className="w-4 h-4 text-[var(--theme-gold)] shrink-0 mt-0.5" />
                <span>
                  Generates an instant numbered quote (<span className="font-mono text-[var(--theme-gold)]">ELVX-2027-XXXX</span>) valid for 30 days with Net-30 PO, ACH, Wire, and Card settlement options.
                </span>
              </div>
            )}

            {sku.quantityLabel && (
              <div className="flex items-center justify-between gap-4 p-3 border border-[var(--theme-border)] bg-[var(--theme-card)]">
                <label
                  htmlFor="commercial-qty"
                  className="text-xs font-mono text-[var(--theme-text-secondary)]"
                >
                  {sku.quantityLabel}
                </label>
                <input
                  id="commercial-qty"
                  type="number"
                  min={sku.minQuantity ?? 1}
                  max={sku.maxQuantity ?? 1000}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                  className="w-28 px-3 py-1.5 text-right font-mono text-sm bg-[var(--theme-bg)] border border-[var(--theme-border)] text-[var(--theme-text)]"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="commercial-name"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[var(--theme-text-secondary)]"
                >
                  Full Name *
                </label>
                <input
                  id="commercial-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full px-3 py-2.5 text-sm bg-[var(--theme-surface)] border border-[var(--theme-border)] text-[var(--theme-text)] focus:border-[var(--theme-cyan)] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="commercial-email"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[var(--theme-text-secondary)]"
                >
                  Work Email *
                </label>
                <input
                  id="commercial-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full px-3 py-2.5 text-sm bg-[var(--theme-surface)] border border-[var(--theme-border)] text-[var(--theme-text)] focus:border-[var(--theme-cyan)] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="commercial-company"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[var(--theme-text-secondary)]"
                >
                  Company / Organization *
                </label>
                <input
                  id="commercial-company"
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Acme Infrastructure LLC"
                  className="w-full px-3 py-2.5 text-sm bg-[var(--theme-surface)] border border-[var(--theme-border)] text-[var(--theme-text)] focus:border-[var(--theme-cyan)] focus:outline-none"
                />
              </div>
              {mode === 'quote' ? (
                <div className="space-y-1.5">
                  <label
                    htmlFor="commercial-po"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[var(--theme-text-secondary)]"
                  >
                    PO Reference (Optional)
                  </label>
                  <input
                    id="commercial-po"
                    type="text"
                    value={poReference}
                    onChange={(e) => setPoReference(e.target.value)}
                    placeholder="PO-2027-0412"
                    className="w-full px-3 py-2.5 text-sm bg-[var(--theme-surface)] border border-[var(--theme-border)] text-[var(--theme-text)] focus:border-[var(--theme-cyan)] focus:outline-none"
                  />
                </div>
              ) : (
                <div className="space-y-1.5">
                  <label
                    htmlFor="commercial-notes"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[var(--theme-text-secondary)]"
                  >
                    Target Timeline / Notes
                  </label>
                  <input
                    id="commercial-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. 2 racks, Q1 cutover"
                    className="w-full px-3 py-2.5 text-sm bg-[var(--theme-surface)] border border-[var(--theme-border)] text-[var(--theme-text)] focus:border-[var(--theme-cyan)] focus:outline-none"
                  />
                </div>
              )}
            </div>

            {mode === 'quote' && (
              <div className="space-y-1.5">
                <label
                  htmlFor="commercial-quote-notes"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[var(--theme-text-secondary)]"
                >
                  Scope / Deployment Notes (Optional)
                </label>
                <textarea
                  id="commercial-quote-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional shipping zip, hypervisor count, or procurement requirements..."
                  className="w-full px-3 py-2 text-sm bg-[var(--theme-surface)] border border-[var(--theme-border)] text-[var(--theme-text)] focus:border-[var(--theme-cyan)] focus:outline-none"
                />
              </div>
            )}

            {error && (
              <div className="p-3.5 border border-[var(--theme-crimson)]/60 bg-[var(--theme-surface)] text-xs font-mono text-[var(--theme-crimson)] space-y-2">
                <div>{error}</div>
                {mode === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => {
                      setMode('quote');
                      setError(null);
                    }}
                    className="text-[var(--theme-gold)] underline underline-offset-4 cursor-pointer"
                  >
                    Switch to Instant Formal Quote / Net-30 PO &rarr;
                  </button>
                )}
              </div>
            )}

            {checkoutNotice && (
              <div className="p-3 border border-[var(--theme-cyan)]/40 bg-[var(--theme-surface)] text-xs font-mono text-[var(--theme-cyan)]">
                {checkoutNotice}
              </div>
            )}

            {/* Total Summary + Submit */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[var(--theme-border)]">
              <div className="font-mono">
                <div className="text-[10px] uppercase tracking-widest text-[var(--theme-text-muted)]">
                  {mode === 'reserve'
                    ? 'Due Today (Locked Cohort Rate)'
                    : mode === 'checkout' && sku.depositAllowed && depositOnly
                    ? 'Refundable Deposit Due Today'
                    : 'Estimated Total'}
                </div>
                <div className="text-xl font-bold text-[var(--theme-gold)]">
                  {mode === 'reserve' ? '$0' : formatUsdCents(dueTodayCents)}{' '}
                  <span className="text-xs font-normal text-[var(--theme-text-muted)]">
                    {mode === 'reserve'
                      ? `(${sku.lockedRateLabel || '$8/TB/mo'})`
                      : mode === 'checkout' && sku.depositAllowed && depositOnly
                      ? `of ${formatUsdCents(subtotalCents)}`
                      : sku.billingLabel}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 bg-[var(--theme-gold-fill)] hover:bg-[var(--theme-gold-fill-hover)] disabled:opacity-60 text-[var(--theme-gold-on-fill)] font-semibold text-sm px-6 py-3 transition-colors cursor-pointer whitespace-nowrap"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>
                  {mode === 'checkout'
                    ? depositOnly && sku.depositAllowed
                      ? `Pay ${formatUsdCents(depositCents)} Deposit`
                      : 'Proceed to Checkout'
                    : mode === 'reserve'
                    ? 'Reserve Cohort Spot ($0)'
                    : 'Generate Formal Quote'}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/**
 * Self-contained client trigger button for use inside Server Components
 * such as /security and /router without breaking static metadata exports.
 */
export function CommercialActionButton({
  sku,
  initialMode,
  className,
  children,
}: {
  sku: CommercialSku;
  initialMode?: CommercialMode;
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={className}
      >
        {children}
      </button>
      <CommercialActionModal
        open={open}
        onClose={() => setOpen(false)}
        sku={sku}
        initialMode={initialMode}
      />
    </>
  );
}
