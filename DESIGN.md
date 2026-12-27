# Eluvix Design System (`eluvix.com`)

**World:** Broadcast Teletext Magazine (`broadcast-programming-teletext-service`, `seed:ef1af51b70e32930`).

The primary marketing and documentation site uses a strict, flat-black Broadcast Teletext aesthetic with zero rounded corners, zero drop shadows or glows, zero soft gradients, and tabular monospace typography.

## Color Tokens

Source of truth: [`src/app/globals.css`](src/app/globals.css).

| Token | CSS Variable | Hex | Role |
| --- | --- | --- | --- |
| Teletext Black | `--tt-black` / `--theme-bg` | `#000000` | Page canvas, inline chrome backgrounds |
| Teletext Panel | `--tt-panel` / `--theme-card` / `--theme-surface` | `#090909` | Panel surfaces, reveal drawers, `<pre>` code blocks |
| Teletext Blue | `--tt-blue` / `--color-teletext-blue` | `#0808f4` | Primary broadcast header bar, table header fill (`<th>`) |
| Teletext Blue Hi | `--tt-blue-hi` | `#2979ff` | Secondary broadcast blue highlight |
| Teletext Yellow | `--tt-yellow` / `--theme-accent` / `--theme-ring` | `#f7f715` | Brand masthead, active page key, headings, `:focus-visible`, `::selection` bg |
| Teletext White | `--tt-white` / `--theme-text` | `#f3f2f2` | Primary body copy, UTC clock, page code |
| Muted White | `--theme-text-muted` | `#c8c8c8` | Secondary captions and metadata |
| Border Gray | `--theme-border` | `#3a3a3a` | Structural 1px/2px panel and table rules |
| Teletext Cyan | `--tt-cyan` / `--theme-accent-hover` | `#00e5ff` | Links, inline code, `h3` headings, `[DEMO]` key, `P400` fastext key |
| Teletext Green | `--tt-green` / `--color-teletext-green` | `#00d455` | Status badges, `P200` fastext key, mosaic accent |
| Teletext Red | `--tt-red` / `--color-teletext-red` | `#f60808` | Ceiling alert strip (`x-eluvix-model-ceiling`), `RED: CEILING` fastext key |

## Typography

- **Local monospace stack (`--font-teletext`):**
  `"JetBrainsMono NF", "Adwaita Mono", "Liberation Mono", "DejaVu Sans Mono", ui-monospace, SFMono-Regular, Menlo, monospace`
- **Numerals:** `font-variant-numeric: tabular-nums` on `body` and the UTC broadcast clock.
- **No webfont downloads** required; renders identically offline using local Linux monospace fonts.

## Geometry & Elevation Rules

- **Zero border radius:** All bars, buttons, panels, tables, and focus outlines are square (`0px`).
- **Zero glow / zero soft gradients:** `.tt-site *` forces `box-shadow: none !important; text-shadow: none !important;`.
- **Pure CSS Teletext mosaic borders:** Repeating 8×8px 45° checkerboard CSS patterns (`background-size: 8px 8px`) with no image assets:
  - `.tt-mosaic-green` (`#00d455` on `#000000`)
  - `.tt-mosaic-yellow` (`#f7f715` on `#000000`)
  - `.tt-mosaic-cyan` (`#00e5ff` on `#000000`)
  - `.tt-mosaic-white` / `.tt-checker-band` (`#f3f2f2` on `#000000`)
- **Focus & selection:** `:focus-visible` uses a `2px solid #f7f715` outline with `2px` offset. `::selection` is `#000000` on `#f7f715`.
- **Motion:** `@media (prefers-reduced-motion: reduce)` collapses animations, transitions, and smooth scrolling.

## Page Directory & Navigation

Header (`src/components/Navbar.tsx`) renders the sticky `#0808f4` broadcast bar with current page code, `ELUVIX TELETEXT` masthead, release tag/date, live UTC `TeletextClock`, and page links:

| Code | Label | Route |
| --- | --- | --- |
| `P100` | `HOME` | `/` |
| `P200` | `ELUVIX` | `/eluvix` |
| `P300` | `ROUTER` | `/router` |
| `P400` | `OS` | `/os` |
| `P500` | `DOCS` | `/docs` |
| `P600` | `ARCH` | `/architecture` |
| `P900` | `RELEASES` | `/releases` |

A `[DEMO]` link routes to `/demo/`.

## Signature Components

- **Fastext Color-Key Bar (`FastextBar`):** 4-key responsive grid (`grid-cols-2 sm:grid-cols-4`) on `#000000`:
  - `RED: CEILING` → `/#ceiling` (`#f60808` / `#ffffff`)
  - `GREEN: 200 ELUVIX` → `/eluvix` (`#00d455` / `#000000`)
  - `YELLOW: 300 ROUTER` → `/router` (`#f7f715` / `#000000`)
  - `CYAN: 400 OS` → `/os` (`#00e5ff` / `#000000`)
- **Ceiling Reveal Strip (`CeilingRevealStrip`):** Full-width `#f60808` interactive button displaying `x-eluvix-model-ceiling: LOCAL-ONLY [REVEAL]` (toggles to `[HIDE]`), alongside a `#000000`/`#00d455` badge (`[SOVEREIGN END-TO-END AI STACK YOU OWN]`). Expanding reveals a 3-column `#090909` drawer bordered with `border-x-4 border-b-4 border-[#f60808]`.
- **Theme Scoping (`/demo` only):** Public site pages always render the strict flat-black Teletext palette. Custom themes from `src/lib/themes.ts` are strictly scoped to `/demo`.
