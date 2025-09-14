"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Home, UserPlus, Shield, Settings } from "lucide-react"
import Link from "next/link"

export function NavigationTabs() {
  const [activeTab, setActiveTab] = useState("dashboard")

  const tabs = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: Home,
      route: "/",
    },
    {
      id: "register",
      label: "Registration",
      icon: UserPlus,
      route: "/register",
    },
    {
      id: "verify",
      label: "Verification",
      icon: Shield,
      route: "/verify",
    },
    {
      id: "admin",
      label: "Admin",
      icon: Settings,
      route: "/admin",
    },
  ]

  return (
    <Card>
      <CardContent className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {tabs.map((tab) => {
            const Icon = tab.icon

            return (
              <Link key={tab.id} href={tab.route}>
                <Button
                  variant="outline"
                  className="h-20 flex-col space-y-2 w-full bg-transparent"
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon className="w-6 h-6" />
                  <span className="text-sm">{tab.label}</span>
                </Button>
              </Link>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
