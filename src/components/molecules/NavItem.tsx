import { cn } from "@/lib/utils"
import type { ElementType } from "react"

interface NavItemProps {
  icon: ElementType
  label: string
  active: boolean
  onClick: () => void
}

export function NavItem({ icon: Icon, label, active, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
        active
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:text-foreground hover:bg-white/5",
      )}
    >
      <Icon size={16} className="shrink-0" />
      {label}
    </button>
  )
}
