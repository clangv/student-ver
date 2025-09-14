import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Camera, Database, Activity, Wifi } from "lucide-react"

export function StatusIndicators() {
  const indicators = [
    {
      icon: Camera,
      label: "Camera",
      status: "online",
      color: "green",
    },
    {
      icon: Database,
      label: "Database",
      status: "connected",
      color: "green",
    },
    {
      icon: Activity,
      label: "System",
      status: "healthy",
      color: "green",
    },
    {
      icon: Wifi,
      label: "Network",
      status: "stable",
      color: "green",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">System Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {indicators.map((indicator) => {
          const Icon = indicator.icon
          return (
            <div key={indicator.label} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Icon className="w-4 h-4 text-slate-600" />
                <span className="text-sm font-medium">{indicator.label}</span>
              </div>
              <Badge
                variant="outline"
                className={`text-${indicator.color}-700 border-${indicator.color}-300 capitalize`}
              >
                {indicator.status}
              </Badge>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
