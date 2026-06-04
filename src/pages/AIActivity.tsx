import { Activity, Brain, TrendingUp, AlertTriangle, CheckCircle2, Clock } from "lucide-react"

const ACTIVITY_LOG = [
  {
    type: "analysis",
    icon: Brain,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    title: "Market Analysis — BTCUSD",
    desc: "Analyzed 15M chart. RSI: 42.3, MACD bearish crossover detected. Sentiment: Neutral (0.00). No signal generated.",
    time: "19:02:31",
    date: "12/04/2026",
  },
  {
    type: "signal",
    icon: TrendingUp,
    color: "text-primary",
    bg: "bg-primary/10",
    title: "ML Signal — BTCUSD SELL",
    desc: "LightGBM model predicts bearish momentum with confidence 0.72. ATR-based position sizing: 0.05 lot.",
    time: "18:45:12",
    date: "12/04/2026",
  },
  {
    type: "warning",
    icon: AlertTriangle,
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    title: "High Spread Warning — XAUUSD",
    desc: "Current spread (4.2 pips) exceeds threshold (3.0 pips). Trade execution paused for this symbol.",
    time: "18:30:00",
    date: "12/04/2026",
  },
  {
    type: "trade",
    icon: CheckCircle2,
    color: "text-green-400",
    bg: "bg-green-400/10",
    title: "Order Executed — GOLD BUY 0.06",
    desc: "Entry: 4774.42 | SL: 4755.00 | TP: 4810.00 | Strategy: ml_signal | MT5 ticket #1045823",
    time: "09:15:42",
    date: "09/04/2026",
  },
  {
    type: "analysis",
    icon: Brain,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    title: "Macro Context — NFP Week",
    desc: "Non-Farm Payrolls in 19 days. Reduced position sizing by 30% as a precautionary measure.",
    time: "08:00:00",
    date: "09/04/2026",
  },
  {
    type: "trade",
    icon: CheckCircle2,
    color: "text-green-400",
    bg: "bg-green-400/10",
    title: "Order Closed — GOLD BUY 0.06",
    desc: "Exit: 4757.91 | P&L: -$98.82 | Duration: 2h 14m | Closed by SL trigger.",
    time: "11:29:55",
    date: "09/04/2026",
  },
]

export default function AIActivity() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-6 py-4 border-b border-border">
        <div>
          <h1 className="text-xl font-semibold">AI Activity</h1>
          <p className="text-xs text-muted-foreground">Real-time AI decision log and reasoning</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-primary">
          <Activity size={13} />
          <span>Live monitoring</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="space-y-3">
          {ACTIVITY_LOG.map((entry, i) => {
            const Icon = entry.icon
            return (
              <div key={i} className="bg-card border border-border rounded-xl p-4 flex gap-4">
                <div className={`w-9 h-9 rounded-lg ${entry.bg} flex items-center justify-center shrink-0`}>
                  <Icon size={16} className={entry.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-sm font-semibold">{entry.title}</p>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground shrink-0">
                      <Clock size={10} />
                      {entry.date} {entry.time}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{entry.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
