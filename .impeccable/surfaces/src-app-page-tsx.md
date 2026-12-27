---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/eluvix/page.tsx","src/app/router/page.tsx","src/app/architecture/page.tsx","src/app/releases/page.tsx"]
---

# Eluvix Landing Surface

- Scope: `src/app/page.tsx`, `src/app/eluvix/page.tsx`, `src/app/router/page.tsx`, `src/app/architecture/page.tsx`, `src/app/releases/page.tsx`
- Mode: Persuade
- Audience: Security engineers and SOC teams evaluating a self-hosted, local-first infrastructure and AI stack they own end to end.
- Job: Understand the clean boundaries between Eluvix (`:3590`), Eluvix Router (`:3588`), and EluvixOS (5 core roles, `v0.34.2`), see the default `local-only` privacy ceiling, and jump to docs, releases, or demo.
- Constraints: Static export, no Alpine download offered, preserve `releases.json` & Theme Engine (scoped to `/demo`), light footer cross-link to Axonwall dataplane only.

## Direction contract

- THESIS: Present the Eluvix stack as a live broadcast teletext magazine (`P100`) where every product, role, and privacy state sits at a crisp, deterministic three-digit page address (`100` Home, `200` Eluvix, `300` Router, `400` EluvixOS, `500` Docs, `900` Releases) with zero fluff. Refuses the incumbent dark-navy/emerald HUD and soft SaaS gradients.
- OWN-WORLD: Flat pure black ground (`#000000`), strict European broadcast eight palette: yellow (`#ffe600`) double-height headers & primary action, white (`#f5f5f5`) body copy, cyan (`#00e5ff`) live ports/versions (`:3590`, `:3588`, `v0.34.2`), green (`#00d455`) and blue (`#2979ff`) block-mosaic header/status bars, and red (`#ff2a2a`) strictly for the `CEILING: LOCAL-ONLY` REVEAL alert badge. Rigid 40-column character rhythm, zero rounded corners, zero glow, zero gradients.
- STORY: Visitor keys or clicks straight to the subsystem they care about, reads the three-block mosaic boundary diagram (`:3590` / `:3588` / `5 CORE ROLES`), toggles/reveals the `x-eluvix-model-ceiling` guarantee, and launches `Explore EluvixOS v0.34.2` or `[DEMO]`.
- FIRST VIEWPORT: Top header bar `P100  ELUVIX STACK          v0.34.2` above the 3-digit directory strip (`100 HOME  200 ELUVIX  300 ROUTER  400 OS  500 DOCS  900 RELEASES`). Double-height yellow `ELUVIX STACK` headline paired with the red `CEILING: LOCAL-ONLY` badge, crisp 3-block mosaic diagram (`:3590`, `:3588`, `5 CORE ROLES`), unmistakable yellow/black `[200] EXPLORE ELUVIXOS v0.34.2` button beside `[DEMO]`. Below the fold starts `400 ELUVIXOS — 5 CORE ROLES`.
- FORM: Competitive challenger `broadcast-programming-teletext-service`. `seed:ef1af51b70e32930`
- FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
