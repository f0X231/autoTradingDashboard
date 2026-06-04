import { cn } from "@/lib/utils"

type DotSize = "sm" | "md" | "lg"

const sizeMap: Record<DotSize, string> = {
  sm: "w-1.5 h-1.5",
  md: "w-2 h-2",
  lg: "w-2.5 h-2.5",
}

interface StatusDotProps {
  color: string
  size?: DotSize
  className?: string
}

export function StatusDot({ color, size = "md", className }: StatusDotProps) {
  return (
    <span
      className={cn("rounded-full shrink-0", sizeMap[size], className)}
      style={{ backgroundColor: color }}
    />
  )
}
