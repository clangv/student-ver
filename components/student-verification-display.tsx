"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { User, CreditCard, School, Phone, Calendar, Camera } from "lucide-react"

interface StudentData {
  rfid: string
  fullName: string
  lrn: string
  schoolName: string
  emergencyContact: string
  registeredDate: string
  photoUrl?: string
}

interface StudentVerificationDisplayProps {
  studentData: StudentData
  onStartVerification: () => void
  onBack: () => void
}

export function StudentVerificationDisplay({
  studentData,
  onStartVerification,
  onBack,
}: StudentVerificationDisplayProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Student Photo and Basic Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="w-6 h-6 text-blue-600" />
            <span>Student Profile</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Student Photo */}
          <div className="text-center">
            <div className="w-32 h-32 mx-auto bg-slate-200 rounded-full overflow-hidden mb-4">
              <img
                src={studentData.photoUrl || "/placeholder.svg?height=128&width=128&query=student+portrait"}
                alt={`${studentData.fullName} photo`}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-bold text-slate-900">{studentData.fullName}</h3>
            <Badge variant="outline" className="mt-2">
              Registered Student
            </Badge>
          </div>

          {/* RFID Info */}
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <CreditCard className="w-4 h-4 text-slate-600" />
              <span className="text-sm font-medium text-slate-600">RFID</span>
            </div>
            <p className="font-mono text-lg">{studentData.rfid}</p>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Information */}
      <Card>
        <CardHeader>
          <CardTitle>Student Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <User className="w-5 h-5 text-slate-400 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-slate-600">Full Name</p>
                <p className="font-medium">{studentData.fullName}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <CreditCard className="w-5 h-5 text-slate-400 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-slate-600">LRN</p>
                <p className="font-medium">{studentData.lrn}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <School className="w-5 h-5 text-slate-400 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-slate-600">School</p>
                <p className="font-medium">{studentData.schoolName}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Phone className="w-5 h-5 text-slate-400 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-slate-600">Emergency Contact</p>
                <p className="font-medium">{studentData.emergencyContact}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Calendar className="w-5 h-5 text-slate-400 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-slate-600">Registered Date</p>
                <p className="font-medium">{new Date(studentData.registeredDate).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-800 mb-2">Next Step</h4>
              <p className="text-sm text-blue-700 mb-3">Proceed with face verification to confirm student identity</p>
              <div className="flex space-x-3">
                <Button variant="outline" onClick={onBack} className="flex-1 bg-transparent">
                  Back
                </Button>
                <Button onClick={onStartVerification} className="flex-1">
                  <Camera className="w-4 h-4 mr-2" />
                  Start Face Verification
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
