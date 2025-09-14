"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, User, CreditCard, Calendar } from "lucide-react"
import Link from "next/link"
import { studentStorage } from "@/lib/student-storage"
import { useEffect } from "react"

interface StudentData {
  rfid: string
  fullName: string
  lrn: string
  schoolName: string
  emergencyContact: string
}

interface RegistrationSuccessProps {
  studentData: StudentData
  onStartOver: () => void
}

export function RegistrationSuccess({ studentData, onStartOver }: RegistrationSuccessProps) {
  const registrationDate = new Date().toLocaleDateString()
  const registrationTime = new Date().toLocaleTimeString()

  useEffect(() => {
    console.log("[v0] Saving student to storage:", studentData)
    studentStorage.addStudent(studentData)
  }, [studentData])

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl text-green-700">Registration Successful!</CardTitle>
          <p className="text-slate-600">Student has been successfully registered in the system</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Registration Details */}
          <div className="bg-slate-50 rounded-lg p-6 space-y-4">
            <h3 className="font-semibold text-slate-900 flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span>Student Details</span>
            </h3>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-slate-600">Full Name</p>
                <p className="font-medium">{studentData.fullName}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">LRN</p>
                <p className="font-medium">{studentData.lrn}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">School</p>
                <p className="font-medium">{studentData.schoolName}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Emergency Contact</p>
                <p className="font-medium">{studentData.emergencyContact}</p>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CreditCard className="w-4 h-4 text-slate-600" />
                  <span className="text-sm text-slate-600">RFID</span>
                </div>
                <Badge variant="outline" className="font-mono">
                  {studentData.rfid}
                </Badge>
              </div>
            </div>
          </div>

          {/* Registration Status */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <div className="flex-1">
                <p className="font-medium text-green-800">Registration Complete</p>
                <div className="flex items-center space-x-4 text-sm text-green-700 mt-1">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>
                      {registrationDate} at {registrationTime}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-800 mb-2">What's Next?</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Student can now use their RFID card for verification</li>
              <li>• Face recognition has been set up and is ready to use</li>
              <li>• Student data is securely stored in the system</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <Button variant="outline" onClick={onStartOver} className="flex-1 bg-transparent">
              Register Another Student
            </Button>
            <Link href="/verify" className="flex-1">
              <Button className="w-full">Test Verification</Button>
            </Link>
          </div>

          <div className="text-center">
            <Link href="/">
              <Button variant="ghost" size="sm">
                Return to Dashboard
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
