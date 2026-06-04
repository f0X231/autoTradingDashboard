import { Sparkles, BarChart2 } from "lucide-react"
import { SentimentGauge } from "@/components/organisms/SentimentGauge"
import { SentimentHistoryChart } from "@/components/organisms/SentimentHistoryChart"

export default function AIInsights() {
  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-border">
        <h1 className="text-xl font-semibold">AI Insights</h1>
        <p className="text-xs text-muted-foreground">Sentiment analysis and strategy optimization</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {/* Top row */}
        <div className="grid grid-cols-2 gap-4">
          {/* Current Sentiment */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h2 className="text-sm font-semibold mb-4">Current Sentiment</h2>
            <div className="flex flex-col items-center">
              <SentimentGauge value={0} />
              <div className="mt-3 flex items-center gap-2 bg-secondary border border-border rounded-full px-4 py-1.5 text-sm">
                <span className="text-muted-foreground">—</span>
                <span className="font-medium">Neutral</span>
                <span className="font-mono font-bold">0.00</span>
                <span className="text-muted-foreground">0%</span>
              </div>
              <p className="text-xs text-muted-foreground mt-3">Updated: 12/04/2026, 19:02:31</p>
            </div>
          </div>

          {/* Sentiment History */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h2 className="text-sm font-semibold mb-4">Sentiment History (7 days)</h2>
            <div className="h-[180px]">
              <SentimentHistoryChart />
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="h-40 flex flex-col items-center justify-center gap-3">
              <Sparkles size={28} className="text-muted-foreground" />
              <p className="text-sm text-muted-foreground">No optimization runs yet</p>
              <button className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors">
                <Sparkles size={13} />
                Run Optimization
              </button>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <BarChart2 size={14} className="text-primary" />
              <h2 className="text-sm font-semibold">AI Performance Attribution</h2>
            </div>
            <div className="h-32 flex flex-col items-center justify-center gap-2">
              <BarChart2 size={28} className="text-muted-foreground/30" />
              <p className="text-xs text-muted-foreground text-center">
                Performance attribution will appear after<br />enough trades with AI filter enabled
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
