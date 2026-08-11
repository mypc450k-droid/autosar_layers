# AUTOSAR Layers

Interactive AUTOSAR learning platform — **Don't memorize AUTOSAR. Watch it run.**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and navigate to **AUTOSAR Visual Lab** (`/learn/autosar`).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests (Vitest) |

## AUTOSAR Visual Lab (SWC1 Foundation)

The first vertical slice simulates **SWC1** controlling a **cabin lamp** through the AUTOSAR stack:

`SWC1 → RTE → BSW Services → ECU Abstraction → MCAL → Microcontroller → Cabin Lamp`

Features:

- Interactive architecture visualization with clickable layers
- Driver request toggle and signal trace animation
- Live signal inspector and conceptual trace log
- Reusable architecture data model and simulation state engine

## Deployment

Configured for [Vercel](https://vercel.com) via `vercel.json`.
