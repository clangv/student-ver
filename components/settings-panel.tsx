"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Camera, Database, Shield, Bell } from "lucide-react"

export function SettingsPanel() {
  const [settings, setSettings] = useState({
    // Camera Settings
    cameraResolution: "640x480",
    faceDetectionSensitivity: [75],
    verificationThreshold: [80],

    // System Settings
    autoBackup: true,
    backupInterval: "24",
    logRetention: "30",

    // Security Settings
    requireAdminAuth: true,
    sessionTimeout: "60",
    maxFailedAttempts: "3",

    // Notification Settings
    emailNotifications: true,
    smsAlerts: false,
    systemAlerts: true,
  })

  const handleSave = () => {
    console.log("Saving settings:", settings)
    // Here you would save settings to the backend
  }

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all settings to default?")) {
      console.log("Resetting settings to default...")
      // Reset to default values
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Camera Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Camera className="w-5 h-5 text-blue-600" />
            <span>Camera Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="resolution">Camera Resolution</Label>
            <Select
              value={settings.cameraResolution}
              onValueChange={(value) => setSettings((prev) => ({ ...prev, cameraResolution: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="320x240">320x240 (Low)</SelectItem>
                <SelectItem value="640x480">640x480 (Medium)</SelectItem>
                <SelectItem value="1280x720">1280x720 (High)</SelectItem>
                <SelectItem value="1920x1080">1920x1080 (Full HD)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label>Face Detection Sensitivity: {settings.faceDetectionSensitivity[0]}%</Label>
            <Slider
              value={settings.faceDetectionSensitivity}
              onValueChange={(value) => setSettings((prev) => ({ ...prev, faceDetectionSensitivity: value }))}
              max={100}
              min={50}
              step={5}
              className="w-full"
            />
            <p className="text-xs text-slate-600">
              Higher values detect faces more easily but may increase false positives
            </p>
          </div>

          <div className="space-y-3">
            <Label>Verification Threshold: {settings.verificationThreshold[0]}%</Label>
            <Slider
              value={settings.verificationThreshold}
              onValueChange={(value) => setSettings((prev) => ({ ...prev, verificationThreshold: value }))}
              max={95}
              min={60}
              step={5}
              className="w-full"
            />
            <p className="text-xs text-slate-600">Minimum confidence required for successful verification</p>
          </div>
        </CardContent>
      </Card>

      {/* System Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Database className="w-5 h-5 text-blue-600" />
            <span>System Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Automatic Backup</Label>
              <p className="text-xs text-slate-600">Enable daily database backups</p>
            </div>
            <Switch
              checked={settings.autoBackup}
              onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, autoBackup: checked }))}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="backup-interval">Backup Interval (hours)</Label>
            <Input
              id="backup-interval"
              type="number"
              value={settings.backupInterval}
              onChange={(e) => setSettings((prev) => ({ ...prev, backupInterval: e.target.value }))}
              min="1"
              max="168"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="log-retention">Log Retention (days)</Label>
            <Input
              id="log-retention"
              type="number"
              value={settings.logRetention}
              onChange={(e) => setSettings((prev) => ({ ...prev, logRetention: e.target.value }))}
              min="7"
              max="365"
            />
          </div>
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-blue-600" />
            <span>Security Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Require Admin Authentication</Label>
              <p className="text-xs text-slate-600">Require login for admin functions</p>
            </div>
            <Switch
              checked={settings.requireAdminAuth}
              onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, requireAdminAuth: checked }))}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
            <Input
              id="session-timeout"
              type="number"
              value={settings.sessionTimeout}
              onChange={(e) => setSettings((prev) => ({ ...prev, sessionTimeout: e.target.value }))}
              min="5"
              max="480"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="max-attempts">Max Failed Attempts</Label>
            <Input
              id="max-attempts"
              type="number"
              value={settings.maxFailedAttempts}
              onChange={(e) => setSettings((prev) => ({ ...prev, maxFailedAttempts: e.target.value }))}
              min="1"
              max="10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-blue-600" />
            <span>Notifications</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>Email Notifications</Label>
              <p className="text-xs text-slate-600">Send alerts via email</p>
            </div>
            <Switch
              checked={settings.emailNotifications}
              onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, emailNotifications: checked }))}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>SMS Alerts</Label>
              <p className="text-xs text-slate-600">Send critical alerts via SMS</p>
            </div>
            <Switch
              checked={settings.smsAlerts}
              onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, smsAlerts: checked }))}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label>System Alerts</Label>
              <p className="text-xs text-slate-600">Show in-app notifications</p>
            </div>
            <Switch
              checked={settings.systemAlerts}
              onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, systemAlerts: checked }))}
            />
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="lg:col-span-2 flex justify-end space-x-4">
        <Button variant="outline" onClick={handleReset}>
          Reset to Default
        </Button>
        <Button onClick={handleSave}>Save Settings</Button>
      </div>
    </div>
  )
}
