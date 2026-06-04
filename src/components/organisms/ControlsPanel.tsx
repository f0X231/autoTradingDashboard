import { Play, Square, AlertOctagon, ChevronDown } from "lucide-react"
import { Toggle } from "@/components/atoms/Toggle"

interface ControlsPanelProps {
  running: boolean
  paperTrade: boolean
  onStart: () => void
  onStop: () => void
  onPaperTradeToggle: () => void
}

export function ControlsPanel({
  running,
  paperTrade,
  onStart,
  onStop,
  onPaperTradeToggle,
}: ControlsPanelProps) {
  return (
    <div className="w-[220px] shrink-0 bg-card border border-border rounded-xl p-4 space-y-4">
      <p className="text-sm font-semibold">Controls</p>

      {/* Start / Stop */}
      <div className="flex gap-2">
        <button
          onClick={onStart}
          className="flex-1 flex items-center justify-center gap-1.5 bg-primary text-primary-foreground py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          <Play size={13} />
          Start
        </button>
        <button
          onClick={onStop}
          className="flex-1 flex items-center justify-center gap-1.5 border border-border text-muted-foreground py-2 rounded-lg text-sm font-semibold hover:text-foreground transition-colors"
        >
          <Square size={13} />
          Stop
        </button>
      </div>

      {/* Emergency Stop */}
      <button className="w-full flex items-center justify-center gap-2 bg-destructive/20 border border-destructive/40 text-destructive py-2 rounded-lg text-sm font-semibold hover:bg-destructive/30 transition-colors">
        <AlertOctagon size={14} />
        Emergency Stop
      </button>

      {/* Paper Trade */}
      <div className="flex items-center justify-between pt-1">
        <span className="text-xs text-muted-foreground">Paper Trade</span>
        <Toggle checked={paperTrade} onChange={onPaperTradeToggle} />
      </div>

      {/* Settings */}
      <div className="space-y-2 pt-1 border-t border-border text-xs">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Mode</span>
          <span className="font-medium">{running ? "Running" : "AI Autonomous"}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Symbol</span>
          <span className="font-medium font-mono">BTCUSD</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Timeframe</span>
          <button className="flex items-center gap-1 bg-secondary border border-border px-2 py-0.5 rounded text-xs font-medium">
            M15 <ChevronDown size={10} />
          </button>
        </div>
      </div>
    </div>
  )
}
