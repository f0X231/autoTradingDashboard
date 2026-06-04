import { useState } from "react"
import { Database, Play, ChevronDown, ChevronRight, Zap } from "lucide-react"
import { SymbolTab } from "@/components/molecules/SymbolTab"

const SYMBOLS = [
  { id: "gold",  label: "Gold (XAUUSD)",    dot: "#f59e0b" },
  { id: "oil",   label: "WTI Oil",           dot: "#6b7280" },
  { id: "btc",   label: "Bitcoin (Binance)", dot: "#a3e635" },
  { id: "usdjpy",label: "USD/JPY",           dot: "#6b7280" },
]

const TOP_FEATURES = [
  { name: "atr_14",           importance: 245533, pct: 100 },
  { name: "atr_pct",          importance: 151382, pct: 62 },
  { name: "atr_percentile",   importance: 128948, pct: 53 },
  { name: "volume_sma_ratio", importance: 116730, pct: 47 },
  { name: "price_vs_sma20",   importance: 98421,  pct: 40 },
  { name: "rsi_14",           importance: 87654,  pct: 36 },
  { name: "bb_width",         importance: 76543,  pct: 31 },
  { name: "macd_signal",      importance: 65432,  pct: 27 },
]

export default function MLModel() {
  const [activeSymbol, setActiveSymbol] = useState("btc")
  const [collectTf] = useState("H1")
  const [trainTf] = useState("H1")
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [fromDate, setFromDate] = useState("01/04/2025")
  const [toDate, setToDate] = useState("12/04/2026")

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-border">
        <h1 className="text-xl font-semibold">ML Model</h1>
        <p className="text-xs text-muted-foreground">Train and manage LightGBM signal model per symbol</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {/* Symbol tabs */}
        <div className="flex gap-2">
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

        {/* Step 1: Collect Data */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-xs font-bold text-primary">
                1
              </div>
              <h2 className="font-semibold text-sm text-primary">Collect Data</h2>
            </div>
            <span className="text-xs text-muted-foreground">9,000 bars collected</span>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs bg-secondary border border-border px-2.5 py-1 rounded-full text-muted-foreground">
              H1 9,000 bars
            </span>
          </div>

          <div className="flex gap-3 items-end">
            <div className="flex-1">
              <label className="text-xs text-muted-foreground mb-1.5 block">From</label>
              <div className="flex items-center gap-2 bg-secondary border border-border rounded-lg px-3 py-2">
                <input
                  type="text"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="flex-1 bg-transparent text-sm outline-none"
                />
                <span className="text-muted-foreground">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth={2}>
                    <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18"/>
                  </svg>
                </span>
              </div>
            </div>
            <div className="flex-1">
              <label className="text-xs text-muted-foreground mb-1.5 block">To</label>
              <div className="flex items-center gap-2 bg-secondary border border-border rounded-lg px-3 py-2">
                <input
                  type="text"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="flex-1 bg-transparent text-sm outline-none"
                />
                <span className="text-muted-foreground">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth={2}>
                    <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18"/>
                  </svg>
                </span>
              </div>
            </div>
            <div className="w-28">
              <label className="text-xs text-muted-foreground mb-1.5 block">Timeframe</label>
              <div className="flex items-center gap-1 bg-secondary border border-border rounded-lg px-3 py-2">
                <span className="text-sm flex-1">{collectTf}</span>
                <ChevronDown size={14} className="text-muted-foreground" />
              </div>
            </div>
            <button className="flex items-center gap-2 bg-primary/15 border border-primary/30 text-primary px-5 py-2 rounded-lg text-sm font-medium hover:bg-primary/25 transition-colors">
              <Database size={14} />
              Collect
            </button>
          </div>
        </div>

        {/* Step 2: Train Model */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-xs font-bold text-primary">
                2
              </div>
              <h2 className="font-semibold text-sm text-primary">Train Model</h2>
            </div>
            <span className="text-xs font-medium text-primary bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-full">
              Model Ready
            </span>
          </div>

          <div className="flex gap-3 items-end mb-4">
            <div className="flex-1">
              <label className="text-xs text-muted-foreground mb-1.5 block">Train From</label>
              <div className="flex items-center gap-2 bg-secondary border border-border rounded-lg px-3 py-2">
                <input type="text" value="01/04/2025" readOnly className="flex-1 bg-transparent text-sm outline-none" />
                <span className="text-muted-foreground">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth={2}>
                    <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18"/>
                  </svg>
                </span>
              </div>
            </div>
            <div className="flex-1">
              <label className="text-xs text-muted-foreground mb-1.5 block">Train To</label>
              <div className="flex items-center gap-2 bg-secondary border border-border rounded-lg px-3 py-2">
                <input type="text" value="12/04/2026" readOnly className="flex-1 bg-transparent text-sm outline-none" />
                <span className="text-muted-foreground">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth={2}>
                    <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18"/>
                  </svg>
                </span>
              </div>
            </div>
            <div className="w-28">
              <label className="text-xs text-muted-foreground mb-1.5 block">Timeframe</label>
              <div className="flex items-center gap-1 bg-secondary border border-border rounded-lg px-3 py-2">
                <span className="text-sm flex-1">{trainTf}</span>
                <ChevronDown size={14} className="text-muted-foreground" />
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ChevronRight size={12} className={`transition-transform ${showAdvanced ? "rotate-90" : ""}`} />
            Advanced Parameters
          </button>

          {showAdvanced && (
            <div className="grid grid-cols-3 gap-3 mb-4 p-3 bg-secondary/50 rounded-lg border border-border">
              {[
                { label: "n_estimators", value: "500" },
                { label: "max_depth", value: "6" },
                { label: "learning_rate", value: "0.05" },
                { label: "min_child_samples", value: "20" },
                { label: "feature_fraction", value: "0.8" },
                { label: "bagging_fraction", value: "0.8" },
              ].map((p) => (
                <div key={p.label}>
                  <label className="text-[10px] text-muted-foreground mb-1 block">{p.label}</label>
                  <input
                    type="text"
                    defaultValue={p.value}
                    className="w-full bg-card border border-border rounded px-2.5 py-1.5 text-xs outline-none focus:border-primary/50"
                  />
                </div>
              ))}
            </div>
          )}

          <button className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2.5 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors">
            <Play size={14} />
            Train BTCUSD Model
          </button>
        </div>

        {/* Step 3: Model & Predict */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-xs font-bold text-primary">
              3
            </div>
            <h2 className="font-semibold text-sm text-primary">Model &amp; Predict</h2>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Top Features */}
            <div className="bg-secondary/30 border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Top Features</span>
                <span className="text-[10px] text-muted-foreground">H1 | 2025-04-01 to 2026-01-22</span>
              </div>
              <div className="space-y-2">
                {TOP_FEATURES.map((f) => (
                  <div key={f.name} className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground font-mono w-36 shrink-0">{f.name}</span>
                    <div className="flex-1 bg-muted rounded-full h-1.5">
                      <div
                        className="h-1.5 rounded-full bg-primary"
                        style={{ width: `${f.pct}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground w-12 text-right">{f.importance.toLocaleString()}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Prediction */}
            <div className="bg-secondary/30 border border-border rounded-lg p-4 flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-4">Live Prediction</span>
              <div className="flex-1 flex flex-col items-center justify-center gap-4">
                <button className="flex items-center gap-2 bg-primary/15 border border-primary/30 text-primary px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-primary/25 transition-colors">
                  <Zap size={14} />
                  Run Prediction
                </button>
                <p className="text-xs text-muted-foreground text-center">
                  Run a prediction to see the model's current signal
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
