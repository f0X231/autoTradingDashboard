import { useState } from "react"
import { Play, ChevronDown, Settings2 } from "lucide-react"
import { SymbolTab } from "@/components/molecules/SymbolTab"

const SYMBOLS = [
  { id: "gold",   label: "Gold (XAUUSD)",    dot: "#f59e0b" },
  { id: "oil",    label: "WTI Oil",           dot: "#6b7280" },
  { id: "btc",    label: "Bitcoin (Binance)", dot: "#a3e635" },
  { id: "usdjpy", label: "USD/JPY",           dot: "#6b7280" },
]

export default function Backtest() {
  const [activeSymbol, setActiveSymbol] = useState("gold")
  const [hasResult, setHasResult] = useState(false)

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-border">
        <h1 className="text-xl font-semibold">Backtest</h1>
        <p className="text-xs text-muted-foreground">Test strategies on historical data</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {/* Symbol tabs */}
        <div className="flex gap-2 flex-wrap">
          {SYMBOLS.map((s) => (
            <SymbolTab
              key={s.id}
              label={s.label}
              dot={s.dot}
              active={activeSymbol === s.id}
              onClick={() => setActiveSymbol(s.id)}
            />
          ))}
        </div>

        {/* Config panel */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-2 mb-5">
            <Settings2 size={15} className="text-primary" />
            <h2 className="font-semibold text-sm">Backtest Configuration</h2>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">From Date</label>
              <div className="flex items-center gap-2 bg-secondary border border-border rounded-lg px-3 py-2">
                <input type="text" defaultValue="01/01/2025" className="flex-1 bg-transparent text-sm outline-none" />
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">To Date</label>
              <div className="flex items-center gap-2 bg-secondary border border-border rounded-lg px-3 py-2">
                <input type="text" defaultValue="12/04/2026" className="flex-1 bg-transparent text-sm outline-none" />
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">Timeframe</label>
              <div className="flex items-center gap-1 bg-secondary border border-border rounded-lg px-3 py-2">
                <span className="text-sm flex-1">H1</span>
                <ChevronDown size={14} className="text-muted-foreground" />
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">Strategy</label>
              <div className="flex items-center gap-1 bg-secondary border border-border rounded-lg px-3 py-2">
                <span className="text-sm flex-1">AI Autonomous</span>
                <ChevronDown size={14} className="text-muted-foreground" />
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">Initial Balance ($)</label>
              <div className="bg-secondary border border-border rounded-lg px-3 py-2">
                <input type="text" defaultValue="10000" className="w-full bg-transparent text-sm outline-none" />
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">Risk per Trade (%)</label>
              <div className="bg-secondary border border-border rounded-lg px-3 py-2">
                <input type="text" defaultValue="1.0" className="w-full bg-transparent text-sm outline-none" />
              </div>
            </div>
          </div>

          <button
            onClick={() => setHasResult(true)}
            className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2.5 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            <Play size={14} />
            Run Backtest
          </button>
        </div>

        {/* Results */}
        {hasResult ? (
          <div className="bg-card border border-border rounded-xl p-5">
            <h2 className="font-semibold text-sm mb-4">Backtest Results</h2>
            <div className="grid grid-cols-4 gap-3 mb-5">
              {[
                { label: "Net P&L",       value: "+$2,341.20", positive: true },
                { label: "Win Rate",      value: "58.3%",      positive: true },
                { label: "Profit Factor", value: "1.82",       positive: true },
                { label: "Max Drawdown",  value: "-12.4%",     positive: false },
                { label: "Total Trades",  value: "187",        positive: null },
                { label: "Avg Win",       value: "$38.42",     positive: true },
                { label: "Avg Loss",      value: "-$21.18",    positive: false },
                { label: "Sharpe Ratio",  value: "1.24",       positive: true },
              ].map((m) => (
                <div key={m.label} className="bg-secondary/40 border border-border rounded-lg p-3">
                  <p className="text-[11px] text-muted-foreground mb-1">{m.label}</p>
                  <p className={`text-lg font-bold ${
                    m.positive === true ? "text-green-400" :
                    m.positive === false ? "text-red-400" : ""
                  }`}>
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
            <div className="h-32 bg-secondary/30 border border-border rounded-lg flex items-center justify-center">
              <p className="text-xs text-muted-foreground">Equity curve chart</p>
            </div>
          </div>
        ) : (
          <div className="bg-card border border-border rounded-xl p-8 flex items-center justify-center h-40">
            <p className="text-sm text-muted-foreground">Configure and run a backtest to see results</p>
          </div>
        )}
      </div>
    </div>
  )
}
