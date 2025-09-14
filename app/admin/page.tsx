"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { StudentsTable } from "@/components/students-table"
import { SearchBar } from "@/components/search-bar"
import { SystemLogs } from "@/components/system-logs"
import { SettingsPanel } from "@/components/settings-panel"
import { AdminStats } from "@/components/admin-stats"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Users, Activity, Settings, BarChart3 } from "lucide-react"
import Link from "next/link"

export default function AdminPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("students")

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-4 mb-8">
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Admin Panel</h1>
              <p className="text-slate-600">Manage students, view logs, and configure system settings</p>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="students" className="flex items-center space-x-2">
                <Users className="w-4 h-4" />
                <span>Students</span>
              </TabsTrigger>
              <TabsTrigger value="stats" className="flex items-center space-x-2">
                <BarChart3 className="w-4 h-4" />
                <span>Statistics</span>
              </TabsTrigger>
              <TabsTrigger value="logs" className="flex items-center space-x-2">
                <Activity className="w-4 h-4" />
                <span>System Logs</span>
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center space-x-2">
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="students" className="space-y-6">
              <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Search by Name, LRN, RFID..." />
              <StudentsTable searchQuery={searchQuery} />
            </TabsContent>

            <TabsContent value="stats" className="space-y-6">
              <AdminStats />
            </TabsContent>

            <TabsContent value="logs" className="space-y-6">
              <SystemLogs />
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <SettingsPanel />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
