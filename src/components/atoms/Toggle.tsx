import { cn } from "@/lib/utils"

interface ToggleProps {
  checked: boolean
  onChange: () => void
  className?: string
}

export function Toggle({ checked, onChange, className }: ToggleProps) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={cn(
        "w-10 h-5 rounded-full relative transition-colors shrink-0",
        checked ? "bg-primary" : "bg-muted",
        className,
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all",
          checked ? "left-5" : "left-0.5",
        )}
      />
    </button>
  )
}
