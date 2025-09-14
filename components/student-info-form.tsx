"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { CreditCard, User, School, Phone, Hash } from "lucide-react"

interface StudentData {
  rfid: string
  fullName: string
  lrn: string
  schoolName: string
  emergencyContact: string
}

interface StudentInfoFormProps {
  initialData: StudentData
  onSubmit: (data: StudentData) => void
  onCancel: () => void
}

export function StudentInfoForm({ initialData, onSubmit, onCancel }: StudentInfoFormProps) {
  const [formData, setFormData] = useState<StudentData>(initialData)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const isFormValid =
    formData.rfid && formData.fullName && formData.lrn && formData.schoolName && formData.emergencyContact

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <User className="w-6 h-6 text-blue-600" />
          <span>Student Information</span>
        </CardTitle>
        <p className="text-sm text-slate-600">Please fill in the student details including the RFID card number.</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* RFID Field */}
          <div className="space-y-2">
            <Label htmlFor="rfid" className="flex items-center space-x-2">
              <CreditCard className="w-4 h-4" />
              <span>RFID</span>
            </Label>
            <Input
              id="rfid"
              type="text"
              value={formData.rfid}
              onChange={(e) => setFormData((prev) => ({ ...prev, rfid: e.target.value }))}
              placeholder="Enter RFID card number manually..."
              className="font-mono"
              required
            />
          </div>

          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="fullName" className="flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>Full Name</span>
            </Label>
            <Input
              id="fullName"
              type="text"
              value={formData.fullName}
              onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
              placeholder="Enter student's full name"
              required
            />
          </div>

          {/* LRN */}
          <div className="space-y-2">
            <Label htmlFor="lrn" className="flex items-center space-x-2">
              <Hash className="w-4 h-4" />
              <span>LRN (Learner Reference Number)</span>
            </Label>
            <Input
              id="lrn"
              type="text"
              value={formData.lrn}
              onChange={(e) => setFormData((prev) => ({ ...prev, lrn: e.target.value }))}
              placeholder="Enter 12-digit LRN"
              maxLength={12}
              required
            />
          </div>

          {/* School Name */}
          <div className="space-y-2">
            <Label htmlFor="schoolName" className="flex items-center space-x-2">
              <School className="w-4 h-4" />
              <span>School Name</span>
            </Label>
            <Input
              id="schoolName"
              type="text"
              value={formData.schoolName}
              onChange={(e) => setFormData((prev) => ({ ...prev, schoolName: e.target.value }))}
              placeholder="Enter school name"
              required
            />
          </div>

          {/* Emergency Contact */}
          <div className="space-y-2">
            <Label htmlFor="emergencyContact" className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>Emergency Contact</span>
            </Label>
            <Input
              id="emergencyContact"
              type="tel"
              value={formData.emergencyContact}
              onChange={(e) => setFormData((prev) => ({ ...prev, emergencyContact: e.target.value }))}
              placeholder="Enter emergency contact number"
              required
            />
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4 pt-6">
            <Button type="button" variant="outline" onClick={onCancel} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button type="submit" disabled={!isFormValid} className="flex-1">
              Next: Capture Face
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
