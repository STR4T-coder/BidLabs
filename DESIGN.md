# Design System — BidPilot Labs

## Intent
BidPilot Labs is a tool for small contractors who bid on government work. The visual language should read as **credible, precise, and practical** — closer to a well-made government form than a consumer SaaS landing page. No purple gradients, no emoji, no generic icon-card trios.

## Palette
Defined in `tailwind.config.mjs` under `theme.extend.colors`.

| Token | Hex | Use |
|---|---|---|
| `ink-800` | `#0F2A44` | Primary brand, headings, primary buttons |
| `ink-900` | `#091A2B` | Dark section backgrounds |
| `brass-400` | `#C97A1A` | Accent / CTAs / eyebrow labels |
| `paper-100` | `#F4F1EA` | Page background (warm paper) |
| `paper-50` | `#FBFAF6` | Elevated surface tint |
| `slate-500` | `#5B6470` | Body muted text |
| `slate-800` | `#1F232B` | Body text |
| `forest-500` | `#2F6B4F` | Success / approved / complete |
| `rust-500` | `#A63A2F` | Errors / changes requested |

Rationale: navy + warm paper + brass reads as institutional and trustworthy; brass accent avoids the default blue-only SaaS look. Status colors are semantic and muted.

## Typography
- Display / headings: **Fraunces** (serif, variable). Editorial, credible, avoids Inter-template feel.
- Body / UI: **IBM Plex Sans**. Technical, legible, not a default.
- Code / refs / section numbers: **IBM Plex Mono**.

Loaded via Google Fonts in `src/styles/global.css`. Mapped in Tailwind as `font-display`, `font-sans`, `font-mono`.

## Spacing & radius
- Base spacing scale from Tailwind; sections use `py-16`/`py-20`, containers `px-6 lg:px-8`.
- Radius: `sm 4px`, default `6px`, `md 8px`, `lg 12px`, `xl 16px`. Slightly squared to feel institutional.
- Shadows: `card` (subtle) and `lift` (hero/product). No neon glows.

## Icon set
- **lucide-react** exclusively. No emoji anywhere in the UI. Icons sized 16–24px, stroke consistent.

## Component patterns
- `.btn-primary`, `.btn-brass`, `.btn-ghost` (global.css `@layer components`)
- `.card` (rounded-lg, border, shadow-card)
- `.input` (form fields)
- `.eyebrow` (small caps accent label)
- `StatusPill` React component for status badges
- Marketing sections avoid the default 3-card row; capabilities and services use row/divider layouts.

## Imagery
- Real photography from Unsplash for contractor audiences (janitorial, landscaping).
- Product UI is the actual built React workspace, rendered live in the marketing page (`ProductShowcase.astro`), not mockups.

## Layout rules
- Marketing page is tight: Hero → How it works → Capabilities → Product → Audience → Services.
- No fake logo walls, no filler badges, no generic footers beyond a one-line footer.