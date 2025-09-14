"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, CheckCircle, Clock, AlertTriangle } from "lucide-react"
import { studentStorage } from "@/lib/student-storage"

export function QuickStats() {
  const [totalStudents, setTotalStudents] = useState(0)

  useEffect(() => {
    const loadStats = () => {
      const stats = studentStorage.getStats()
      setTotalStudents(stats.totalStudents)
      console.log("[v0] Quick stats updated:", stats.totalStudents)
    }

    loadStats()
    // Refresh stats every 2 seconds
    const interval = setInterval(loadStats, 2000)
    return () => clearInterval(interval)
  }, [])

  const stats = [
    {
      icon: Users,
      label: "Total Students",
      value: totalStudents.toString(),
      color: "blue",
    },
    {
      icon: CheckCircle,
      label: "Today's Verifications",
      value: "0",
      color: "green",
    },
    {
      icon: Clock,
      label: "Avg. Verification Time",
      value: "2.8s",
      color: "yellow",
    },
    {
      icon: AlertTriangle,
      label: "Failed Attempts",
      value: "0",
      color: "red",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Quick Stats</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg bg-${stat.color}-100`}>
                <Icon className={`w-4 h-4 text-${stat.color}-600`} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-600">{stat.label}</p>
                <p className="text-lg font-semibold text-slate-900">{stat.value}</p>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
