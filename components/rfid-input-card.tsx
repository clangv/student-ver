"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Search, Loader2 } from "lucide-react"

export function RFIDInputCard() {
  const [rfidInput, setRfidInput] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!rfidInput.trim()) return

    setIsProcessing(true)
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false)
      // Here you would navigate to verification page or show student info
      console.log("Processing RFID:", rfidInput)
    }, 2000)
  }

  return (
    <Card className="w-full">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center space-x-2">
          <CreditCard className="w-6 h-6 text-blue-600" />
          <span>RFID Input</span>
        </CardTitle>
        <p className="text-sm text-slate-600">Tap your RFID card on the reader or manually enter your ID</p>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Input
              type="text"
              placeholder="Tap Card or Enter RFID..."
              value={rfidInput}
              onChange={(e) => setRfidInput(e.target.value)}
              className="text-center text-lg py-6 font-mono"
              autoFocus
              disabled={isProcessing}
            />
            {isProcessing && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
              </div>
            )}
          </div>

          <div className="flex space-x-3">
            <Button type="submit" className="flex-1" disabled={!rfidInput.trim() || isProcessing}>
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" />
                  Verify Student
                </>
              )}
            </Button>
            <Button type="button" variant="outline" onClick={() => setRfidInput("")} disabled={isProcessing}>
              Clear
            </Button>
          </div>
        </form>

        <div className="border-t pt-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">RFID Reader Status:</span>
            <Badge variant="outline" className="text-green-700 border-green-300">
              Connected
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
