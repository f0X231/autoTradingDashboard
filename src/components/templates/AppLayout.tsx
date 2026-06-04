import type { ReactNode } from "react"
import type { Page } from "@/App"
import { Sidebar } from "@/components/organisms/Sidebar"

interface AppLayoutProps {
  children: ReactNode
  activePage: Page
  setActivePage: (page: Page) => void
}

export function AppLayout({ children, activePage, setActivePage }: AppLayoutProps) {
  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
