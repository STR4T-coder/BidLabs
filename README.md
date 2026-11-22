# BidPilot Labs

RFP / government-bid response copilot for small contractors (janitorial, landscaping, IT services). Astro + React + TypeScript + Tailwind CSS prototype backed by mock data.

## Setup

```bash
npm install
```

Requires Node.js >= 22.14 (tested on 26.x).

## Run

Dev server:

```bash
npm run dev
```

Then open http://localhost:4321

Production build:

```bash
npm run build
npm run preview
```

## Project structure

- `src/pages/index.astro` — marketing site
- `src/pages/app.astro` — interactive product prototype
- `src/components/react/AppShell.tsx` — product workspace (React island)
- `src/data/*.ts` — typed mock data (swap for a real API)
- `src/lib/mockAi.ts` — simulated extraction and drafting
- `DESIGN.md` — design system documentation
- `tailwind.config.mjs` — Tailwind theme wired to DESIGN.md

## CI/CD
GitHub Actions workflow at `.github/workflows/deploy.yml` runs type check + build on every PR/push, and deploys to Cloudflare Pages on push to `main`.

Required repository secrets:
- `CLOUDFLARE_API_TOKEN` — API token with "Cloudflare Pages: Edit" permission
- `CLOUDFLARE_ACCOUNT_ID` — your Cloudflare account ID

## Notes
- No backend or API keys required. All AI behavior is simulated with mock responses.
- Drafted responses show cited references to past bids.