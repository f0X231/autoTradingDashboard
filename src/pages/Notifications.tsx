import { useState } from "react"
import { Bell, MessageSquare, Mail, Smartphone, Check } from "lucide-react"
import { ToggleRow } from "@/components/molecules/ToggleRow"
import { Toggle } from "@/components/atoms/Toggle"

type SettingKey =
  | "tradeOpen" | "tradeClose" | "slTrigger" | "tpTrigger"
  | "dailySummary" | "weeklyReport"
  | "highSpread" | "botStopped" | "mlSignal" | "sentimentChange"
  | "telegram" | "email" | "sound"

const CHANNELS = [
  { key: "telegram" as SettingKey, icon: MessageSquare, label: "Telegram", desc: "Bot connected" },
  { key: "email"    as SettingKey, icon: Mail,          label: "Email",    desc: "Not configured" },
  { key: "sound"    as SettingKey, icon: Smartphone,    label: "Sound",    desc: "Browser alerts" },
]

export default function Notifications() {
  const [settings, setSettings] = useState<Record<SettingKey, boolean>>({
    tradeOpen: true,  tradeClose: true,  slTrigger: true, tpTrigger: true,
    dailySummary: true, weeklyReport: false,
    highSpread: true, botStopped: true, mlSignal: false, sentimentChange: false,
    telegram: true, email: false, sound: true,
  })

  const toggle = (key: SettingKey) =>
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }))

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-border">
        <h1 className="text-xl font-semibold">Notifications</h1>
        <p className="text-xs text-muted-foreground">Configure alerts and notification preferences</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {/* Channels */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h2 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Bell size={14} className="text-primary" />
            Notification Channels
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {CHANNELS.map(({ key, icon: Icon, label, desc }) => {
              const enabled = settings[key]
              return (
                <div
                  key={key}
                  className={`border rounded-xl p-4 cursor-pointer transition-colors ${
                    enabled ? "border-primary/40 bg-primary/5" : "border-border"
                  }`}
                  onClick={() => toggle(key)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Icon size={16} className={enabled ? "text-primary" : "text-muted-foreground"} />
                    {enabled && <Check size={13} className="text-primary" />}
                  </div>
                  <p className="text-sm font-medium">{label}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Trade alerts */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h2 className="text-sm font-semibold mb-2">Trade Alerts</h2>
          <ToggleRow label="Trade Opened"    desc="Notify when a new trade is opened"    enabled={settings.tradeOpen}   onChange={() => toggle("tradeOpen")} />
          <ToggleRow label="Trade Closed"    desc="Notify when a trade is closed"         enabled={settings.tradeClose}  onChange={() => toggle("tradeClose")} />
          <ToggleRow label="Stop Loss Hit"   desc="Alert when stop loss is triggered"     enabled={settings.slTrigger}   onChange={() => toggle("slTrigger")} />
          <ToggleRow label="Take Profit Hit" desc="Alert when take profit is reached"     enabled={settings.tpTrigger}   onChange={() => toggle("tpTrigger")} />
        </div>

        {/* Reports */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h2 className="text-sm font-semibold mb-2">Reports</h2>
          <ToggleRow label="Daily Summary"  desc="End-of-day P&L and trade summary" enabled={settings.dailySummary}  onChange={() => toggle("dailySummary")} />
          <ToggleRow label="Weekly Report"  desc="Weekly performance analytics"      enabled={settings.weeklyReport}  onChange={() => toggle("weeklyReport")} />
        </div>

        {/* System alerts */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h2 className="text-sm font-semibold mb-2">System Alerts</h2>
          <ToggleRow label="High Spread"      desc="Alert when spread exceeds threshold" enabled={settings.highSpread}      onChange={() => toggle("highSpread")} />
          <ToggleRow label="Bot Stopped"      desc="Alert if bot stops unexpectedly"     enabled={settings.botStopped}      onChange={() => toggle("botStopped")} />
          <ToggleRow label="ML Signal"        desc="Notify on new ML model signal"       enabled={settings.mlSignal}        onChange={() => toggle("mlSignal")} />
          <ToggleRow label="Sentiment Change" desc="Alert when AI sentiment changes"     enabled={settings.sentimentChange} onChange={() => toggle("sentimentChange")} />
        </div>
      </div>
    </div>
  )
}
