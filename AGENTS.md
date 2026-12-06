# AI Coding Rules

These rules are mandatory for **every** change in this repo. The human writes the design and verifies the output; you write the code. Follow the rules below without being reminded.

---

## 1. Figma is the source of truth — 100% pixel perfect

- Reproduce the supplied Figma design **exactly**. Target is 100% pixel perfect, not "close enough".
- **Do not add or remove a single element.** No extra icon, dot, label, wrapper, hover state, badge, or decorative flourish — if it is not in Figma, it does not exist in the code. Conversely, everything visible in Figma must be present.
- Do not "improve", restyle, re-space, or reinterpret the design. Your opinion about the design does not apply here.
- Match exact values for spacing, font size, weight, line height, letter spacing, color, radius, and shadow. Read them off Figma — never eyeball or round them.
- The supplied design is the **desktop/web** reference. Tablet and mobile are your responsibility (see rule 3).
- Only when a Figma value has **no** built-in Tailwind equivalent may you fall back to an arbitrary value (rule 2).

## 2. Tailwind CSS — built-in utilities only

- Style everything with Tailwind CSS utility classes. No CSS modules, no inline `style={{}}`, no new plain CSS files for component styling.
- **Always prefer built-in Tailwind classes over arbitrary values.** Arbitrary syntax `[...]` is a last resort, not a default.
  - `text-[14px]` ❌ → `text-sm` ✅
  - `mt-[20px]` ❌ → `mt-5` ✅
  - `p-[16px]` ❌ → `p-4` ✅
- Source of truth for available values: **`node_modules/tailwindcss/theme.css`** — read it instead of guessing from memory.

**Font size** (Tailwind v4 defaults):

| Figma | Class       | Figma | Class      |
| ----- | ----------- | ----- | ---------- |
| 12px  | `text-xs`   | 24px  | `text-2xl` |
| 14px  | `text-sm`   | 30px  | `text-3xl` |
| 16px  | `text-base` | 36px  | `text-4xl` |
| 18px  | `text-lg`   | 48px  | `text-5xl` |
| 20px  | `text-xl`   | 60px  | `text-6xl` |

**Spacing** — Tailwind is a 4px grid, so `px ÷ 4` gives the class number (`--spacing: 0.25rem`):

| Figma | Class number | Figma | Class number |
| ----- | ------------ | ----- | ------------ |
| 4px   | `1`          | 32px  | `8`          |
| 8px   | `2`          | 40px  | `10`         |
| 12px  | `3`          | 48px  | `12`         |
| 16px  | `4`          | 64px  | `16`         |
| 20px  | `5`          | 80px  | `20`         |
| 24px  | `6`          | 96px  | `24`         |

So `20px → mt-5`, `16px → p-4`, `24px → gap-6`.

**Radius:**

| Figma | Class        | Figma | Class         |
| ----- | ------------ | ----- | ------------- |
| 2px   | `rounded-xs` | 12px  | `rounded-xl`  |
| 4px   | `rounded-sm` | 16px  | `rounded-2xl` |
| 6px   | `rounded-md` | 24px  | `rounded-3xl` |
| 8px   | `rounded-lg` | 32px  | `rounded-4xl` |

**Font weight** — built in, never arbitrary: `font-normal` 400 · `font-medium` 500 · `font-semibold` 600 · `font-bold` 700 · `font-extrabold` 800.

**When an arbitrary value IS acceptable:** the Figma value is genuinely off-grid and has no built-in equivalent — e.g. `text-[15px]`, `mt-[18px]`, `w-[437px]`, `text-[#0F7B5F]`. Colors are always arbitrary (`bg-[#...]`) since Tailwind has no built-in palette for Figma hex values. If you are unsure whether a built-in exists, check `theme.css` first.

## 3. Responsive design — 100% responsive

- Every page and component must be **100% responsive**: mobile, tablet, and desktop.
- You receive the **desktop/web** design only. Deriving **tablet** and **mobile** layouts is your job — do not wait to be given them, and do not skip them.
- Tailwind is **mobile-first**: unprefixed base styles are mobile, and larger layouts are layered on with breakpoints.

| Variant          | Min width | Target device |
| ---------------- | --------- | ------------- |
| base (no prefix) | 0         | mobile        |
| `sm:`            | 640px     | large phone   |
| `md:`            | 768px     | **tablet**    |
| `lg:`            | 1024px    | **desktop**   |
| `xl:`            | 1280px    | large desktop |
| `2xl:`           | 1536px    | wide desktop  |

- Match Figma **exactly at desktop width** (`lg:` and up) — this is where rule 1's pixel-perfect requirement applies.
- Derive tablet (`md:`) and mobile (base) by reflowing: collapse multi-column layouts to single column, stack grids, reduce gaps and type proportionally, keep touch targets ≥ 44px.
- **No horizontal scrolling at any width.** Nothing may overflow the viewport.
- Verify at **375px, 768px, 1024px, and 1440px** before calling the work done.

## 4. Components stay small and single-purpose

