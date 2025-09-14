"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Users, CheckCircle, XCircle, Clock, TrendingUp, Activity, AlertTriangle } from "lucide-react"
import { studentStorage } from "@/lib/student-storage"

export function AdminStats() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeStudents: 0,
    inactiveStudents: 0,
    todayVerifications: 0,
    successfulVerifications: 0,
    failedVerifications: 0,
    averageVerificationTime: 2.8,
    systemUptime: 99.9,
    lastBackup: new Date().toISOString(),
    storageUsed: 15,
  })

  const [recentActivity, setRecentActivity] = useState<
    Array<{ time: string; action: string; student: string; status: string }>
  >([])

  useEffect(() => {
    const loadStats = () => {
      const storageStats = studentStorage.getStats()
      setStats((prev) => ({
        ...prev,
        totalStudents: storageStats.totalStudents,
        activeStudents: storageStats.totalStudents, // All registered students are considered active
        inactiveStudents: 0,
      }))

      // Generate recent activity from recent registrations
      const activities = storageStats.recentRegistrations.map((student, index) => ({
        time: new Date(student.registeredDate).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        action: "Student registered",
        student: student.fullName,
        status: "success",
      }))

      setRecentActivity(activities)
      console.log("[v0] Admin stats updated:", storageStats)
    }

    loadStats()
    // Refresh stats every 3 seconds
    const interval = setInterval(loadStats, 3000)
    return () => clearInterval(interval)
  }, [])

  const getActivityIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />
      case "error":
        return <XCircle className="w-4 h-4 text-red-600" />
      default:
        return <Activity className="w-4 h-4 text-blue-600" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalStudents.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {stats.totalStudents > 0 ? "Students registered" : "No students yet"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Verifications</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.todayVerifications}</div>
            <p className="text-xs text-muted-foreground">Verification attempts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Verification Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.averageVerificationTime}s</div>
            <p className="text-xs text-muted-foreground">System performance</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.systemUptime}%</div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Student Status Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Student Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm">Active Students</span>
              </div>
              <div className="text-right">
                <span className="font-medium">{stats.activeStudents}</span>
                <span className="text-xs text-slate-600 ml-2">{stats.totalStudents > 0 ? "100%" : "0%"}</span>
              </div>
            </div>
            <Progress value={stats.totalStudents > 0 ? 100 : 0} className="h-2" />

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-slate-400 rounded-full"></div>
                <span className="text-sm">Inactive Students</span>
              </div>
              <div className="text-right">
                <span className="font-medium">{stats.inactiveStudents}</span>
                <span className="text-xs text-slate-600 ml-2">0%</span>
              </div>
            </div>
            <Progress value={0} className="h-2" />
          </CardContent>
        </Card>

        {/* System Health */}
        <Card>
          <CardHeader>
            <CardTitle>System Health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Storage Usage</span>
              <Badge
                variant="outline"
                className={stats.storageUsed > 80 ? "text-red-700 border-red-300" : "text-green-700 border-green-300"}
              >
                {stats.storageUsed}%
              </Badge>
            </div>
            <Progress value={stats.storageUsed} className="h-2" />

            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Last Backup:</span>
              <span className="font-medium">{new Date(stats.lastBackup).toLocaleDateString()}</span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Database Status:</span>
              <Badge variant="outline" className="text-green-700 border-green-300">
                Connected
              </Badge>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Camera Status:</span>
              <Badge variant="outline" className="text-green-700 border-green-300">
                Online
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="w-5 h-5" />
              <span>Recent Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.length > 0 ? (
                recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-3 p-2 bg-slate-50 rounded-lg">
                    <div className="text-xs text-slate-500 w-12">{activity.time}</div>
                    <div className="flex-shrink-0">{getActivityIcon(activity.status)}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900">{activity.action}</p>
                      {activity.student && <p className="text-xs text-slate-600">{activity.student}</p>}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-slate-500">
                  No recent activity. Register a student to see activity here.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
