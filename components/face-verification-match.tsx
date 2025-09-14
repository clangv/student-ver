"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Camera, CheckCircle, AlertCircle, Loader2 } from "lucide-react"

interface StudentData {
  rfid: string
  fullName: string
  lrn: string
  schoolName: string
  emergencyContact: string
  registeredDate: string
  photoUrl?: string
}

interface FaceVerificationMatchProps {
  studentData: StudentData
  onVerificationComplete: (success: boolean, confidence: number) => void
  onBack: () => void
}

export function FaceVerificationMatch({ studentData, onVerificationComplete, onBack }: FaceVerificationMatchProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isStreaming, setIsStreaming] = useState(false)
  const [faceDetected, setFaceDetected] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)
  const [matchProgress, setMatchProgress] = useState(0)

  useEffect(() => {
    startCamera()
    return () => {
      stopCamera()
    }
  }, [])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 },
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setIsStreaming(true)

        // Simulate face detection
        const interval = setInterval(() => {
          const detected = Math.random() > 0.2
          setFaceDetected(detected)
        }, 1000)

        return () => clearInterval(interval)
      }
    } catch (error) {
      console.error("Error accessing camera:", error)
    }
  }

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach((track) => track.stop())
    }
    setIsStreaming(false)
  }

  const startVerification = () => {
    setIsVerifying(true)
    setMatchProgress(0)

    // Simulate verification progress
    const progressInterval = setInterval(() => {
      setMatchProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)

          // Simulate verification result (80% success rate)
          const success = Math.random() > 0.2
          const confidence = success
            ? Math.floor(Math.random() * 20) + 80 // 80-99% for success
            : Math.floor(Math.random() * 40) + 20 // 20-59% for failure

          setTimeout(() => {
            onVerificationComplete(success, confidence)
          }, 500)

          return 100
        }
        return prev + Math.random() * 15 + 5
      })
    }, 200)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Registered Photo */}
      <Card>
        <CardHeader>
          <CardTitle>Registered Photo</CardTitle>
          <p className="text-sm text-slate-600">This is the photo on file for {studentData.fullName}</p>
        </CardHeader>
        <CardContent>
          <div className="aspect-square bg-slate-100 rounded-lg overflow-hidden mb-4">
            <img
              src={studentData.photoUrl || "/placeholder.svg?height=300&width=300&query=student+portrait"}
              alt={`${studentData.fullName} registered photo`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Student:</span>
              <span className="font-medium">{studentData.fullName}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">RFID:</span>
              <span className="font-mono text-sm">{studentData.rfid}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Registered:</span>
              <span className="font-medium">{new Date(studentData.registeredDate).toLocaleDateString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Live Camera Feed */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Camera className="w-6 h-6 text-blue-600" />
            <span>Live Verification</span>
          </CardTitle>
          <p className="text-sm text-slate-600">Look directly at the camera for face matching</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Camera Preview */}
          <div className="relative">
            <div className="aspect-square bg-slate-900 rounded-lg overflow-hidden relative">
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />

              {/* Face Detection Overlay */}
              {faceDetected && !isVerifying && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-64 border-2 border-green-400 rounded-lg animate-pulse" />
                </div>
              )}

              {/* Verification Progress Overlay */}
              {isVerifying && (
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2" />
                    <p className="text-sm">Matching faces...</p>
                    <div className="w-32 bg-slate-700 rounded-full h-2 mt-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${matchProgress}%` }}
                      />
                    </div>
                    <p className="text-xs mt-1">{Math.round(matchProgress)}%</p>
                  </div>
                </div>
              )}
            </div>
            <canvas ref={canvasRef} className="hidden" />
          </div>

          {/* Status Indicators */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Camera Status:</span>
              <Badge
                variant="outline"
                className={isStreaming ? "text-green-700 border-green-300" : "text-red-700 border-red-300"}
              >
                {isStreaming ? (
                  <>
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Active
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-3 h-3 mr-1" />
                    Inactive
                  </>
                )}
              </Badge>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Face Detection:</span>
              <Badge
                variant="outline"
                className={faceDetected ? "text-green-700 border-green-300" : "text-yellow-700 border-yellow-300"}
              >
                {faceDetected ? (
                  <>
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Detected
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-3 h-3 mr-1" />
                    Looking...
                  </>
                )}
              </Badge>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button variant="outline" onClick={onBack} disabled={isVerifying} className="flex-1 bg-transparent">
              Back
            </Button>

            <Button onClick={startVerification} disabled={!faceDetected || isVerifying} className="flex-1">
              {isVerifying ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Verify Face
                </>
              )}
            </Button>
          </div>

          {!faceDetected && !isVerifying && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-sm text-yellow-800">Please position your face in the camera view for detection</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
