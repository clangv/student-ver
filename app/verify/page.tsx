"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { RFIDVerificationInput } from "@/components/rfid-verification-input"
import { StudentVerificationDisplay } from "@/components/student-verification-display"
import { FaceVerificationMatch } from "@/components/face-verification-match"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { studentStorage, type StudentData } from "@/lib/student-storage"

type VerificationStep = "rfid" | "display" | "face" | "result"

export default function VerifyPage() {
  const [currentStep, setCurrentStep] = useState<VerificationStep>("rfid")
  const [studentData, setStudentData] = useState<StudentData | null>(null)
  const [verificationResult, setVerificationResult] = useState<{
    success: boolean
    confidence: number
    timestamp: string
  } | null>(null)

  const handleRFIDSubmit = async (rfid: string) => {
    console.log("[v0] Searching for student with RFID:", rfid)
    const foundStudent = studentStorage.getStudentByRFID(rfid)

    if (foundStudent) {
      console.log("[v0] Student found:", foundStudent)
      setStudentData(foundStudent)
      setCurrentStep("display")
    } else {
      console.log("[v0] Student not found for RFID:", rfid)
      setStudentData(null)
      alert("Student not found. Please ensure the student is registered in the system.")
    }
  }

  const handleStartVerification = () => {
    setCurrentStep("face")
  }

  const handleVerificationComplete = (success: boolean, confidence: number) => {
    setVerificationResult({
      success,
      confidence,
      timestamp: new Date().toLocaleString(),
    })
    setCurrentStep("result")
  }

  const handleNewVerification = () => {
    setCurrentStep("rfid")
    setStudentData(null)
    setVerificationResult(null)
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
              <h1 className="text-3xl font-bold text-slate-900">Student Verification</h1>
              <p className="text-slate-600">Verify student identity using RFID and face recognition</p>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center space-x-4">
              <div
                className={`flex items-center space-x-2 ${currentStep === "rfid" ? "text-blue-600" : (currentStep === "display" || currentStep === "face" || currentStep === "result") ? "text-green-600" : "text-slate-400"}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${currentStep === "rfid" ? "bg-blue-600 text-white" : (currentStep === "display" || currentStep === "face" || currentStep === "result") ? "bg-green-600 text-white" : "bg-slate-200 text-slate-600"}`}
                >
                  1
                </div>
                <span className="font-medium">RFID Scan</span>
              </div>
              <div
                className={`h-px flex-1 ${currentStep === "display" || currentStep === "face" || currentStep === "result" ? "bg-green-600" : "bg-slate-200"}`}
              />
              <div
                className={`flex items-center space-x-2 ${currentStep === "display" ? "text-blue-600" : (currentStep === "face" || currentStep === "result") ? "text-green-600" : "text-slate-400"}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${currentStep === "display" ? "bg-blue-600 text-white" : (currentStep === "face" || currentStep === "result") ? "bg-green-600 text-white" : "bg-slate-200 text-slate-600"}`}
                >
                  2
                </div>
                <span className="font-medium">Student Info</span>
              </div>
              <div
                className={`h-px flex-1 ${currentStep === "face" || currentStep === "result" ? "bg-green-600" : "bg-slate-200"}`}
              />
              <div
                className={`flex items-center space-x-2 ${currentStep === "face" ? "text-blue-600" : currentStep === "result" ? "text-green-600" : "text-slate-400"}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${currentStep === "face" ? "bg-blue-600 text-white" : currentStep === "result" ? "bg-green-600 text-white" : "bg-slate-200 text-slate-600"}`}
                >
                  3
                </div>
                <span className="font-medium">Face Match</span>
              </div>
            </div>
          </div>

          {/* Step Content */}
          {currentStep === "rfid" && <RFIDVerificationInput onSubmit={handleRFIDSubmit} />}

          {currentStep === "display" && studentData && (
            <StudentVerificationDisplay
              studentData={studentData}
              onStartVerification={handleStartVerification}
              onBack={() => setCurrentStep("rfid")}
            />
          )}

          {currentStep === "face" && studentData && (
            <FaceVerificationMatch
              studentData={studentData}
              onVerificationComplete={handleVerificationComplete}
              onBack={() => setCurrentStep("display")}
            />
          )}

          {currentStep === "result" && verificationResult && studentData && (
            <div className="max-w-2xl mx-auto">
              {verificationResult.success ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">✅</span>
                  </div>
                  <h2 className="text-2xl font-bold text-green-800 mb-2">Verification Successful</h2>
                  <p className="text-green-700 mb-6">Student identity confirmed successfully</p>

                  <div className="bg-white rounded-lg p-4 mb-6 text-left">
                    <div className="grid gap-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Student:</span>
                        <span className="font-medium">{studentData.fullName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Face Match:</span>
                        <span className="font-medium text-green-600">Confirmed</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Confidence:</span>
                        <span className="font-medium">{verificationResult.confidence}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Time:</span>
                        <span className="font-medium">{verificationResult.timestamp}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <Button onClick={handleNewVerification} className="flex-1">
                      New Verification
                    </Button>
                    <Link href={`/admin?student=${studentData.rfid}`} className="flex-1">
                      <Button variant="outline" className="w-full bg-transparent">
                        View Profile
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">❌</span>
                  </div>
                  <h2 className="text-2xl font-bold text-red-800 mb-2">Verification Failed</h2>
                  <p className="text-red-700 mb-6">Face does not match the registered student</p>

                  <div className="bg-white rounded-lg p-4 mb-6 text-left">
                    <div className="grid gap-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Student:</span>
                        <span className="font-medium">{studentData.fullName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Face Match:</span>
                        <span className="font-medium text-red-600">Failed</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Confidence:</span>
                        <span className="font-medium">{verificationResult.confidence}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Time:</span>
                        <span className="font-medium">{verificationResult.timestamp}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <Button onClick={() => setCurrentStep("face")} variant="outline" className="flex-1">
                      Retry
                    </Button>
                    <Button onClick={handleNewVerification} className="flex-1">
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
