'use client';

import React, { useEffect, useState } from 'react';

export function TeletextClock() {
  const [clock, setClock] = useState('--:--:--');

  useEffect(() => {
    const fmt = () => {
      const d = new Date();
      const hh = String(d.getUTCHours()).padStart(2, '0');
      const mm = String(d.getUTCMinutes()).padStart(2, '0');
      const ss = String(d.getUTCSeconds()).padStart(2, '0');
      setClock(`${hh}:${mm}:${ss}`);
    };
    fmt();
    const id = window.setInterval(fmt, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-mono font-bold tracking-wider text-[#f3f2f2] tabular-nums" aria-label={`UTC clock ${clock}`}>
      {clock}
    </span>
  );
}

export function CeilingRevealStrip() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section id="ceiling" aria-label="Privacy ceiling enforcement" className="w-full">
      <button
        type="button"
        onClick={() => setRevealed((r) => !r)}
        aria-expanded={revealed}
        aria-controls="ceiling-details"
        className="w-full bg-[#d90404] text-[#ffffff] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#b90303] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#f7f715]"
      >
        <span className="font-black text-base sm:text-xl md:text-2xl tracking-[0.03em] font-mono">
          x-eluvix-model-ceiling: LOCAL-ONLY{' '}
          <span className="underline decoration-2 underline-offset-4">
            [{revealed ? 'HIDE' : 'REVEAL'}]
          </span>
        </span>
        <span className="bg-[#000000] text-[#00d455] px-2.5 py-1 text-xs sm:text-sm font-black tracking-[0.06em] uppercase">
          [SOVEREIGN END-TO-END AI STACK YOU OWN]
        </span>
      </button>

      {revealed && (
        <div
          id="ceiling-details"
          className="bg-[#090909] border-x-4 border-b-4 border-[#d90404] px-4 py-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm font-mono"
        >
          <div>
            <div className="text-[#f7f715] font-black uppercase tracking-wider mb-1">
              01 · DEFAULT HEADER
            </div>
            <p className="text-[#f3f2f2] leading-relaxed">
              Every Eluvix (:3590) request carries{' '}
              <code className="text-[#00e5ff]">x-eluvix-model-ceiling: local-only</code> by
              default. Downstream proxies can only tighten the ceiling — never widen it.
            </p>
          </div>
          <div>
            <div className="text-[#f7f715] font-black uppercase tracking-wider mb-1">
              02 · ZERO OUTBOUND PROBES
            </div>
            <p className="text-[#f3f2f2] leading-relaxed">
              When <code className="text-[#00e5ff]">modelCeiling === local-only</code>, cloud
              provider adapters, telemetry endpoints, and external health probes are disabled at
              startup.
            </p>
          </div>
          <div>
            <div className="text-[#f7f715] font-black uppercase tracking-wider mb-1">
              03 · PRIVACYGUARD DLP
            </div>
            <p className="text-[#f3f2f2] leading-relaxed">
              Eluvix Router (:3588) scans outbound prompts with deterministic secret/PII
              tokenization before any explicitly authorized non-local route can execute.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
