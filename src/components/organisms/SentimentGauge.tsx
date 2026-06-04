interface SentimentGaugeProps {
  value?: number // -1 to +1
}

export function SentimentGauge({ value = 0 }: SentimentGaugeProps) {
  const clamped = Math.max(-1, Math.min(1, value))
  const cx = 120
  const cy = 120
  const r  = 80

  const toRad = (deg: number) => (deg * Math.PI) / 180
  const startDeg = 210
  const endDeg   = 330

  const arcPath = (fromDeg: number, toDeg: number, R: number) => {
    const x1 = cx + R * Math.cos(toRad(fromDeg))
    const y1 = cy + R * Math.sin(toRad(fromDeg))
    const x2 = cx + R * Math.cos(toRad(toDeg))
    const y2 = cy + R * Math.sin(toRad(toDeg))
    const large = Math.abs(toDeg - fromDeg) > 180 ? 1 : 0
    return `M ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2}`
  }

  // Maps -1→210°, 0→270°, +1→330°
  const needleDeg = 270 + clamped * 60
  const needleLen = 64
  const tipX = cx + needleLen * Math.cos(toRad(needleDeg))
  const tipY = cy + needleLen * Math.sin(toRad(needleDeg))

  const polarX = (deg: number) => cx + r * Math.cos(toRad(deg))
  const polarY = (deg: number) => cy + r * Math.sin(toRad(deg))

  const label = clamped > 0.3 ? "BULLISH" : clamped < -0.3 ? "BEARISH" : "NEUTRAL"

  return (
    <svg viewBox="0 0 240 170" className="w-full max-w-[260px] mx-auto">
      {/* Track */}
      <path d={arcPath(startDeg, endDeg, r)} fill="none" stroke="#1f2937" strokeWidth={14} strokeLinecap="round" />
      {/* Active arc */}
      <path d={arcPath(startDeg, needleDeg, r)} fill="none" stroke="#a3e635" strokeWidth={14} strokeLinecap="round" />
      {/* Needle */}
      <line x1={cx} y1={cy} x2={tipX} y2={tipY} stroke="#a3e635" strokeWidth={2.5} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={5} fill="#a3e635" />
      {/* Range labels */}
      <text x={polarX(startDeg) - 5} y={polarY(startDeg) + 4} fill="#6b7280" fontSize={11} textAnchor="middle">-1</text>
      <text x={polarX(270)}         y={polarY(270) - 10}      fill="#6b7280" fontSize={11} textAnchor="middle">0</text>
      <text x={polarX(endDeg) + 5}  y={polarY(endDeg) + 4}   fill="#6b7280" fontSize={11} textAnchor="middle">+1</text>
      {/* Value */}
      <text x={cx} y={cy + 26} fill="#a3e635" fontSize={28} fontWeight="bold" textAnchor="middle" fontFamily="monospace">
        {value.toFixed(2)}
      </text>
      <text x={cx} y={cy + 42} fill="#6b7280" fontSize={10} textAnchor="middle" letterSpacing="2">
        {label}
      </text>
    </svg>
  )
}
