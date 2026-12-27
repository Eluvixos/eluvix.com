# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: security engineers and SOC teams evaluating a self-hosted, local-first infrastructure and AI stack they own end to end.

## Product Purpose

eluvix.com presents the three-product Eluvix stack — Eluvix (personal & executive AI), Eluvix Router (L7 AI gateway), and EluvixOS (5-role Linux 6.12 LTS security appliance) — and directs visitors to docs, architecture, releases, and the interactive demo.

## Positioning

One stack you own end to end: a converged appliance OS (multi-core nftables firewall, OpenZFS NAS, K3s Kubernetes, KVM/LXC hypervisor, Vigilante autonomous SOC) hosting a local-first AI router (`:3588`) and a personal AI (`:3590`) that never leaves your hardware unless you explicitly raise the model ceiling (`local-only` default, `x-eluvix-model-ceiling` enforcement).

## Operating Context

Run on homelab, SMB/MSP, or datacenter hardware with ZFSBootMenu, Btrfs + Snapper, 60s commit-confirm, CO-RE BPF-LSM Ring-0 guard, and Post-Quantum Rosenpass. Optional edge nodes run the separate Axonwall dataplane, managed centrally from the EluvixOS hub.

## Capabilities and Constraints

- Static Next.js 15 export (`output: 'export'`, `trailingSlash: true`, `images.unoptimized: true`) hosted on GitHub Pages at `eluvix.com`.
- `scripts/sync-website-release.mjs` updates `src/data/releases.json`, `package.json`, `README.md`, and `public/og-image.svg` (expects a single `>vX.Y.Z</text>` element).
- Three products with clean boundaries: Eluvix (`:3590`), Eluvix Router (`:3588`), EluvixOS (5 core roles, current release `v0.34.2`).
- Brand split: separate brand from Axonwall; light cross-link only (EluvixOS edge nodes run the Axonwall dataplane).
- Build path: comp-first for landing pages; docs and `/demo` are code-first.
- Universal Theme Engine (`src/lib/themes.ts`, `public/schemas/*`, `/docs/themes`) and the `/demo` theme switcher must remain intact as product features, scoped to `/demo`.
- Alpine ISO builds are paused (`BUILD_ALPINE_ISO` off); do not offer an Alpine download.

## Brand Commitments

- Name: Eluvix / EluvixOS (`eluvix.com`, `github.com/Eluvixos/eluvixos`).
- Keep factual copy accurate; no invented customers, testimonials, pricing, or benchmarks.

## Evidence on Hand

- `src/data/releases.json` (current release `v0.34.2`), `src/lib/release.ts`, `/eluvix`, `/router`, `/architecture`, interactive `/demo` console, in-site `/docs/*` routes, and `docs` submodule (`docs.eluvix.com`).
- No verified customer logos, testimonials, or third-party benchmark numbers exist; future work must not fabricate them.

## Product Principles

1. Show the clean boundaries between Eluvix (`:3590`), Eluvix Router (`:3588`), and EluvixOS.
2. Make the `local-only` privacy ceiling and user ownership concrete, not rhetorical.
3. Keep Eluvix clearly distinct from Axonwall's standalone edge dataplane.
4. Preserve verifiable technical facts (ports, roles, release tags, real capabilities).
