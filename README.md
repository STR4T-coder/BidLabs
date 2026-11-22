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

## Notes
- No backend or API keys required. All AI behavior is simulated with mock responses.
- Drafted responses show cited references to past bids.