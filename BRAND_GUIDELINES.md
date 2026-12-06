# Huurbaken — Brand Identity & Logo Guidelines

## 1. Brand Concept & Strategy

- **Company:** Huurbaken — direct buyer of rented homes and residential buildings from property owners.
- **Name Meaning:** From Dutch _huur_ (rent/rental) + _baken_ (beacon/landmark/guide).
- **Logo Idea:** A gabled architectural monolith carved by a negative-space beacon lens and widening beam — uniting residential permanence with clear, discreet guidance for property owners.
- **Versions (`public/brand/`):**
  - Horizontal Lockup (`public/brand/horizontal/huurbaken-horizontal-color.*`) — primary website header, email signature, documents
  - Stacked Lockup (`public/brand/stacked/huurbaken-stacked-color.*`) — square social profiles, signage, presentation covers
  - Symbol Only (`public/brand/symbol/huurbaken-symbol-*`) — loader, avatars, app icons, favicons, watermarks
  - Wordmark Only (`public/brand/wordmark/huurbaken-wordmark-*`) — wide footers and minimal editorial uses

## 2. Clear Space & Minimum Size

- **Clear Space:** Keep a clear zone of at least **1 × `u`** around the logo on all sides, where **`u` = the height of the uppercase `H` in the wordmark** (or `1/4` of the symbol height when used alone).
- **Minimum Sizes:**

| Version           | Screen        | Print        | Notes                                                  |
| ----------------- | ------------- | ------------ | ------------------------------------------------------ |
| Horizontal lockup | `110 px` wide | `28 mm` wide | Never shrink below readability                         |
| Stacked lockup    | `72 px` wide  | `20 mm` wide | Use for compact vertical/square slots                  |
| Symbol only       | `16 px`       | `6 mm`       | Use `huurbaken-favicon.svg` / `favicon.ico` at ≤ 32 px |

## 3. Colour Palette

Designed for high-trust European real estate: avoids generic corporate blue and pairs calm architectural authority with a warm conversion accent.

| Role        | Name             | HEX       | RGB             | CMYK (approx.)   | Pantone (approx.) | Usage                                              |
| ----------- | ---------------- | --------- | --------------- | ---------------- | ----------------- | -------------------------------------------------- |
| **Primary** | Beacon Deep Teal | `#133C3B` | `19, 60, 59`    | `86, 40, 55, 62` | `546 C`           | Symbol, dark containers, primary headers, links    |
| **Accent**  | Beacon Amber     | `#D97724` | `217, 119, 36`  | `10, 62, 95, 2`  | `1585 C`          | Primary CTA buttons, highlights, active indicators |
| **Ink**     | Charcoal Stone   | `#141A19` | `20, 26, 25`    | `72, 60, 62, 82` | `426 C`           | Wordmark, headings, body copy, 1-colour dark       |
| **Surface** | Warm Limestone   | `#F6F4EF` | `246, 244, 239` | `3, 3, 6, 0`     | `Warm Gray 1 C`   | Secondary page sections, form cards                |
| **Canvas**  | Crisp White      | `#FFFFFF` | `255, 255, 255` | `0, 0, 0, 0`     | —                 | Primary background, reversed logo                  |

**Approved Logo / Background Pairs:**

- Full colour (`#133C3B` symbol + `#141A19` wordmark) on `#FFFFFF` or `#F6F4EF`
- Reversed white (`#FFFFFF`) on `#133C3B` (Beacon Deep Teal) or `#141A19` (Charcoal Stone)
- One-colour black (`#000000`) on light backgrounds for monochrome print/documents

## 4. Typography (Dutch & English)

Both typefaces use the **SIL Open Font License** (free for commercial & web use via Google Fonts) and include full Latin/Dutch accented glyph coverage.

- **Headings / Display:** `Plus Jakarta Sans` — Weights `600` (SemiBold), `700` (Bold)
- **Body / UI & Forms:** `Inter` — Weights `400` (Regular), `500` (Medium), `600` (SemiBold)
- **Web Fallback Stack:** `'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- **Note on Logo Wordmark:** The `Huurbaken` logo wordmark is constructed as **custom outlined vector paths** (no `<text>` elements or runtime font dependency).

## 5. Web & Favicon Integration

All web icons are exported in `public/` and `public/brand/web/`:

- `favicon.ico` (`16×16`, `32×32`, `48×48` multi-resolution)
- `favicon.svg` / `public/brand/web/huurbaken-favicon.svg` (scalable vector tab icon using the small-size optical cut)
- `favicon-16.png`, `favicon-32.png`, `favicon-48.png`
- `apple-touch-icon.png` (`180×180`), `icon-192.png`, `icon-512.png`, `maskable-512.png`
- `site.webmanifest` and `head-snippet.html`

## 6. Usage Don'ts

- Do not stretch, squash, or rotate any logo lockup.
- Do not recolour the mark outside the approved palette or add drop shadows, bevels, or gradients.
- Do not rearrange or resize the symbol relative to the wordmark inside lockups.
- Do not recreate the wordmark by typing `Huurbaken` in a system font—always use the outlined SVG masters.
- Do not place the full-colour dark logo on dark or busy photos without a solid container.
