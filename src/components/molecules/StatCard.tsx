import { cn } from "@/lib/utils"
import type { ElementType, ReactNode } from "react"

interface StatCardProps {
  label: string
  value: string
  icon: ElementType
  iconColor?: string
  iconBg?: string
  valueColor?: string
  subtext?: string
  children?: ReactNode
}

export function StatCard({
  label,
  value,
  icon: Icon,
  iconColor = "text-primary",
  iconBg = "bg-primary/15",
  valueColor,
  subtext,
  children,
}: StatCardProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-muted-foreground">{label}</span>
        <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", iconBg)}>
          <Icon size={14} className={iconColor} />
        </div>
      </div>
      <p className={cn("text-2xl font-bold", valueColor)}>{value}</p>
      {subtext && <p className="text-xs text-muted-foreground mt-1">{subtext}</p>}
      {children}
    </div>
  )
}
