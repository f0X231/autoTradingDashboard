import { Download } from "lucide-react"
import { Badge } from "@/components/atoms/Badge"

export interface Trade {
  date: string
  symbol: string
  type: "BUY" | "SELL"
  lot: number
  open: number
  close: number
  pnl: number
  strategy: string
}

interface TradeTableProps {
  trades: Trade[]
}

export function TradeTable({ trades }: TradeTableProps) {
  const totalPnl = trades.reduce((s, t) => s + t.pnl, 0)
  const wins     = trades.filter((t) => t.pnl > 0).length
  const losses   = trades.filter((t) => t.pnl < 0).length

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3 border-b border-border">
        <span className="text-sm font-semibold">Trades ({trades.length})</span>
        <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground border border-border px-3 py-1.5 rounded-lg transition-colors">
          <Download size={12} />
          Export CSV
        </button>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            {["Time", "Symbol", "Type", "Lot", "Open", "Close", "P&L", "Strategy", "AI"].map((h) => (
              <th key={h} className="text-left px-5 py-3 text-xs font-medium text-muted-foreground">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* Summary row */}
          <tr className="border-b border-border bg-secondary/20">
            <td colSpan={5} className="px-5 py-2 text-xs text-muted-foreground">
              Total ({trades.length} trades · {wins}W / {losses}L)
            </td>
            <td colSpan={4} className={`px-5 py-2 text-sm font-bold ${totalPnl >= 0 ? "text-green-400" : "text-red-400"}`}>
              {totalPnl.toFixed(2)}
            </td>
          </tr>

          {trades.map((t, i) => (
            <tr key={i} className="border-b border-border last:border-0 hover:bg-white/[0.02] transition-colors">
              <td className="px-5 py-3 text-xs text-muted-foreground">{t.date}</td>
              <td className="px-5 py-3 font-medium">{t.symbol}</td>
              <td className="px-5 py-3">
                <Badge variant={t.type === "BUY" ? "buy" : "sell"} border={false}>
                  {t.type}
                </Badge>
              </td>
              <td className="px-5 py-3 font-mono">{t.lot}</td>
              <td className="px-5 py-3 font-mono">{t.open.toFixed(2)}</td>
              <td className="px-5 py-3 font-mono">{t.close.toFixed(2)}</td>
              <td className={`px-5 py-3 font-semibold font-mono ${t.pnl >= 0 ? "text-green-400" : "text-red-400"}`}>
                {t.pnl.toFixed(2)}
              </td>
              <td className="px-5 py-3 text-xs text-muted-foreground">{t.strategy}</td>
              <td className="px-5 py-3 text-xs text-muted-foreground">—</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
