import { Header } from "@/components/header"
import { RFIDInputCard } from "@/components/rfid-input-card"
import { StatusIndicators } from "@/components/status-indicators"
import { QuickStats } from "@/components/quick-stats"
import { NavigationTabs } from "@/components/navigation-tabs"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-slate-900">Student Verification Dashboard</h1>
          <p className="text-slate-600">Tap your RFID card or enter your ID to begin verification</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RFIDInputCard />
          </div>
          <div className="space-y-6">
            <StatusIndicators />
            <QuickStats />
          </div>
        </div>

        <NavigationTabs />
      </main>
    </div>
  )
}
