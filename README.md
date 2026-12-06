# Huurbaken

Bilingual (**Dutch `/nl` & English `/en`**) web application for **Huurbaken** — a fictional company that buys rented homes and residential buildings directly from their owners.

- **Live URL:** Deploy to Vercel (`https://<your-vercel-domain>.vercel.app`)
- **Demo Data Notice:** Huurbaken is a fictional company created for a 24-hour build challenge. All addresses, phone numbers, response timelines, team names, and company registration details are test/demo data.

---

## Brand Identity & Assets

### Concept ("Monolith & Beam")

Huurbaken's visual system derives directly from its **Beacon Monolith** symbol (`/public/brand/symbol/huurbaken-symbol-color.svg`), which combines a `45°` pitched gabled monolith with a circular beacon lens and a `15°` half-angle (`30°` total cone) widening beam. Every major layout surface—gabled monolith content blocks, the hero's beam-masked residential photo, the `15°` diagonal section cut, and the widening 3-step form progress bar—reuses those exact proportions. Depth comes from clean color contrast and `1px` hairlines with zero drop shadows or gradients.

### Logo & Icon Files (`/public/brand/`)

All wordmarks are constructed as **pure outlined vector paths** (no `<text>` elements or runtime font dependencies).

- **Horizontal lockup (header & primary use):**
  - `public/brand/horizontal/huurbaken-horizontal-color.svg` (`.png` at `1200px`)
  - `public/brand/horizontal/huurbaken-horizontal-white.svg` (reversed)
  - `public/brand/horizontal/huurbaken-horizontal-black.svg`, `huurbaken-horizontal-mono-133c3b.svg`
- **Stacked lockup (About page, 404, square slots):**
  - `public/brand/stacked/huurbaken-stacked-color.svg` (`.png` at `1200px`)
  - `public/brand/stacked/huurbaken-stacked-white.svg`, `-black.svg`, `-mono-133c3b.svg`
- **Symbol only:**
  - `public/brand/symbol/huurbaken-symbol-color.svg` (`256×256` master)
  - `public/brand/symbol/huurbaken-symbol-app-icon.svg`, `-square.svg`, `-white.svg`, `-black.svg`, `-mono-133c3b.svg`
- **Wordmark only (wide footer):**
  - `public/brand/wordmark/huurbaken-wordmark-white.svg`, `-color.svg`, `-black.svg`, `-mono-133c3b.svg`
- **Favicons & Web/PWA icons (`public/brand/web/` & `public/`):**
  - `favicon.ico` (`16/32/48`), `favicon.svg` (small-size optical cut), `favicon-16.png`, `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png` (`180×180`), `icon-192.png`, `icon-512.png`, `maskable-512.png`, `site.webmanifest`

### Color Palette (CSS Variables in `src/app/globals.css`)

| Token     | Name                 | HEX       | Role                                                                        |
| --------- | -------------------- | --------- | --------------------------------------------------------------------------- |
| `--teal`  | **Beacon Deep Teal** | `#133C3B` | Primary brand color, monolith blocks, dark sections, links                  |
| `--amber` | **Beacon Amber**     | `#D97724` | Primary CTA fill (`#141A19` text only), beacon lens dot, active step marker |
| `--ink`   | **Charcoal Stone**   | `#141A19` | Wordmark, headings, body copy, button text on amber                         |
| `--stone` | **Warm Limestone**   | `#F6F4EF` | Alternating sections, lead-form surface, monolith notes                     |
| `--white` | **Crisp White**      | `#FFFFFF` | Primary canvas, reversed logos & text on teal                               |

### Typography (`next/font/google`)

- **Headings / Display:** `Plus Jakarta Sans` — weights `600`, `700`
- **Body / UI / Forms:** `Inter` — weights `400`, `500`, `600` (`cv11`, `tabular-nums`)

---

## Tech Stack & Why

- **Next.js 16 (App Router) + TypeScript:** Server Components by default, localized static/PPR rendering, type-safe routes and metadata.
- **Tailwind CSS v4:** CSS variables for exact brand tokens (`src/app/globals.css`) with zero UI-kit bloat.
- **`next-intl`:** Clean `/nl` (default) and `/en` routing via `src/proxy.ts` with translated pathnames (`/nl/hoe-het-werkt` ↔ `/en/how-it-works`), `<html lang>`, and `hreflang` metadata.
- **React Hook Form + Zod:** Client and server (`POST /api/leads`) validation with tolerant NL/DE postcodes and phone numbers, accessible inline errors, honeypot, and rate limiting.
- **`motion` (Framer Motion):** Restrained hero beam reveal, skyline rise, and form step transitions wrapped in `<MotionConfig reducedMotion="user">`.
- **Supabase + Resend (optional):** Stores leads in `public.leads` (`supabase/schema.sql`) and optionally sends email notifications; automatically falls back to a clearly-labelled **demo mode** when credentials are omitted.

---

## Running Locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (redirects to `/nl`).

### Environment Variables (`.env.example`)

- `NEXT_PUBLIC_SUPABASE_URL` & `SUPABASE_SERVICE_ROLE_KEY`: Optional. When configured, `POST /api/leads` writes submissions to the `leads` table (schema in `supabase/schema.sql`). When omitted, submissions succeed in clearly-labelled demo mode and log on the server.
- `RESEND_API_KEY` & `LEAD_NOTIFICATION_EMAIL`: Optional email alert when a lead arrives.
- `NEXT_PUBLIC_SITE_URL`: Canonical base URL for `sitemap.xml`, `robots.txt`, and OpenGraph tags.

---

## i18n Structure

- Translations live in `messages/nl.json` (formal _u_-form Dutch) and `messages/en.json`.
- Routing and localized pathnames are defined in `src/i18n/routing.ts` and wired via `src/proxy.ts` and `src/i18n/request.ts`.
- The language switcher in both the header and footer keeps visitors on the equivalent localized route.

## Accessibility & Performance

- Verified contrast pairings (`#141A19` on `#D97724` `5.55:1`; `#141A19` on `#FFFFFF` `17.6:1`; `#FFFFFF` on `#133C3B` `12.1:1`).
- Skip-to-content link, semantic landmarks, `44px+` touch targets, `16px+` form inputs, keyboard-accessible stepper/radio tiles/accordion, and `prefers-reduced-motion` support.
- Self-hosted fonts via `next/font/google`, optimized local residential imagery via `next/image` (AVIF/WebP), and zero third-party tracking scripts.

## Image Credits

See [CREDITS.md](./CREDITS.md) for Unsplash license attributions for all photography in `public/images/`.
