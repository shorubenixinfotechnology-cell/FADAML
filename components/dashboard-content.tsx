"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Shield,
  TrendingUp,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Activity,
  Cpu,
  Database,
  Layers,
} from "lucide-react"
import { ModelPerformanceChart } from "@/components/model-performance-chart"
import { DetectionTimelineChart } from "@/components/detection-timeline-chart"
import { ConfusionMatrix } from "@/components/confusion-matrix"

const stats = [
  {
    title: "Total Ads Analyzed",
    value: "2,847,392",
    change: "+12.5%",
    trend: "up",
    icon: Shield,
  },
  {
    title: "Detection Accuracy",
    value: "98.7%",
    change: "+0.3%",
    trend: "up",
    icon: TrendingUp,
  },
  {
    title: "Avg Response Time",
    value: "47ms",
    change: "-8ms",
    trend: "up",
    icon: Clock,
  },
  {
    title: "Fake Ads Blocked",
    value: "384,291",
    change: "+8.2%",
    trend: "up",
    icon: AlertTriangle,
  },
]

const recentDetections = [
  { id: "AD-2847392", classification: "fake", confidence: 97.2, time: "2 min ago" },
  { id: "AD-2847391", classification: "genuine", confidence: 99.1, time: "5 min ago" },
  { id: "AD-2847390", classification: "suspicious", confidence: 78.4, time: "8 min ago" },
  { id: "AD-2847389", classification: "genuine", confidence: 95.6, time: "12 min ago" },
  { id: "AD-2847388", classification: "fake", confidence: 94.8, time: "15 min ago" },
  { id: "AD-2847387", classification: "genuine", confidence: 98.3, time: "18 min ago" },
]

const modelMetrics = [
  { name: "CatBoost", accuracy: 97.2, precision: 96.8, recall: 97.5, f1: 97.1 },
  { name: "XGBoost", accuracy: 96.8, precision: 96.2, recall: 97.1, f1: 96.6 },
  { name: "LightGBM", accuracy: 95.4, precision: 95.1, recall: 95.8, f1: 95.4 },
  { name: "Random Forest", accuracy: 94.1, precision: 93.8, recall: 94.5, f1: 94.1 },
  { name: "Neural Network", accuracy: 93.6, precision: 93.2, recall: 94.0, f1: 93.6 },
  { name: "Stacked Ensemble", accuracy: 98.7, precision: 98.4, recall: 98.9, f1: 98.6 },
]

export function DashboardContent() {
  const getClassificationIcon = (classification: string) => {
    switch (classification) {
      case "genuine":
        return <CheckCircle className="h-4 w-4 text-success" />
      case "suspicious":
        return <AlertTriangle className="h-4 w-4 text-warning" />
      case "fake":
        return <XCircle className="h-4 w-4 text-destructive" />
      default:
        return null
    }
  }

  const getClassificationBadge = (classification: string) => {
    switch (classification) {
      case "genuine":
        return <Badge className="bg-success/10 text-success border-success/20">Genuine</Badge>
      case "suspicious":
        return <Badge className="bg-warning/10 text-warning border-warning/20">Suspicious</Badge>
      case "fake":
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">Fake</Badge>
      default:
        return null
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Model Performance Dashboard</h1>
          <p className="mt-1 text-muted-foreground">Real-time monitoring of FADAML detection system</p>
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="24h">
            <SelectTrigger className="w-32 bg-secondary/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1h">Last hour</SelectItem>
              <SelectItem value="24h">Last 24 hours</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
            </SelectContent>
          </Select>
          <Badge variant="outline" className="gap-1.5 py-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-success" />
            Live
          </Badge>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="mt-2 text-2xl font-bold">{stat.value}</p>
                  <p className="mt-1 text-xs text-success">{stat.change} vs last period</p>
                </div>
                <div className="rounded-lg bg-primary/10 p-2.5">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Activity className="h-5 w-5 text-primary" />
              Detection Volume
            </CardTitle>
          </CardHeader>
          <CardContent>
            <DetectionTimelineChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Layers className="h-5 w-5 text-primary" />
              Model Accuracy Comparison
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ModelPerformanceChart />
          </CardContent>
        </Card>
      </div>

      {/* Model Metrics & Recent Detections */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Model Metrics Table */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Cpu className="h-5 w-5 text-primary" />
              Model Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="accuracy">
              <TabsList className="mb-4">
                <TabsTrigger value="accuracy">Accuracy</TabsTrigger>
                <TabsTrigger value="precision">Precision</TabsTrigger>
                <TabsTrigger value="recall">Recall</TabsTrigger>
                <TabsTrigger value="f1">F1 Score</TabsTrigger>
              </TabsList>

              {["accuracy", "precision", "recall", "f1"].map((metric) => (
                <TabsContent key={metric} value={metric} className="space-y-3">
                  {modelMetrics.map((model) => (
                    <div key={model.name} className="flex items-center gap-4">
                      <div className="w-32 text-sm font-medium">{model.name}</div>
                      <div className="flex-1">
                        <div className="h-2.5 overflow-hidden rounded-full bg-secondary">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              model.name === "Stacked Ensemble" ? "bg-primary" : "bg-chart-2"
                            }`}
                            style={{
                              width: `${model[metric as keyof typeof model]}%`,
                            }}
                          />
                        </div>
                      </div>
                      <div className="w-16 text-right text-sm font-medium">
                        {(model[metric as keyof typeof model] as number).toFixed(1)}%
                      </div>
                    </div>
                  ))}
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>

        {/* Recent Detections */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Database className="h-5 w-5 text-primary" />
              Recent Detections
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentDetections.map((detection) => (
                <div
                  key={detection.id}
                  className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-3"
                >
                  <div className="flex items-center gap-3">
                    {getClassificationIcon(detection.classification)}
                    <div>
                      <p className="text-sm font-medium">{detection.id}</p>
                      <p className="text-xs text-muted-foreground">{detection.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    {getClassificationBadge(detection.classification)}
                    <p className="mt-1 text-xs text-muted-foreground">{detection.confidence.toFixed(1)}%</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Confusion Matrix */}
      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="h-5 w-5 text-primary" />
              Confusion Matrix (Stacked Ensemble)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ConfusionMatrix />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
