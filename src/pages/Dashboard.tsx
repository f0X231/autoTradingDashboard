import { useState } from "react"
import { TrendingUp, DollarSign, Layers, Activity, Wifi } from "lucide-react"
import { SymbolTab } from "@/components/molecules/SymbolTab"
import { StatCard } from "@/components/molecules/StatCard"
import { AccountBalance } from "@/components/molecules/AccountBalance"
import { CandlestickChart } from "@/components/organisms/CandlestickChart"
import { ControlsPanel } from "@/components/organisms/ControlsPanel"

const SYMBOLS = [
  { id: "gold",   label: "Gold (XAUUSD)",    dot: "#f59e0b" },
  { id: "oil",    label: "WTI Oil",           dot: "#6b7280" },
  { id: "btc",    label: "Bitcoin (Binance)", dot: "#a3e635" },
  { id: "usdjpy", label: "USD/JPY",           dot: "#6b7280" },
  { id: "4grid",  label: "4-Grid" },
]

const TF_TABS = ["M1", "M5", "M15", "H1", "H4", "D1"]

export default function Dashboard() {
  const [activeSymbol, setActiveSymbol] = useState("btc")
  const [activeTf, setActiveTf]         = useState("M15")
  const [running, setRunning]           = useState(false)
  const [paperTrade, setPaperTrade]     = useState(false)

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-border">
        <div>
          <h1 className="text-xl font-semibold">Dashboard</h1>
          <p className="text-xs text-muted-foreground">Real-time trading overview</p>
        </div>
        <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-2 text-sm">
          <span className="text-muted-foreground font-mono text-xs">BTCUSD</span>
          <span className="font-bold font-mono text-base">71444.63</span>
          <span className="text-muted-foreground font-mono text-xs">/ 71444.64</span>
          <span className="text-muted-foreground text-xs">spd: 0.0</span>
          <span className="text-muted-foreground mx-1">|</span>
          <Wifi size={12} className="text-primary" />
          <span className="text-primary text-xs font-medium">Live</span>
        </div>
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

        {/* Account balances */}
        <div className="flex gap-4 bg-card border border-border rounded-xl px-5 py-3">
          <AccountBalance platform="mt5"     balance="$9,294.83" />
          <div className="w-px bg-border mx-2" />
          <AccountBalance platform="binance" balance="$10,000.00 USDT" />
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-4 gap-4">
          <StatCard
            label="Unrealized P&L"
            value="+$0.00"
            icon={TrendingUp}
            valueColor="text-green-400"
          />
          <StatCard
            label="Daily P&L"
            value="+$0.00"
            icon={DollarSign}
            valueColor="text-green-400"
            subtext="0W / 0L (0 trades)"
          />
          <StatCard
            label="Open Positions"
            value="0"
            icon={Layers}
          />
          <StatCard
            label="Bot Status"
            value={running ? "RUNNING" : "STOPPED"}
            icon={Activity}
            iconColor="text-amber-400"
            iconBg="bg-amber-400/15"
            valueColor={running ? "text-primary" : "text-amber-400"}
          />
        </div>

        {/* Chart + Controls */}
        <div className="flex gap-4">
          {/* Chart */}
          <div className="flex-1 bg-card border border-border rounded-xl p-4 min-w-0">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold">Bitcoin (Binance)</span>
                <span className="text-xs px-2 py-0.5 bg-muted rounded text-muted-foreground">
                  — Neutral 0.00
                </span>
              </div>
              <div className="flex gap-1">
                {TF_TABS.map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setActiveTf(tf)}
                    className={`px-2.5 py-1 text-xs rounded font-medium transition-colors ${
                      activeTf === tf
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-[280px]">
              <CandlestickChart />
            </div>
          </div>

          <ControlsPanel
            running={running}
            paperTrade={paperTrade}
            onStart={() => setRunning(true)}
            onStop={() => setRunning(false)}
            onPaperTradeToggle={() => setPaperTrade((p) => !p)}
          />
        </div>
      </div>
    </div>
  )
}
