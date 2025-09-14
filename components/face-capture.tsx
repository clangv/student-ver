"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Camera, CheckCircle, AlertCircle, RotateCcw } from "lucide-react"

interface StudentData {
  rfid: string
  fullName: string
  lrn: string
  schoolName: string
  emergencyContact: string
}

interface FaceCaptureProps {
  studentData: StudentData
  onCapture: () => void
  onBack: () => void
}

export function FaceCapture({ studentData, onCapture, onBack }: FaceCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isStreaming, setIsStreaming] = useState(false)
  const [faceDetected, setFaceDetected] = useState(false)
  const [qualityScore, setQualityScore] = useState(0)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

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
          const detected = Math.random() > 0.3
          const quality = detected ? Math.floor(Math.random() * 40) + 60 : 0
          setFaceDetected(detected)
          setQualityScore(quality)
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

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return

    const canvas = canvasRef.current
    const video = videoRef.current
    const context = canvas.getContext("2d")

    if (context) {
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      context.drawImage(video, 0, 0)

      const imageData = canvas.toDataURL("image/jpeg")
      setCapturedImage(imageData)
      setIsProcessing(true)

      // Simulate processing
      setTimeout(() => {
        setIsProcessing(false)
        onCapture()
      }, 2000)
    }
  }

  const retakePhoto = () => {
    setCapturedImage(null)
    setIsProcessing(false)
    startCamera()
  }

  const getQualityColor = (score: number) => {
    if (score >= 80) return "text-green-700 border-green-300"
    if (score >= 60) return "text-yellow-700 border-yellow-300"
    return "text-red-700 border-red-300"
  }

  const getQualityLabel = (score: number) => {
    if (score >= 80) return "Excellent"
    if (score >= 60) return "Good"
    return "Poor"
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Student Info Card */}
      <Card>
        <CardHeader>
          <CardTitle>Student Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm text-slate-600">RFID</p>
            <p className="font-mono text-sm bg-slate-100 p-2 rounded">{studentData.rfid}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-slate-600">Full Name</p>
            <p className="font-medium">{studentData.fullName}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-slate-600">LRN</p>
            <p className="font-medium">{studentData.lrn}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-slate-600">School</p>
            <p className="font-medium">{studentData.schoolName}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-slate-600">Emergency Contact</p>
            <p className="font-medium">{studentData.emergencyContact}</p>
          </div>
        </CardContent>
      </Card>

      {/* Face Capture Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Camera className="w-6 h-6 text-blue-600" />
            <span>Face Capture</span>
          </CardTitle>
          <p className="text-sm text-slate-600">Position your face in the center of the frame for best results</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Camera Preview */}
          <div className="relative">
            <div className="aspect-video bg-slate-900 rounded-lg overflow-hidden relative">
              {!capturedImage ? (
                <>
                  <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
                  {/* Face Detection Overlay */}
                  {faceDetected && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-48 h-64 border-2 border-green-400 rounded-lg animate-pulse" />
                    </div>
                  )}
                </>
              ) : (
                <img
                  src={capturedImage || "/placeholder.svg"}
                  alt="Captured face"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <canvas ref={canvasRef} className="hidden" />
          </div>

          {/* Status Indicators */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Face Detection:</span>
              <Badge
                variant="outline"
                className={faceDetected ? "text-green-700 border-green-300" : "text-red-700 border-red-300"}
              >
                {faceDetected ? (
                  <>
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Detected
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-3 h-3 mr-1" />
                    Not Detected
                  </>
                )}
              </Badge>
            </div>

            {faceDetected && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Image Quality:</span>
                <Badge variant="outline" className={getQualityColor(qualityScore)}>
                  {getQualityLabel(qualityScore)} ({qualityScore}%)
                </Badge>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button variant="outline" onClick={onBack} disabled={isProcessing} className="flex-1 bg-transparent">
              Back
            </Button>

            {!capturedImage ? (
              <Button
                onClick={capturePhoto}
                disabled={!faceDetected || qualityScore < 60 || isProcessing}
                className="flex-1"
              >
                <Camera className="w-4 h-4 mr-2" />
                Capture Face
              </Button>
            ) : (
              <Button variant="outline" onClick={retakePhoto} disabled={isProcessing} className="flex-1 bg-transparent">
                <RotateCcw className="w-4 h-4 mr-2" />
                Retake
              </Button>
            )}
          </div>

          {isProcessing && (
            <div className="text-center py-4">
              <div className="inline-flex items-center space-x-2 text-blue-600">
                <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                <span className="text-sm">Processing face data...</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
