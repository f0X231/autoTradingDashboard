import { RefreshCw } from "lucide-react"
import { ServiceCard } from "@/components/molecules/ServiceCard"

const SERVICES = [
  {
    id: "anthropic",
    name: "Anthropic API",
    description: "Claude AI for market analysis and autonomous trading decisions",
    tools: 18,
    connected: true,
    iconColor: "text-orange-400",
    iconBg: "bg-orange-400/10",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017L3.675 20H0L6.57 3.52zm4.132 9.959L8.453 7.687 6.205 13.479h4.496z" />
      </svg>
    ),
  },
  {
    id: "mt5",
    name: "MT5 Bridge",
    description: "MetaTrader 5 bridge for GOLD, OilCash, USDJPY order execution",
    tools: 6,
    connected: true,
    iconColor: "text-blue-400",
    iconBg: "bg-blue-400/10",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
        <path d="M3 3h18v4H3V3zm0 7h9v2H3v-2zm0 5h9v2H3v-2zm11-5h7l-3.5 6-3.5-6z" />
      </svg>
    ),
  },
  {
    id: "binance",
    name: "Binance",
    description: "Cryptocurrency exchange for BTCUSD trading",
    tools: 3,
    connected: true,
    iconColor: "text-yellow-400",
    iconBg: "bg-yellow-400/10",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
        <path d="M12 1.5L8.25 5.25 12 9l3.75-3.75L12 1.5zM4.5 9.75L.75 13.5l3.75 3.75L8.25 13.5 4.5 9.75zm15 0L15.75 13.5l3.75 3.75 3.75-3.75L19.5 9.75zM12 9.75L8.25 13.5 12 17.25l3.75-3.75L12 9.75zm0 9l-3.75 3.75L12 24l3.75-2.25L12 18.75z" />
      </svg>
    ),
  },
  {
    id: "telegram",
    name: "Telegram",
    description: "Send trade alerts and notifications to Telegram",
    tools: 1,
    connected: true,
    iconColor: "text-sky-400",
    iconBg: "bg-sky-400/10",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
]

export default function Integration() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-6 py-4 border-b border-border">
        <div>
          <h1 className="text-xl font-semibold">Integration</h1>
          <p className="text-xs text-muted-foreground">Connect external services to enable agent capabilities</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors">
          <RefreshCw size={14} />
          Test All
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-2 gap-4">
          {SERVICES.map((s) => (
            <ServiceCard key={s.id} {...s} />
          ))}
        </div>
      </div>
    </div>
  )
}
