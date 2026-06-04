import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

type BadgeVariant = "connected" | "buy" | "sell" | "warning" | "neutral" | "info" | "default"

const variantStyles: Record<BadgeVariant, string> = {
  connected: "bg-green-400/10 text-green-400 border-green-400/20",
  buy:       "text-green-400 font-semibold",
  sell:      "text-red-400 font-semibold",
  warning:   "bg-amber-400/10 text-amber-400 border-amber-400/20",
  neutral:   "bg-secondary text-muted-foreground border-border",
  info:      "bg-blue-400/10 text-blue-400 border-blue-400/20",
  default:   "bg-secondary text-foreground border-border",
}

interface BadgeProps {
  variant?: BadgeVariant
  children: ReactNode
  className?: string
  border?: boolean
}

export function Badge({ variant = "default", children, className, border = true }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full",
        border && "border",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
