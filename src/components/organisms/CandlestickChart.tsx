// Seeded pseudo-random for deterministic mock candles
function seededRandom(seed: number) {
  const x = Math.sin(seed + 1) * 10000
  return x - Math.floor(x)
}

export const CANDLE_DATA = Array.from({ length: 70 }, (_, i) => {
  const r1 = seededRandom(i * 4 + 1)
  const r2 = seededRandom(i * 4 + 2)
  const r3 = seededRandom(i * 4 + 3)
  const r4 = seededRandom(i * 4 + 4)
  const trend = 75500 - (i / 70) * 3800
  const open  = trend + (r1 - 0.5) * 700
  const close = open + (r2 - 0.52) * 520
  const high  = Math.max(open, close) + r3 * 200
  const low   = Math.min(open, close) - r4 * 200
  return { open, close, high, low }
})

export function CandlestickChart() {
  const W = 900
  const H = 260
  const PAD_RIGHT = 72
  const PAD_TOP = 10
  const PAD_BOTTOM = 10
  const chartW = W - PAD_RIGHT
  const chartH = H - PAD_TOP - PAD_BOTTOM

  const allPrices = CANDLE_DATA.flatMap((c) => [c.high, c.low])
  const minPrice  = Math.min(...allPrices)
  const maxPrice  = Math.max(...allPrices)
  const range     = maxPrice - minPrice

  const toY = (price: number) =>
    PAD_TOP + chartH - ((price - minPrice) / range) * chartH

  const count      = CANDLE_DATA.length
  const slotW      = chartW / count
  const bodyW      = Math.max(2, slotW * 0.55)
  const lastClose  = CANDLE_DATA[count - 1].close
  const currentY   = toY(lastClose)

  const yLabels = Array.from({ length: 6 }, (_, i) => ({
    price: minPrice + (range / 5) * (5 - i),
    y:     toY(minPrice + (range / 5) * (5 - i)),
  }))

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" preserveAspectRatio="none">
      {/* Grid */}
      {yLabels.map(({ y }, i) => (
        <line key={i} x1={0} y1={y} x2={chartW} y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth={1} />
      ))}

      {/* Candles */}
      {CANDLE_DATA.map((c, i) => {
        const x      = (i + 0.5) * slotW
        const bull   = c.close >= c.open
        const color  = bull ? "#22c55e" : "#ef4444"
        const top    = toY(Math.max(c.open, c.close))
        const bot    = toY(Math.min(c.open, c.close))
        const bodyH  = Math.max(1, bot - top)
        return (
          <g key={i}>
            <line x1={x} y1={toY(c.high)} x2={x} y2={toY(c.low)} stroke={color} strokeWidth={1} />
            <rect x={x - bodyW / 2} y={top} width={bodyW} height={bodyH} fill={color} opacity={0.9} />
          </g>
        )
      })}

      {/* Current price line */}
      <line x1={0} y1={currentY} x2={chartW} y2={currentY} stroke="#ef4444" strokeWidth={1} strokeDasharray="4 3" />

      {/* Price tag */}
      <rect x={chartW} y={currentY - 9} width={PAD_RIGHT - 2} height={18} fill="#ef4444" rx={3} />
      <text x={chartW + PAD_RIGHT / 2 - 1} y={currentY + 4.5} textAnchor="middle" fill="white" fontSize={9} fontFamily="monospace">
        {lastClose.toFixed(2)}
      </text>

      {/* Y-axis labels */}
      {yLabels.map(({ price, y }, i) => (
        <text key={i} x={chartW + 4} y={y + 4} fill="rgba(255,255,255,0.35)" fontSize={8.5} fontFamily="monospace">
          {price.toFixed(2)}
        </text>
      ))}
    </svg>
  )
}
