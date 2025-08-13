"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Camera, Wifi, WifiOff, Settings, Activity, Eye, ArrowLeft, Play, Pause, RotateCcw } from "lucide-react"

interface DetectedObject {
  id: string
  class: string
  confidence: number
  bbox: {
    x: number
    y: number
    width: number
    height: number
  }
}

export default function MonitorPage() {
  const [rtmpCode, setRtmpCode] = useState("")
  const [isConnected, setIsConnected] = useState(false)
  const [isDetecting, setIsDetecting] = useState(false)
  const [detectedObjects, setDetectedObjects] = useState<DetectedObject[]>([])
  const [streamInfo, setStreamInfo] = useState({
    resolution: "1920x1080",
    frameRate: 30,
    bitrate: "5.2 Mbps",
  })
  const [performance, setPerformance] = useState({
    cpu: 45,
    memory: 62,
    gpu: 78,
  })
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const router = useRouter()

  useEffect(() => {
    // Get RTMP code from sessionStorage
    const storedRtmpCode = sessionStorage.getItem("rtmpCode")
    if (!storedRtmpCode) {
      router.push("/")
      return
    }

    setRtmpCode(storedRtmpCode)

    // Simulate connection establishment
    setTimeout(() => {
      setIsConnected(true)
      startYoloDetection()
    }, 1500)

    // Simulate performance monitoring
    const performanceInterval = setInterval(() => {
      setPerformance((prev) => ({
        cpu: Math.max(20, Math.min(90, prev.cpu + (Math.random() - 0.5) * 10)),
        memory: Math.max(30, Math.min(85, prev.memory + (Math.random() - 0.5) * 8)),
        gpu: Math.max(40, Math.min(95, prev.gpu + (Math.random() - 0.5) * 12)),
      }))
    }, 2000)

    return () => {
      clearInterval(performanceInterval)
    }
  }, [router])

  const startYoloDetection = () => {
    setIsDetecting(true)

    // Simulate YOLO object detection
    const detectionInterval = setInterval(() => {
      const mockObjects: DetectedObject[] = [
        {
          id: "1",
          class: "person",
          confidence: 0.89,
          bbox: { x: 150, y: 200, width: 80, height: 160 },
        },
        {
          id: "2",
          class: "car",
          confidence: 0.76,
          bbox: { x: 300, y: 250, width: 120, height: 80 },
        },
        {
          id: "3",
          class: "bicycle",
          confidence: 0.65,
          bbox: { x: 450, y: 280, width: 60, height: 90 },
        },
      ].filter(() => Math.random() > 0.3) // Randomly show/hide objects

      setDetectedObjects(mockObjects)
    }, 1000)

    return () => clearInterval(detectionInterval)
  }

  const drawDetections = () => {
    const canvas = canvasRef.current
    const video = videoRef.current

    if (!canvas || !video) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw bounding boxes
    detectedObjects.forEach((obj) => {
      ctx.strokeStyle = "#00ff00"
      ctx.lineWidth = 2
      ctx.strokeRect(obj.bbox.x, obj.bbox.y, obj.bbox.width, obj.bbox.height)

      // Draw label
      ctx.fillStyle = "#00ff00"
      ctx.font = "14px Arial"
      ctx.fillText(`${obj.class} (${(obj.confidence * 100).toFixed(1)}%)`, obj.bbox.x, obj.bbox.y - 5)
    })
  }

  useEffect(() => {
    drawDetections()
  }, [detectedObjects])

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" onClick={() => router.push("/")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold">DJI Monitoring Dashboard</h1>
              <p className="text-sm text-muted-foreground font-mono">{rtmpCode}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isConnected ? (
              <Badge variant="default" className="bg-green-500">
                <Wifi className="w-3 h-3 mr-1" />
                Connected
              </Badge>
            ) : (
              <Badge variant="destructive">
                <WifiOff className="w-3 h-3 mr-1" />
                Connecting...
              </Badge>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Video Feed */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="w-5 h-5" />
                  Live Camera Feed
                  {isDetecting && (
                    <Badge variant="secondary" className="ml-auto">
                      <Eye className="w-3 h-3 mr-1" />
                      YOLO Active
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                  {/* Simulated video feed */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-gray-900 flex items-center justify-center">
                    <div className="text-white text-center">
                      <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg">DJI Camera Feed</p>
                      <p className="text-sm opacity-75">
                        {streamInfo.resolution} @ {streamInfo.frameRate}fps
                      </p>
                    </div>
                  </div>

                  {/* Detection overlay canvas */}
                  <canvas ref={canvasRef} width={640} height={360} className="absolute inset-0 w-full h-full" />

                  {/* Stream controls */}
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    <Button size="sm" variant="secondary">
                      <Play className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="secondary">
                      <Pause className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="secondary">
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Stream Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Stream Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Resolution</span>
                  <span className="text-sm font-mono">{streamInfo.resolution}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Frame Rate</span>
                  <span className="text-sm font-mono">{streamInfo.frameRate} fps</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Bitrate</span>
                  <span className="text-sm font-mono">{streamInfo.bitrate}</span>
                </div>
              </CardContent>
            </Card>

            {/* Detected Objects */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  Detected Objects
                </CardTitle>
              </CardHeader>
              <CardContent>
                {detectedObjects.length > 0 ? (
                  <div className="space-y-2">
                    {detectedObjects.map((obj) => (
                      <div key={obj.id} className="flex items-center justify-between p-2 bg-muted rounded">
                        <span className="text-sm font-medium capitalize">{obj.class}</span>
                        <Badge variant="outline">{(obj.confidence * 100).toFixed(1)}%</Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No objects detected</p>
                )}
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>CPU Usage</span>
                    <span>{performance.cpu}%</span>
                  </div>
                  <Progress value={performance.cpu} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Memory</span>
                    <span>{performance.memory}%</span>
                  </div>
                  <Progress value={performance.memory} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>GPU Usage</span>
                    <span>{performance.gpu}%</span>
                  </div>
                  <Progress value={performance.gpu} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  YOLO Settings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Configure Model
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
