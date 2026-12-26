// Renderer for a docs guide: the MDX lives in the docs submodule
// (eluvix.com/docs, src/content/docs/). This page only wires the MDX into
// the site shell with the guide's metadata. Do not hand-edit the
// metadata here — edit the guide in the docs repo.
import type { Metadata } from 'next';
import { canonicalDocsUrl } from '@docs/lib/canonical';
import Guide from '@docs/content/docs/modular-architecture.mdx';

export const metadata: Metadata = {
  title: 'Lean Core & Modular Plugin Architecture: 5 Core Roles & 55 Extensions | EluvixOS Documentation',
  description: 'Comprehensive documentation for EluvixOS Lean Router/NGFW Core defaults (5 Core Roles + 59 opt-in Extension Plugins = 64 manifests), Zero-Role minimal edition, 5 Curated Starter Packs, on-demand ai-copilot & offline docs-portal, Air-Gapped Plugin Cache, and upgrade preservation.',
  alternates: { canonical: canonicalDocsUrl('/modular-architecture') },
};

export default function ModularArchitectureGuide() {
  return (
    <div className="mdx-content">
      <Guide />
    </div>
  );
}
