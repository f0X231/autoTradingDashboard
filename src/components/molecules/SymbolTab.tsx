import { cn } from "@/lib/utils"
import { StatusDot } from "@/components/atoms/StatusDot"

interface SymbolTabProps {
  label: string
  dot?: string
  active: boolean
  onClick: () => void
}

export function SymbolTab({ label, dot, active, onClick }: SymbolTabProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-colors",
        active
          ? "border-primary text-foreground bg-primary/10"
          : "border-border text-muted-foreground hover:text-foreground hover:border-white/20",
      )}
    >
      {dot && <StatusDot color={dot} />}
      {label}
    </button>
  )
}