- Every component must be **small** and have a **single responsibility**. There is no line-count ceiling — it is judged case by case — but if you have to scroll to read it, it is already too big and should be split.
- One component, one job. A component should either lay out UI, or fetch/transform data, or handle interaction — not all three at once.
- Split as soon as a component mixes concerns: data fetching + rendering, formatting + markup, business branching + layout.
- Extract nested markup into subcomponents; extract repeated logic into hooks or helpers in `src/lib/`.
- Prefer **composition** over long prop lists and deep `if/else` trees — pass `children`, or break the piece into smaller parts the parent composes.
- A small component is easier to verify against rule 1. Keep the tree shallow.

## 5. Naming — kebab-case files

**Files and folders are always kebab-case:**

| Kind           | Example                     |
| -------------- | --------------------------- |
| Component file | `user-card.tsx`             |
| Non-JSX module | `demo.ts`, `format-date.ts` |
| Hook           | `use-media-query.ts`        |
| Folder         | `src/components/user-card/` |

- Use `.tsx` when the file contains JSX, `.ts` when it does not.
- Never PascalCase (`UserCard.tsx`), camelCase (`userCard.tsx`), or snake_case (`user_card.tsx`) for file names.

**Component identifiers are PascalCase — a hard language constraint, not a style preference:**

- JavaScript identifiers cannot contain hyphens. `function user-card() {}` is a **syntax error**; there is no way to name a component `user-card`.
- JSX also treats lowercase tags as HTML elements, so `<user-card>` would render a custom DOM element instead of your component.
- Therefore the file is `user-card.tsx` and it exports `UserCard`. Plain variables and functions stay camelCase (`formatDate`, `userName`).

```tsx
// src/components/user-card.tsx
export function UserCard({ name }: { name: string }) {
  return <p>{name}</p>;
}
```

**Next.js reserved file names are fixed** — these are framework conventions, not naming choices, and must never be renamed: `page.tsx`, `layout.tsx`, `template.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `route.ts`.

## 6. Folder structure

Keep `src/app/` routes thin (composing section components only) and organize code under `src/`:

- `src/app/` — Next.js App Router routes, `layout.tsx`, `globals.css`, `not-found.tsx`
- `src/components/ui/` — shadcn/ui primitives (do not manually edit generated files unless intentionally customizing)
- `src/components/layout/` — Global chrome (`site-header.tsx`, `site-footer.tsx`, `mobile-nav.tsx`)
- `src/components/sections/` — Page sections (group by page when needed, e.g. `sections/home/hero-section.tsx`)
- `src/components/common/` — Small reusable UI blocks shared across sections/pages
- `src/data/` — Typed static content, navigation links, FAQs, and copy (keep out of JSX)
- `src/hooks/` — Custom React hooks (matches `@/hooks` in `components.json`)
- `src/lib/` — Utilities, helpers, and constants (`utils.ts` with `cn()`)
- `src/types/` — Shared TypeScript types and interfaces

## 7. Next.js App Router — Server Components by default

- Every component is a **React Server Component** by default (`page.tsx`, `layout.tsx`, static sections).
- Add `'use client'` **only** to the smallest leaf component that requires React state, effects, refs, or browser event handlers. Never mark an entire page or large layout/section `'use client'`.

## 8. shadcn/ui, icons & assets

- Reuse or install primitives in `src/components/ui/` (`base-nova` / `@base-ui/react`) instead of rebuilding standard controls from scratch.
- Use `cn()` from `@/lib/utils` for conditional class merging.
- Define repeated Figma colors and font tokens in `src/app/globals.css` (`@theme inline` / `:root`) where appropriate instead of scattering raw hex values across components.
- Use `next/image` (`<Image />`) for all images with explicit `width`/`height` (or `fill` + `sizes`), and `next/font` in `src/app/layout.tsx` for fonts.
- Use `lucide-react` for UI icons; store custom brand logos and illustrations in `public/` or dedicated SVG components.

## 9. TypeScript & data separation

- `tsconfig.json` has `strict: true` — **never** use `any`, `@ts-ignore`, or `@ts-expect-error`. Avoid non-null assertions (`!`).
- Type all component props explicitly and keep static content/lists in `src/data/` rather than hardcoding large data arrays inside components.

## 10. Accessibility & semantic HTML

- Use semantic elements (`<header>`, `<main>`, `<nav>`, `<section>`, `<footer>`) and proper heading hierarchy (`h1` → `h2` → `h3`).
- Use `<Link>`/`<a>` for navigation and `<button>` for actions — never attach click handlers to `<div>` or `<span>`.
- Provide meaningful `alt` text on all `<Image />` elements (or `alt=""` for purely decorative images) and `aria-label` on icon-only buttons.

## 11. Verification before finishing

Before considering any task done, run and pass all checks with zero errors and zero warnings:

- `npm run lint` (ESLint with `--max-warnings=0` in `lint-staged`)
- `npm run format:check` (or `npm run format` to fix formatting)
- `npx tsc --noEmit` (or `npm run build`)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
