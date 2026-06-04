import type { ReactNode } from "react"
import { CheckCircle2 } from "lucide-react"
import { Badge } from "@/components/atoms/Badge"
import { cn } from "@/lib/utils"

interface ServiceCardProps {
  name: string
  description: string
  icon: ReactNode
  iconColor: string
  iconBg: string
  tools: number
  connected: boolean
}

export function ServiceCard({
  name,
  description,
  icon,
  iconColor,
  iconBg,
  tools,
  connected,
}: ServiceCardProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-5 flex flex-col gap-4 hover:border-white/15 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center", iconBg, iconColor)}>
            {icon}
          </div>
          <div>
            <p className="font-semibold text-sm">{name}</p>
            <p className="text-xs text-muted-foreground mt-0.5 max-w-[280px] leading-relaxed">
              {description}
            </p>
          </div>
        </div>
        {connected && (
          <Badge variant="connected">
            <CheckCircle2 size={11} />
            Connected
          </Badge>
        )}
      </div>
      <div className="flex items-center justify-end pt-2 border-t border-border">
        <span className="text-xs text-muted-foreground">{tools} tools</span>
      </div>
    </div>
  )
}
