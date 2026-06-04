type Platform = "mt5" | "binance"

const MT5Icon = () => (
  <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-xs font-bold text-black shrink-0">
    S
  </div>
)

const BinanceIcon = () => (
  <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center shrink-0">
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-black">
      <path d="M12 1.5L8.25 5.25 12 9l3.75-3.75L12 1.5zM4.5 9.75L.75 13.5l3.75 3.75L8.25 13.5 4.5 9.75zm15 0L15.75 13.5l3.75 3.75 3.75-3.75L19.5 9.75zM12 9.75L8.25 13.5 12 17.25l3.75-3.75L12 9.75zm0 9l-3.75 3.75L12 24l3.75-2.25L12 18.75z" />
    </svg>
  </div>
)

const PLATFORM_CONFIG: Record<Platform, { label: string; Icon: () => JSX.Element }> = {
  mt5:     { label: "MT5",     Icon: MT5Icon },
  binance: { label: "BINANCE", Icon: BinanceIcon },
}

interface AccountBalanceProps {
  platform: Platform
  balance: string
}

export function AccountBalance({ platform, balance }: AccountBalanceProps) {
  const { label, Icon } = PLATFORM_CONFIG[platform]
  return (
    <div className="flex items-center gap-3">
      <Icon />
      <div>
        <p className="text-[11px] text-muted-foreground uppercase tracking-wide">{label}</p>
        <p className="text-sm font-bold">{balance}</p>
      </div>
    </div>
  )
}
