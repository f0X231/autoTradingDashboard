import { useState } from "react"
import { AppLayout } from "@/components/templates/AppLayout"
import Dashboard from "@/pages/Dashboard"
import Backtest from "@/pages/Backtest"
import History from "@/pages/History"
import AIInsights from "@/pages/AIInsights"
import AIActivity from "@/pages/AIActivity"
import MLModel from "@/pages/MLModel"
import MacroData from "@/pages/MacroData"
import Integration from "@/pages/Integration"
import Notifications from "@/pages/Notifications"

export type Page =
  | "dashboard"
  | "backtest"
  | "history"
  | "ai-insights"
  | "ai-activity"
  | "ml-model"
  | "macro-data"
  | "integration"
  | "notifications"

function App() {
  const [page, setPage] = useState<Page>("dashboard")

  const renderPage = () => {
    switch (page) {
      case "dashboard":    return <Dashboard />
      case "backtest":     return <Backtest />
      case "history":      return <History />
      case "ai-insights":  return <AIInsights />
      case "ai-activity":  return <AIActivity />
      case "ml-model":     return <MLModel />
      case "macro-data":   return <MacroData />
      case "integration":  return <Integration />
      case "notifications":return <Notifications />
    }
  }

  return (
    <AppLayout activePage={page} setActivePage={setPage}>
      {renderPage()}
    </AppLayout>
  )
}

export default App
