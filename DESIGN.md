# DESIGN.md — Huurbaken ("Monolith & Beam")

## 1. Measured Symbol Geometry (Source of Truth)

Measured directly from `/public/brand/symbol/huurbaken-symbol-color.svg` (`viewBox="0 0 256 256"`):

- **Outer Monolith Bounds:** `x: 32 → 224` (`width: 192`), `y: 24 → 232` (`height: 208`), aspect `12:13`.
- **Gable Roof Angle:** Apex at `(128, 24)`, eaves at `(32, 120)` and `(224, 120)` → `dx = 96, dy = 96` → **exact 45° pitched gable** (`1:1` slope).
- **Beacon Lens:** Circle centered at `(128, 78)`, `r = 20` (`diameter = 40`, `20.8%` of monolith width).
- **Solid Bridge:** `y = 98 → 120` (`22` units between lens and beam aperture).
- **Beam Aperture & Flare Angle:**
  - Aperture top at eave line `y = 120`: `x = 112 → 144` (`width = 32`).
  - Aperture base at `y = 232`: `x = 82 → 174` (`width = 92`).
  - Flare per side: `dx = 30`, `dy = 112` → **`atan(30 / 112) = 15.0°` half-angle (`30.0°` total cone)**.

### Derived Layout Primitives

1. **Gabled Monolith Cards (`clip-path`):** Pitched top edge echoing the `45°` roof peak (or gentle proportional pitch on wide panels) with square lower corners and varied vertical heights for the 4-step "skyline" workflow.
2. **Beam Photo Mask (`clip-path`):** Horizontal widening `30°` cone (`±15°` from center axis) opening from a `16px` Beacon Amber lens dot (`#D97724`) on the left to reveal real residential photography on the right (`polygon(0% 36%, 100% 0%, 100% 100%, 0% 64%)` in a `4:3` container ≈ exact `15°` per edge).
3. **Section Beam Cut:** `15°` diagonal cut transitioning out of the full-bleed `#133C3B` "Tenants stay" block.
4. **Form Beam Progress Indicator:** A flat widening beam extending horizontally from an amber lens origin dot across Step 1 (`33%`), Step 2 (`66%`), and Step 3 (`100%`), mirroring the exact widening cone.
5. **Final CTA Wedge:** A flat `#D97724` Beacon Amber wedge cutting cleanly into the `#133C3B` teal panel.

## 2. Color Tokens & Verified Contrast Matrix

Defined as CSS variables in `src/app/globals.css`:

| CSS Variable    | Name               | HEX                      | Role                                                             |
| --------------- | ------------------ | ------------------------ | ---------------------------------------------------------------- |
| `--teal`        | Beacon Deep Teal   | `#133C3B`                | Primary brand color, monolith blocks, links, dark UI             |
| `--amber`       | Beacon Amber       | `#D97724`                | Primary CTA fill, lens dot, active step marker, thick underlines |
| `--amber-hover` | Beacon Amber Hover | `#C2671D`                | ~8% darkened amber for button hover state                        |
| `--ink`         | Charcoal Stone     | `#141A19`                | Primary headings, body copy, button text on amber                |
| `--ink-muted`   | Ink 65%            | `rgba(20, 26, 25, 0.65)` | Secondary text, captions, form helper text                       |
| `--stone`       | Warm Limestone     | `#F6F4EF`                | Alternating sections, form surfaces, subtle panels               |
| `--white`       | Crisp White        | `#FFFFFF`                | Primary canvas, reversed text/logos on teal                      |
| `--hairline`    | Teal 12%           | `rgba(19, 60, 59, 0.12)` | 1px structural dividers and borders (no drop shadows)            |

### Enforced Contrast Rules

- **Body / UI on `#FFFFFF` or `#F6F4EF`:** `#141A19` (`17.6:1` / `16.0:1`) or `#133C3B` (`12.1:1` / `11.0:1`).
- **Text on `#133C3B` (Teal):** `#FFFFFF` (`12.1:1`) or `#F6F4EF` (`11.0:1`).
- **Text on `#D97724` (Amber):** **ONLY `#141A19` (`5.55:1`)** for normal text/buttons. Never small white or teal text on amber.
- **Amber on Light Backgrounds:** Fills, lens dots, borders, thick `2px` underlines, and icons `>= 24px` only—never body or label text.
- **Focus Ring:** `3px solid #D97724` with `2px` `#FFFFFF` offset on light backgrounds; `3px solid #FFFFFF` with `2px` `#133C3B` offset on teal surfaces.

