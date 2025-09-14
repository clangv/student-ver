"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Search, Loader2, AlertCircle } from "lucide-react"

interface RFIDVerificationInputProps {
  onSubmit: (rfid: string) => void
}

export function RFIDVerificationInput({ onSubmit }: RFIDVerificationInputProps) {
  const [rfidInput, setRfidInput] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!rfidInput.trim()) return

    setIsProcessing(true)
    setError(null)

    // Simulate API call with potential error
    setTimeout(() => {
      setIsProcessing(false)

      // Simulate random error for demo
      if (Math.random() < 0.1) {
        setError("Student not found. Please check the RFID and try again.")
        return
      }

      onSubmit(rfidInput.trim())
    }, 1500)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="w-full">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center space-x-2">
            <CreditCard className="w-6 h-6 text-blue-600" />
            <span>Student Verification</span>
          </CardTitle>
          <p className="text-sm text-slate-600">Scan or enter the student's RFID to begin verification process</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Input
                type="text"
                placeholder="Scan RFID card or enter ID..."
                value={rfidInput}
                onChange={(e) => {
                  setRfidInput(e.target.value)
                  setError(null)
                }}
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

            {error && (
              <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded-lg">
                <AlertCircle className="w-4 h-4" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            <div className="flex space-x-3">
              <Button type="submit" className="flex-1" disabled={!rfidInput.trim() || isProcessing}>
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 mr-2" />
                    Find Student
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setRfidInput("")
                  setError(null)
                }}
                disabled={isProcessing}
              >
                Clear
              </Button>
            </div>
          </form>

          <div className="border-t pt-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">RFID Reader Status:</span>
              <Badge variant="outline" className="text-green-700 border-green-300">
                Ready
              </Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Database Connection:</span>
              <Badge variant="outline" className="text-green-700 border-green-300">
                Connected
              </Badge>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-800 mb-2">Instructions</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Hold the RFID card near the reader</li>
              <li>• Or manually type the RFID number</li>
              <li>• Ensure the card is properly positioned</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
