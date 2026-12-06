# Huurbaken

Bilingual (**Dutch `/nl` & English `/en`**) website for **Huurbaken** — a fictional German company that buys rented homes and residential buildings directly from their owners.

- **Live HTTPS Link:** [https://marstark-huurbaken-demo-1.vercel.app](https://marstark-huurbaken-demo-1.vercel.app)
- **Demo Data Notice:** Huurbaken is a fictional company created for a 24-hour build challenge. All company details, registration numbers, addresses, phone numbers, valuation timelines, and testimonials are test/demo data and are clearly labelled in the footer, Contact, About, Privacy, and Imprint pages.

---

## Brand Identity (Logo, Colors & Fonts)

### Concept ("Monolith & Beam")

Huurbaken's visual system derives directly from its **Beacon Monolith** symbol (`public/brand/symbol/huurbaken-symbol-color.svg`), combining a `45°` pitched gabled monolith with a circular beacon lens and a `15°` half-angle (`30°` total cone) widening beam. Every major layout element—gabled monolith content blocks, the hero's beam-masked residential photo, the `15°` diagonal section cut, and the widening 3-step lead-form progress bar—reuses those proportions. See [BRAND_GUIDELINES.md](./BRAND_GUIDELINES.md) and [DESIGN.md](./DESIGN.md) for exact geometry and usage rules.

### Logo & Favicon Files (`public/brand/` & `public/`)

All wordmarks use **outlined vector paths** (no `<text>` elements or runtime font dependency).

- **Horizontal lockup (primary header & general use):**
  - `public/brand/horizontal/huurbaken-horizontal-color.svg` (`.png` at `1200px`)
  - `public/brand/horizontal/huurbaken-horizontal-white.svg` (reversed)
  - `public/brand/horizontal/huurbaken-horizontal-black.svg`, `huurbaken-horizontal-mono-133c3b.svg`
- **Stacked lockup (About, 404, square placements):**
  - `public/brand/stacked/huurbaken-stacked-color.svg` (`.png` at `1200px`)
  - `public/brand/stacked/huurbaken-stacked-white.svg`, `-black.svg`, `-mono-133c3b.svg`
- **Symbol only (first-load splash, app icons, compact marks):**
  - `public/brand/symbol/huurbaken-symbol-color.svg` (`256×256` master)
  - `public/brand/symbol/huurbaken-symbol-white.svg`, `-black.svg`, `-mono-133c3b.svg`, `-app-icon.svg`, `-square.svg`
- **Wordmark only (wide footer):**
  - `public/brand/wordmark/huurbaken-wordmark-white.svg`, `-color.svg`, `-black.svg`, `-mono-133c3b.svg`
- **Favicons & Web/PWA icons (`public/` & `public/brand/web/`):**
  - `public/favicon.ico` (`16/32/48`), `public/favicon.svg`, `public/apple-touch-icon.png` (`180×180`), `public/icon-192.png`, `public/icon-512.png`, `public/maskable-512.png`, `public/site.webmanifest`

### Color Palette (`src/app/globals.css`)

| Token     | Name                 | HEX       | RGB             | Role                                                                        |
| --------- | -------------------- | --------- | --------------- | --------------------------------------------------------------------------- |
| `--teal`  | **Beacon Deep Teal** | `#133C3B` | `19, 60, 59`    | Primary brand color, monolith blocks, dark sections, links                  |
| `--amber` | **Beacon Amber**     | `#D97724` | `217, 119, 36`  | Primary CTA fill (`#141A19` text only), beacon lens dot, active step marker |
| `--ink`   | **Charcoal Stone**   | `#141A19` | `20, 26, 25`    | Wordmark, headings, body copy, button text on amber                         |
| `--stone` | **Warm Limestone**   | `#F6F4EF` | `246, 244, 239` | Alternating sections, lead-form surface, monolith notes                     |
| `--white` | **Crisp White**      | `#FFFFFF` | `255, 255, 255` | Primary canvas, reversed logos & text on teal                               |

### Typography (`next/font/google`)

- **Headings / Display:** `Plus Jakarta Sans` — weights `600`, `700`
- **Body / UI & Forms:** `Inter` — weights `400`, `500`, `600` (`cv11`, `tabular-nums`)

---

## Pages & Bilingual Routes

| Route               | Dutch (`/nl`, default)    | English (`/en`)    | Purpose                                                                                      |
| ------------------- | ------------------------- | ------------------ | -------------------------------------------------------------------------------------------- |
| Home                | `/nl`                     | `/en`              | Hero + postcode teaser, trust facts, 4-step process, property types, comparison, FAQ preview |
| How it works        | `/nl/hoe-het-werkt`       | `/en/how-it-works` | Detailed process breakdown and valuation criteria                                            |
| What we buy         | `/nl/wat-wij-kopen`       | `/en/what-we-buy`  | Eligible residential property categories and acquisition focus                               |
| About               | `/nl/over-ons`            | `/en/about`        | Fictional company story, principles, and demo disclaimer                                     |
| FAQ                 | `/nl/veelgestelde-vragen` | `/en/faq`          | Grouped owner & tenant questions                                                             |
| Contact / Lead Form | `/nl/contact`             | `/en/contact`      | 3-step valuation request form (React Hook Form + Zod)                                        |
| Privacy (demo)      | `/nl/privacy`             | `/en/privacy`      | Demo privacy notice                                                                          |
| Imprint (demo)      | `/nl/impressum`           | `/en/imprint`      | Demo company & registration details                                                          |

---

## Tech Stack

- **Next.js 16 (App Router) + TypeScript:** Server Components by default, localized static/PPR rendering, translated metadata (`<html lang>`, `hreflang`, `sitemap.xml`, `robots.txt`).
- **Tailwind CSS v4:** Custom CSS variables in `src/app/globals.css` with hand-built components and zero UI-kit bloat.
- **`next-intl`:** `/nl` (default) and `/en` localization via `src/proxy.ts` and `src/i18n/routing.ts`, with header & footer language switchers that keep visitors on the equivalent route.
- **React Hook Form + Zod:** Client and server (`POST /api/leads`) validation with tolerant NL/DE postcodes and phone numbers, honeypot, and rate limiting.
- **`motion`:** Restrained hero beam reveal, skyline rise, form step transitions, and first-load brand splash (`<MotionConfig reducedMotion="user">`).
- **Supabase + Resend (optional):** Stores leads in `public.leads` (`supabase/schema.sql`) and optionally sends email notifications; automatically falls back to a clearly-labelled **demo mode** when credentials are omitted.

---

## Running Locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (redirects to `/nl`).

### Verification Commands

```bash
npm run format:check
npm run lint -- --max-warnings=0
npx tsc --noEmit
npm run build
```

### Environment Variables (`.env.example`)

- `NEXT_PUBLIC_SUPABASE_URL` & `SUPABASE_SERVICE_ROLE_KEY`: Optional. When configured, `POST /api/leads` writes submissions to `public.leads` (`supabase/schema.sql`). When omitted, submissions succeed in demo mode and log on the server.
- `RESEND_API_KEY` & `LEAD_NOTIFICATION_EMAIL`: Optional email alert when a lead arrives.
- `NEXT_PUBLIC_SITE_URL`: Canonical base URL used for `sitemap.xml`, `robots.txt`, and OpenGraph tags (set this to your live Vercel URL in production).

---

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Next.js**).
3. Set `NEXT_PUBLIC_SITE_URL` to `https://marstark-huurbaken-demo-1.vercel.app` (and optionally Supabase/Resend env vars).
4. Click **Deploy**.

## Additional Documentation

- [BRAND_GUIDELINES.md](./BRAND_GUIDELINES.md) — Clear space, sizing, palette, and logo usage rules
- [DESIGN.md](./DESIGN.md) — Measured symbol geometry and layout primitives
- [PRODUCT.md](./PRODUCT.md) — Product scope and test-data boundaries
- [CREDITS.md](./CREDITS.md) — Unsplash photography attributions (`public/images/`)