## 3. Typography & Scale

Loaded self-hosted via `next/font/google`:

- **Headings / Display:** `Plus Jakarta Sans` (`600`, `700`), tracking `-0.02em`, line-height `1.05–1.12`, sentence case.
  - `H1`: `clamp(2.5rem, 4.8vw, 4.75rem)` (`40px–76px`)
  - `H2`: `clamp(1.875rem, 3vw, 2.75rem)` (`30px–44px`)
  - `H3`: `clamp(1.25rem, 1.8vw, 1.5rem)` (`20px–24px`)
- **Body / UI / Forms:** `Inter` (`400`, `500`, `600`), body `17px–18px` (`1.0625rem–1.125rem`), line-height `1.6`, `font-feature-settings: "cv11" 1`, `font-variant-numeric: tabular-nums` on numbers/stats/tables.
- **Eyebrow / Step Labels:** `12px–13px` uppercase, tracking `0.06em`, `font-weight: 600`.
- **Logo Wordmark Rule:** Never rendered in a web font—always rendered from outlined vector paths in `/public/brand/`.

## 4. Shape, Spacing & Component Rules

- **Spacing scale:** Strict `8px` base rhythm (`8, 16, 24, 32, 48, 64, 96, 128`).
- **Radii:** `12px` for panels/containers (`rounded-xl`), `10px` for buttons/inputs (`rounded-[10px]`), `0px` on gabled monolith polygons & beam wedges.
- **Depth:** Zero drop shadows, zero gradients, zero blur/glassmorphism. Hierarchy via color contrast (`white` / `stone` / `teal`), `1px` hairlines (`--hairline`), and negative space.
- **Buttons:**
  - Primary: `#D97724` fill + `#141A19` text, `min-h-[52px]`, `10px` radius, right arrow nudges `+4px` on hover while fill shifts to `#C2671D`.
  - Secondary: `1px solid #133C3B` (`#FFFFFF` on teal) + matching text, `min-h-[52px]`.
  - Text link: `#133C3B` with `2px` `#D97724` underline offset.

## 5. Motion Spec (`motion` / Framer Motion)

- **Hero entrance:** Beam mask expands cleanly from narrow wedge at lens to full reveal (`~900ms`, cubic-bezier `[0.22, 1, 0.36, 1]`), amber lens dot settles first, headline lines fade up `12px` (`60ms` stagger).
- **Scroll reveals (`once: true`):** Sections fade up `12px` (`420ms`, ease-out); 4-step skyline monoliths rise from base (`60ms` stagger).
- **Form transitions:** Beam progress bar smoothly widens between steps (`250ms`); step fields crossfade cleanly.
- **Reduced motion:** `<MotionConfig reducedMotion="user">` wraps the app so `prefers-reduced-motion: reduce` shows final states immediately.

## 6. Core Component Architecture

- `src/components/layout/site-header.tsx` & `mobile-menu.tsx` (horizontal lockup ≥110px, symbol on narrow fallback, NL|EN switcher, amber CTA, full-screen teal mobile menu, sticky mobile CTA bar)
- `src/components/layout/site-footer.tsx` (reversed white wordmark lockup, link columns, language switcher, clear fictional demo disclaimer)
- `src/components/sections/home/hero-section.tsx` (teal gabled monolith + beam-masked residential photo + amber lens + docked postcode/email teaser)
- `src/components/sections/home/skyline-process.tsx` (4 rising monolith steps with custom geometric gable illustrations)
- `src/components/forms/lead-form.tsx` (reusable 3-step RHF + Zod wizard with beam progress bar, honeypot, tolerant NL/DE postcode+phone validation, in-memory draft, designed loading/error/success states)
- `src/components/common/action-button.tsx`, `src/components/common/gable-illustrations.tsx`, `src/components/common/faq-accordion.tsx`, `src/components/common/brand-logo.tsx`, `src/components/common/motion-primitives.tsx`
