"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Wifi, Camera, Shield } from "lucide-react"

export default function HomePage() {
  const [rtmpCode, setRtmpCode] = useState("")
  const [isValidating, setIsValidating] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const validateRtmpCode = async (code: string) => {
    // Simulate RTMP server validation
    // In real implementation, this would connect to DJI RTMP server
    return new Promise<boolean>((resolve) => {
      setTimeout(() => {
        // Mock validation - accept codes that start with 'rtmp://' and have at least 10 characters
        const isValid = code.startsWith("rtmp://") && code.length >= 15
        resolve(isValid)
      }, 2000)
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!rtmpCode.trim()) {
      setError("Please enter an RTMP server code")
      return
    }

    setIsValidating(true)

    try {
      const isValid = await validateRtmpCode(rtmpCode)

      if (isValid) {
        // Store RTMP code in sessionStorage for the monitoring page
        sessionStorage.setItem("rtmpCode", rtmpCode)
        router.push("/monitor")
      } else {
        setError("Invalid RTMP server code. Please check and try again.")
      }
    } catch (err) {
      setError("Failed to validate RTMP server code. Please try again.")
    } finally {
      setIsValidating(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
            <Camera className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold">DJI Monitoring System</CardTitle>
          <CardDescription>
            Enter your DJI RTMP server code to start monitoring with YOLO object detection
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="rtmp-code">RTMP Server Code</Label>
              <Input
                id="rtmp-code"
                type="text"
                placeholder="rtmp://your-server-address:port/stream"
                value={rtmpCode}
                onChange={(e) => setRtmpCode(e.target.value)}
                disabled={isValidating}
                className="font-mono text-sm"
              />
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button type="submit" className="w-full" disabled={isValidating}>
              {isValidating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Validating Connection...
                </>
              ) : (
                <>
                  <Wifi className="mr-2 h-4 w-4" />
                  Connect to Stream
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t">
            <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
              <Shield className="w-4 h-4" />
              <span className="font-medium">Features</span>
            </div>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Real-time DJI camera feed</li>
              <li>• YOLO object detection</li>
              <li>• Live stream monitoring</li>
              <li>• Performance metrics</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
