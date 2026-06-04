import { useState } from "react"
import { SymbolTab } from "@/components/molecules/SymbolTab"
import { TradeTable, type Trade } from "@/components/organisms/TradeTable"

const SYMBOLS = [
  { id: "all",    label: "All" },
  { id: "gold",   label: "Gold (XAUUSD)", dot: "#f59e0b" },
  { id: "oil",    label: "WTI Oil",        dot: "#6b7280" },
  { id: "btc",    label: "Bitcoin (Binance)", dot: "#a3e635" },
  { id: "usdjpy", label: "USD/JPY",        dot: "#6b7280" },
]

const TIME_PERIODS = ["7d", "30d", "90d"]

const MOCK_TRADES: Trade[] = [
  { date: "09/04/2026", symbol: "GOLD", type: "BUY",  lot: 0.06, open: 4774.42, close: 4757.91, pnl: -98.82,  strategy: "ml_signal" },
  { date: "09/04/2026", symbol: "GOLD", type: "BUY",  lot: 0.06, open: 4772.75, close: 4755.80, pnl: -101.94, strategy: "ml_signal" },
  { date: "09/04/2026", symbol: "GOLD", type: "SELL", lot: 0.06, open: 4726.56, close: 4726.56, pnl: -88.68,  strategy: "manual" },
  { date: "08/04/2026", symbol: "GOLD", type: "SELL", lot: 0.05, open: 4788.82, close: 4788.82, pnl: -97.60,  strategy: "manual" },
  { date: "08/04/2026", symbol: "GOLD", type: "SELL", lot: 0.05, open: 4792.12, close: 4792.12, pnl: -99.90,  strategy: "manual" },
  { date: "08/04/2026", symbol: "GOLD", type: "BUY",  lot: 0.09, open: 4793.37, close: 4793.37, pnl: -97.38,  strategy: "manual" },
  { date: "08/04/2026", symbol: "GOLD", type: "BUY",  lot: 0.11, open: 4783.55, close: 4783.55, pnl: -105.93, strategy: "manual" },
]

export default function History() {
  const [activeSymbol, setActiveSymbol] = useState("all")
  const [activePeriod, setActivePeriod] = useState("30d")
  const [activeTab, setActiveTab]       = useState<"trades" | "performance">("trades")

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-6 py-4 border-b border-border flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-semibold">Trade History</h1>
          <p className="text-xs text-muted-foreground">Review past trades and performance</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {SYMBOLS.map((s) => (
            <SymbolTab
              key={s.id}
              label={s.label}
              dot={s.dot}
              active={activeSymbol === s.id}
              onClick={() => setActiveSymbol(s.id)}
            />
          ))}
          {TIME_PERIODS.map((p) => (
            <button
              key={p}
              onClick={() => setActivePeriod(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activePeriod === p
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {/* Tabs */}
        <div className="flex gap-0.5 bg-secondary rounded-lg p-0.5 w-fit mb-4">
          {(["trades", "performance"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium capitalize transition-colors ${
                activeTab === tab ? "bg-card text-foreground shadow" : "text-muted-foreground"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === "trades" ? (
          <TradeTable trades={MOCK_TRADES} />
        ) : (
          <div className="bg-card border border-border rounded-xl p-8 flex items-center justify-center h-64">
            <p className="text-sm text-muted-foreground">Performance charts will appear after more trades</p>
          </div>
        )}
      </div>
    </div>
  )
}
