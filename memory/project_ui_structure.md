---
name: project-ui-structure
description: Auto Trading Dashboard UI architecture, pages, and tech stack
metadata:
  type: project
---

React 19 + Vite + Tailwind v4 + shadcn (radix-nova style) trading dashboard UI.

**Why:** UI prototype for a multi-symbol automated trading bot. Logic (API calls, WebSocket, trading engine) not yet wired up — pure UI first.

**Stack:** React 19, TypeScript, Tailwind v4 CSS variables, shadcn, lucide-react v1, recharts 3.x (installed but unused — all charts are custom SVG), react-router-dom v7 (installed but unused — state-based navigation via useState).

**Theme:** Always dark mode (`defaultTheme="dark"`). Lime green accent (`oklch(0.83 0.22 134)` = `--primary`). Near-black background (`oklch(0.065 0 0)`). Dark card (`oklch(0.10 0 0)`).

**Navigation:** `App.tsx` holds `page` state, passes to `Layout` → `Sidebar`. No URL routing — pure component switching.

**Pages created:**
- `Dashboard` — candlestick chart (custom SVG, 70 seeded candles), 4 stat cards, Start/Stop controls
- `Backtest` — config form + mock results display
- `History` — trade table with symbol/period filters
- `AIInsights` — SVG sentiment gauge + step-line sentiment history chart
- `AIActivity` — activity log list
- `MLModel` — 3-step flow: collect data → train model → predict
- `MacroData` — FRED economic indicators + upcoming events
- `Integration` — 4 service cards (Anthropic, MT5, Binance, Telegram)
- `Notifications` — toggle-based alert settings

**How to apply:** When adding new features, follow the existing page pattern. Each page is a self-contained component in `src/pages/`. Navigation goes through `App.tsx` `Page` type union.
