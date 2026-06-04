import { RefreshCw, Globe, Calendar } from "lucide-react"

const INDICATORS = [
  { label: "Trade Weighted USD Index (DXY proxy)", value: "120.66", date: "2026-04-03" },
  { label: "Fed Funds Upper Target Rate",           value: "3.75",   date: "2026-04-11" },
  { label: "CPI All Urban Consumers",               value: "330.29", date: "2026-03-01" },
  { label: "10Y-2Y Treasury Spread",                value: "0.50",   date: "2026-04-10" },
  { label: "10-Year Treasury Constant Maturity Rate",value: "4.29",  date: "2026-04-09" },
  { label: "S&P 500 Index",                         value: "6816.89",date: "2026-04-10" },
]

const EVENTS = [
  {
    tag: "NFP",
    tagColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    title: "Non-Farm Payrolls",
    desc: "Employment data — strong USD = bearish gold",
    date: "2026-05-01",
    daysAway: 19,
  },
  {
    tag: "FOMC",
    tagColor: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    title: "FOMC Meeting Decision",
    desc: "Fed rate decision — high volatility expected for gold",
    date: "2026-05-07",
    daysAway: 25,
  },
  {
    tag: "CPI",
    tagColor: "bg-red-500/20 text-red-300 border-red-500/30",
    title: "CPI Release",
    desc: "Inflation data — high CPI = bullish gold",
    date: "2026-05-12",
    daysAway: 30,
  },
]

export default function MacroData() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-6 py-4 border-b border-border">
        <div>
          <h1 className="text-xl font-semibold">Macro Data</h1>
          <p className="text-xs text-muted-foreground">Economic indicators and gold correlations</p>
        </div>
        <button className="flex items-center gap-2 border border-border text-muted-foreground hover:text-foreground px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          <RefreshCw size={14} />
          Refresh FRED Data
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {/* Economic Indicators */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Globe size={15} className="text-primary" />
            <h2 className="font-semibold text-sm">Economic Indicators (Latest)</h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {INDICATORS.map((ind) => (
              <div key={ind.label} className="bg-secondary/40 border border-border rounded-lg p-4">
                <p className="text-[11px] text-muted-foreground leading-snug mb-2">{ind.label}</p>
                <p className="text-2xl font-bold">{ind.value}</p>
                <p className="text-[11px] text-muted-foreground mt-1">{ind.date}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Gold Correlations */}
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <RefreshCw size={14} className="text-primary" />
              <h2 className="font-semibold text-sm">Gold Correlations (90 days)</h2>
            </div>
            <div className="h-40 flex items-center justify-center">
              <p className="text-sm text-muted-foreground">Collect macro data to see correlations</p>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Calendar size={14} className="text-primary" />
              <h2 className="font-semibold text-sm">Upcoming Economic Events</h2>
            </div>
            <div className="space-y-3">
              {EVENTS.map((ev) => (
                <div key={ev.tag} className="bg-secondary/30 border border-border rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold border px-1.5 py-0.5 rounded ${ev.tagColor}`}>
                        {ev.tag}
                      </span>
                      <span className="text-sm font-medium">{ev.title}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{ev.daysAway}d</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{ev.desc}</p>
                  <p className="text-[11px] text-muted-foreground mt-1">{ev.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
