import { Toggle } from "@/components/atoms/Toggle"

interface ToggleRowProps {
  label: string
  desc: string
  enabled: boolean
  onChange: () => void
}

export function ToggleRow({ label, desc, enabled, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-border last:border-0">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
      </div>
      <Toggle checked={enabled} onChange={onChange} />
    </div>
  )
}
