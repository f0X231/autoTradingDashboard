// Mock 7-day sentiment history data (step-chart style)
const HISTORY_POINTS = [
  { t: 0,  v: 0.6 },  { t: 2,  v: 0.8 },  { t: 6,  v: 0.8 },
  { t: 8,  v: 0.0 },  { t: 12, v: 0.8 },  { t: 16, v: 0.8 },
  { t: 18, v: -1.0 }, { t: 22, v: 0.8 },  { t: 26, v: 0.8 },
  { t: 28, v: 0.0 },  { t: 32, v: 0.8 },  { t: 34, v: -0.6 },
  { t: 38, v: 0.8 },  { t: 42, v: 0.8 },  { t: 46, v: 0.8 },
  { t: 50, v: 0.8 },  { t: 54, v: 0.8 },  { t: 58, v: 0.8 },
  { t: 62, v: 0.8 },  { t: 66, v: 0.8 },  { t: 70, v: 0.0 },
]

const X_LABELS = [
  { t: 0,  label: "8 Apr" },  { t: 10, label: "9 Apr" },
  { t: 20, label: "9 Apr" },  { t: 30, label: "10 Apr" },
  { t: 40, label: "10 Apr" }, { t: 50, label: "10 Apr" },
  { t: 60, label: "11 Apr" }, { t: 70, label: "11 Apr" },
]

export function SentimentHistoryChart() {
  const W   = 500
  const H   = 160
  const PAD = { top: 10, right: 8, bottom: 20, left: 8 }
  const cW  = W - PAD.left - PAD.right
  const cH  = H - PAD.top  - PAD.bottom
  const totalT = 72

  const toX = (t: number) => PAD.left + (t / totalT) * cW
  const toY = (v: number) => PAD.top  + cH / 2 - (v / 1) * (cH / 2)

  // Build step-line path
  let d = ""
  for (let i = 0; i < HISTORY_POINTS.length; i++) {
    const p  = HISTORY_POINTS[i]
    const nx = i < HISTORY_POINTS.length - 1 ? toX(HISTORY_POINTS[i + 1].t) : toX(totalT)
    d += i === 0 ? `M ${toX(p.t)} ${toY(p.v)}` : ` L ${toX(p.t)} ${toY(p.v)}`
    d += ` L ${nx} ${toY(p.v)}`
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" preserveAspectRatio="none">
      {/* Zero line */}
      <line x1={PAD.left} y1={toY(0)} x2={W - PAD.right} y2={toY(0)}
        stroke="rgba(255,255,255,0.1)" strokeWidth={1} strokeDasharray="3 3" />
      {/* Sentiment step-line */}
      <path d={d} fill="none" stroke="#a3e635" strokeWidth={1.5} />
      {/* X labels */}
      {X_LABELS.map((l, i) => (
        <text key={i} x={toX(l.t)} y={H - 4} fill="#4b5563" fontSize={7.5} textAnchor="middle">
          {l.label}
        </text>
      ))}
      {/* Y labels */}
      <text x={PAD.left} y={toY(1)  + 4} fill="#4b5563" fontSize={7.5}>1</text>
      <text x={PAD.left} y={toY(0)  + 4} fill="#4b5563" fontSize={7.5}>0</text>
      <text x={PAD.left} y={toY(-1) + 4} fill="#4b5563" fontSize={7.5}>-1</text>
    </svg>
  )
}
