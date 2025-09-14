"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Activity, CheckCircle, AlertTriangle, XCircle, Download } from "lucide-react"

interface LogEntry {
  id: string
  timestamp: string
  type: "success" | "warning" | "error" | "info"
  action: string
  details: string
  user?: string
  rfid?: string
}

export function SystemLogs() {
  const [filterType, setFilterType] = useState<string>("all")

  // TODO: Replace with actual API call to fetch system logs from real database
  const logs: LogEntry[] = []

  const filteredLogs = filterType === "all" ? logs : logs.filter((log) => log.type === filterType)

  const getLogIcon = (type: string) => {
    switch (type) {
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

  const getLogBadgeColor = (type: string) => {
    switch (type) {
      case "success":
        return "text-green-700 border-green-300"
      case "warning":
        return "text-yellow-700 border-yellow-300"
      case "error":
        return "text-red-700 border-red-300"
      default:
        return "text-blue-700 border-blue-300"
    }
  }

  const exportLogs = () => {
    console.log("Exporting system logs...")
    // Here you would implement log export functionality
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Activity className="w-6 h-6 text-blue-600" />
            <span>System Logs</span>
          </CardTitle>
          <div className="flex items-center space-x-3">
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="error">Error</SelectItem>
                <SelectItem value="info">Info</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={exportLogs}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96">
          <div className="space-y-3">
            {filteredLogs.map((log) => (
              <div key={log.id} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg">
                <div className="mt-0.5">{getLogIcon(log.type)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-slate-900">{log.action}</span>
                    <Badge variant="outline" className={getLogBadgeColor(log.type)}>
                      {log.type}
                    </Badge>
                    {log.rfid && (
                      <Badge variant="outline" className="font-mono text-xs">
                        {log.rfid}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{log.details}</p>
                  <div className="flex items-center space-x-4 text-xs text-slate-500">
                    <span>{new Date(log.timestamp).toLocaleString()}</span>
                    {log.user && <span>by {log.user}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {filteredLogs.length === 0 && (
          <div className="text-center py-8 text-slate-500">No logs found for the selected filter.</div>
        )}
      </CardContent>
    </Card>
  )
}
