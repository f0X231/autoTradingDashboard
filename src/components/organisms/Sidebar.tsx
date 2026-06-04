import {
  LayoutDashboard,
  FlaskConical,
  History,
  Globe,
  Activity,
  Cpu,
  BarChart2,
  Plug,
  Bell,
  Sun,
  LogOut,
  TrendingUp,
} from "lucide-react"
import type { Page } from "@/App"
import { useTheme } from "@/components/theme-provider"
import { NavItem } from "@/components/molecules/NavItem"

const NAV_SECTIONS = [
  {
    heading: "OVERVIEW",
    items: [
      { id: "dashboard" as Page, label: "Dashboard", icon: LayoutDashboard },
    ],
  },
  {
    heading: "TRADING",
    items: [
      { id: "backtest" as Page, label: "Backtest", icon: FlaskConical },
      { id: "history" as Page,  label: "History",  icon: History },
    ],
  },
  {
    heading: "ANALYTICS",
    items: [
      { id: "ai-insights" as Page, label: "AI Insights",  icon: Globe },
      { id: "ai-activity" as Page, label: "AI Activity",  icon: Activity },
      { id: "ml-model" as Page,    label: "ML Model",     icon: Cpu },
      { id: "macro-data" as Page,  label: "Macro Data",   icon: BarChart2 },
    ],
  },
  {
    heading: "SYSTEM",
    items: [
      { id: "integration" as Page,   label: "Integration",   icon: Plug },
      { id: "notifications" as Page, label: "Notifications", icon: Bell },
    ],
  },
]

interface SidebarProps {
  activePage: Page
  onNavigate: (page: Page) => void
}

export function Sidebar({ activePage, onNavigate }: SidebarProps) {
  const { theme, setTheme } = useTheme()

  return (
    <aside className="w-[240px] shrink-0 flex flex-col h-full border-r border-border bg-sidebar">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-border">
        <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shrink-0">
          <TrendingUp size={18} className="text-primary-foreground" />
        </div>
        <div>
          <p className="text-sm font-bold leading-none text-foreground tracking-wide">TRADE BOT</p>
          <p className="text-[11px] text-muted-foreground mt-0.5">Multi-Symbol Trading</p>
        </div>
      </div>

      {/* Nav sections */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-5">
        {NAV_SECTIONS.map((section) => (
          <div key={section.heading}>
            <p className="text-[10px] font-semibold tracking-widest text-muted-foreground px-2 mb-1.5 uppercase">
              {section.heading}
            </p>
            <div className="space-y-0.5">
              {section.items.map((item) => (
                <NavItem
                  key={item.id}
                  icon={item.icon}
                  label={item.label}
                  active={activePage === item.id}
                  onClick={() => onNavigate(item.id)}
                />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom actions */}
      <div className="px-3 pb-4 pt-2 border-t border-border space-y-0.5">
        <NavItem
          icon={Sun}
          label="Theme"
          active={false}
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        />
        <NavItem icon={LogOut} label="Logout" active={false} onClick={() => {}} />
        <p className="text-[11px] text-muted-foreground px-3 pt-1">v2.0.0</p>
      </div>
    </aside>
  )
}
