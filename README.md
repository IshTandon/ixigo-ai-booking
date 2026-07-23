# ixigo AI-Native International Booking Prototype

An interactive prototype demonstrating ixigo's AI-Native International Booking Experience — built as a portfolio case study companion.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **Zustand** (state management with localStorage persistence)
- **Anthropic Claude API** (claude-sonnet-4-6)

## Getting Started

```bash
npm install
cp .env.local.example .env.local
# Add your ANTHROPIC_API_KEY to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Screens

1. **Smart Discovery** (`/`) — Natural language destination search powered by AI
2. **Trip Workspace** (`/workspace`) — Dynamic checklist, passport scanner, budget tracker
3. **Flight Results** (`/flights`) — True Cost vs Base Fare comparison with route intelligence
4. **Assured Checkout** (`/checkout`) — ixigo Assured protection and ancillary cross-sell

## AI Integration

All AI features call `/api/claude` which proxies to Anthropic's API. If the API key is missing or the call fails, the app gracefully falls back to hardcoded mock data.

## Deploy to Vercel

```bash
npx vercel
```

Set `ANTHROPIC_API_KEY` in your Vercel environment variables.

## Built By

[Ishaan Tandon](https://ishtandon.github.io/portfolio)
