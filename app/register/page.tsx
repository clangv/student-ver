"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { StudentInfoForm } from "@/components/student-info-form"
import { FaceCapture } from "@/components/face-capture"
import { RegistrationSuccess } from "@/components/registration-success"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

type RegistrationStep = "info" | "face" | "success"

export default function RegisterPage() {
  const [currentStep, setCurrentStep] = useState<RegistrationStep>("info")
  const [studentData, setStudentData] = useState({
    rfid: "",
    fullName: "",
    lrn: "",
    schoolName: "",
    emergencyContact: "",
  })

  const handleInfoSubmit = (data: typeof studentData) => {
    setStudentData(data)
    setCurrentStep("face")
  }

  const handleFaceCapture = () => {
    setCurrentStep("success")
  }

  const handleStartOver = () => {
    setCurrentStep("info")
    setStudentData({
      rfid: "",
      fullName: "",
      lrn: "",
      schoolName: "",
      emergencyContact: "",
    })
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center space-x-4 mb-8">
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Student Registration</h1>
              <p className="text-slate-600">Register a new student with RFID and face recognition</p>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center space-x-4">
              <div
                className={`flex items-center space-x-2 ${currentStep === "info" ? "text-blue-600" : currentStep === "face" || currentStep === "success" ? "text-green-600" : "text-slate-400"}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${currentStep === "info" ? "bg-blue-600 text-white" : currentStep === "face" || currentStep === "success" ? "bg-green-600 text-white" : "bg-slate-200 text-slate-600"}`}
                >
                  1
                </div>
                <span className="font-medium">Student Info</span>
              </div>
              <div
                className={`h-px flex-1 ${currentStep === "face" || currentStep === "success" ? "bg-green-600" : "bg-slate-200"}`}
              />
              <div
                className={`flex items-center space-x-2 ${currentStep === "face" ? "text-blue-600" : currentStep === "success" ? "text-green-600" : "text-slate-400"}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${currentStep === "face" ? "bg-blue-600 text-white" : currentStep === "success" ? "bg-green-600 text-white" : "bg-slate-200 text-slate-600"}`}
                >
                  2
                </div>
                <span className="font-medium">Face Capture</span>
              </div>
              <div className={`h-px flex-1 ${currentStep === "success" ? "bg-green-600" : "bg-slate-200"}`} />
              <div
                className={`flex items-center space-x-2 ${currentStep === "success" ? "text-green-600" : "text-slate-400"}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${currentStep === "success" ? "bg-green-600 text-white" : "bg-slate-200 text-slate-600"}`}
                >
                  3
                </div>
                <span className="font-medium">Complete</span>
              </div>
            </div>
          </div>

          {/* Step Content */}
          {currentStep === "info" && (
            <StudentInfoForm
              initialData={studentData}
              onSubmit={handleInfoSubmit}
              onCancel={() => window.history.back()}
            />
          )}

          {currentStep === "face" && (
            <FaceCapture
              studentData={studentData}
              onCapture={handleFaceCapture}
              onBack={() => setCurrentStep("info")}
            />
          )}

          {currentStep === "success" && <RegistrationSuccess studentData={studentData} onStartOver={handleStartOver} />}
        </div>
      </main>
    </div>
  )
}
