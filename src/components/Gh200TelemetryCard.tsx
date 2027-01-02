'use client';

import React, { useEffect, useState } from 'react';
import { Activity, Check, Copy, Cpu, Lock, RefreshCw, ShieldCheck } from 'lucide-react';

const OPENCODE_SNIPPET = `{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "eluvix-gh200": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "Eluvix Sovereign GH200",
      "options": {
        "baseURL": "http://10.80.0.200:3588/v1",
        "apiKey": "{env:ELUVIX_API_KEY}",
        "headers": {
          "x-eluvix-model-ceiling": "local-only"
        }
      },
      "models": {
        "deepseek-ai/DeepSeek-V4.1-Flash-1214": {
          "name": "DeepSeek-V4.1-Flash-1214 (GH200 Bare Metal)"
        }
      }
    }
  }
}`;

const CURSOR_SNIPPET = `Base URL : http://10.80.0.200:3588/v1
API Key  : <YOUR_ELUVIX_API_KEY>
Model    : deepseek-ai/DeepSeek-V4.1-Flash-1214
Header   : x-eluvix-model-ceiling: local-only`;

const SAMPLE_HEADERS = [
  { key: 'x-eluvix-backend-peer', value: 'athena-gh200-peer' },
  { key: 'x-eluvix-model', value: 'deepseek-ai/DeepSeek-V4.1-Flash-1214' },
  { key: 'x-eluvix-model-ceiling', value: 'local-only' },
  { key: 'x-eluvix-prompt-retention', value: 'none (zero-disk ephemeral)' },
  { key: 'x-eluvix-dlp-guard', value: 'active (reversible tokenization)' },
];

type HealthState = 'checking' | 'reachable' | 'unreachable';

export function Gh200TelemetryCard() {
  const [configTab, setConfigTab] = useState<'opencode' | 'cursor'>('opencode');
  const [copied, setCopied] = useState(false);
  const [health, setHealth] = useState<HealthState>('checking');
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [statusLabel, setStatusLabel] = useState<string>('Checking portal.billama.net...');

  async function checkCatalog() {
    setHealth('checking');
    setStatusLabel('Checking portal.billama.net...');
    const started = performance.now();
    try {
      const res = await fetch('https://portal.billama.net/api/public/checkout', {
        method: 'GET',
        mode: 'cors',
        cache: 'no-store',
      });
      const elapsed = Math.round(performance.now() - started);
      setLatencyMs(elapsed);
      // Any HTTP response (200/405/etc.) confirms the live checkout endpoint is reachable
      if (res.status > 0) {
        setHealth('reachable');
        setStatusLabel(`Live endpoint reachable (HTTP ${res.status} · ${elapsed} ms)`);
      } else {
        setHealth('unreachable');
        setStatusLabel('Endpoint unreachable from browser');
      }
    } catch {
      const elapsed = Math.round(performance.now() - started);
      setLatencyMs(elapsed);
      setHealth('unreachable');
      setStatusLabel('CORS / network check unavailable in this browser');
    }
  }

  useEffect(() => {
    checkCatalog();
  }, []);

  const activeSnippet = configTab === 'opencode' ? OPENCODE_SNIPPET : CURSOR_SNIPPET;

  function handleCopy() {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(activeSnippet).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      });
    }
  }

  return (
    <section className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Header Proof & Reachability */}
      <div className="lg:col-span-6 border border-[var(--theme-cyan)]/50 bg-[var(--theme-card)] p-6 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--theme-cyan)]">
              <Cpu className="w-4 h-4 text-[var(--theme-gold)]" />
              <span>Verifiable x-eluvix-* Header Proof</span>
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text-muted)]">
              Reference Schema
            </span>
          </div>
          <h3 className="font-display font-bold text-xl text-[var(--theme-text)]">
            Sovereign Bare-Metal Routing on athena-gh200-peer
          </h3>
          <p className="text-xs text-[var(--theme-text-secondary)] leading-relaxed">
            Every completion routed through <code className="font-mono text-[var(--theme-cyan)]">:3588</code>{' '}
            emits verifiable response headers proving which peer served the request, the enforced{' '}
            <code className="font-mono text-[var(--theme-gold)]">local-only</code> privacy ceiling,
            and zero prompt retention.
          </p>

          <div className="border border-[var(--theme-border)] bg-[var(--theme-bg)] divide-y divide-[var(--theme-border)] font-mono text-[11px]">
            {SAMPLE_HEADERS.map((h) => (
              <div key={h.key} className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2">
                <span className="text-[var(--theme-cyan)]">{h.key}:</span>
                <span className="text-[var(--theme-text)]">{h.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Live Catalog Reachability */}
        <div className="p-3.5 border border-[var(--theme-border)] bg-[var(--theme-surface)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-[11px]">
            <Activity
              className={`w-3.5 h-3.5 ${
                health === 'reachable'
                  ? 'text-emerald-400'
                  : health === 'checking'
                  ? 'text-[var(--theme-gold)] animate-pulse'
                  : 'text-[var(--theme-text-muted)]'
              }`}
            />
            <span className="text-[var(--theme-text-secondary)]">{statusLabel}</span>
            {latencyMs !== null && health === 'reachable' && (
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            )}
          </div>
          <button
            type="button"
            onClick={checkCatalog}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 border border-[var(--theme-border)] bg-[var(--theme-bg)] hover:border-[var(--theme-cyan)] text-[var(--theme-text-secondary)] hover:text-[var(--theme-cyan)] cursor-pointer transition-colors"
          >
            <RefreshCw className={`w-3 h-3 ${health === 'checking' ? 'animate-spin' : ''}`} />
            <span>Re-check</span>
          </button>
        </div>
      </div>

      {/* Copy-Paste IDE Config Snippets */}
      <div className="lg:col-span-6 border border-[var(--theme-border)] bg-[var(--theme-card)] p-6 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--theme-gold)]">
              <Lock className="w-4 h-4 text-[var(--theme-cyan)]" />
              <span>Copy-Paste IDE Config</span>
            </span>
            <div className="flex gap-1.5">
              {(['opencode', 'cursor'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setConfigTab(tab)}
                  className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider border cursor-pointer transition-colors ${
                    configTab === tab
                      ? 'border-[var(--theme-cyan)] bg-[var(--theme-bg)] text-[var(--theme-cyan)] font-semibold'
                      : 'border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text-muted)]'
                  }`}
                >
                  {tab === 'opencode' ? 'OpenCode' : 'Cursor'}
                </button>
              ))}
            </div>
          </div>

          <pre className="p-4 bg-[var(--theme-bg)] border border-[var(--theme-border)] font-mono text-[11px] leading-relaxed text-[var(--theme-text)] overflow-x-auto whitespace-pre-wrap">
            {activeSnippet}
          </pre>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--theme-border)]">
          <span className="font-mono text-[10px] text-[var(--theme-text-muted)]">
            Gateway: <code className="text-[var(--theme-cyan)]">http://10.80.0.200:3588/v1</code> (WireGuard / LAN)
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--theme-border)] bg-[var(--theme-surface)] hover:border-[var(--theme-cyan)] font-mono text-[11px] text-[var(--theme-text)] cursor-pointer transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[var(--theme-cyan)]" />
                <span>Copy Config</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
