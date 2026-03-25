"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Upload,
  LinkIcon,
  FileText,
  Loader2,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Brain,
  Shield,
  BarChart3,
} from "lucide-react"

interface AnalysisResult {
  isComplete: boolean
  overallScore: number
  classification: "genuine" | "suspicious" | "fake"
  confidence: number
  modelScores: {
    name: string
    score: number
    prediction: string
  }[]
  features: {
    name: string
    value: string
    risk: "low" | "medium" | "high"
  }[]
}

export function AdAnalyzer() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [adText, setAdText] = useState("")
  const [adUrl, setAdUrl] = useState("")
  const [result, setResult] = useState<AnalysisResult | null>(null)

  const handleAnalyze = async () => {
    if (!adText && !adUrl) return

    setIsAnalyzing(true)
    setResult(null)

    // Simulate analysis with realistic delay
    await new Promise((resolve) => setTimeout(resolve, 2500))

    // Generate mock results
    const mockResult: AnalysisResult = {
      isComplete: true,
      overallScore: Math.random() > 0.5 ? Math.random() * 30 + 5 : Math.random() * 50 + 40,
      classification: Math.random() > 0.6 ? "genuine" : Math.random() > 0.3 ? "suspicious" : "fake",
      confidence: Math.random() * 15 + 85,
      modelScores: [
        { name: "CatBoost", score: Math.random() * 20 + 80, prediction: Math.random() > 0.5 ? "Genuine" : "Fake" },
        { name: "XGBoost", score: Math.random() * 20 + 78, prediction: Math.random() > 0.5 ? "Genuine" : "Fake" },
        { name: "LightGBM", score: Math.random() * 20 + 76, prediction: Math.random() > 0.5 ? "Genuine" : "Fake" },
        { name: "Random Forest", score: Math.random() * 20 + 74, prediction: Math.random() > 0.5 ? "Genuine" : "Fake" },
        {
          name: "Neural Network",
          score: Math.random() * 20 + 72,
          prediction: Math.random() > 0.5 ? "Genuine" : "Fake",
        },
      ],
      features: [
        { name: "Urgency Language", value: "Detected", risk: Math.random() > 0.5 ? "high" : "medium" },
        { name: "Price Anomaly", value: "None", risk: "low" },
        { name: "Contact Info", value: "Valid", risk: "low" },
        { name: "Grammar Quality", value: "Good", risk: "low" },
        { name: "Domain Age", value: "2+ years", risk: "low" },
        { name: "Similar Ads", value: "3 matches", risk: Math.random() > 0.7 ? "medium" : "low" },
      ],
    }

    // Adjust classification based on score
    if (mockResult.overallScore < 30) {
      mockResult.classification = "genuine"
    } else if (mockResult.overallScore < 60) {
      mockResult.classification = "suspicious"
    } else {
      mockResult.classification = "fake"
    }

    setResult(mockResult)
    setIsAnalyzing(false)
  }

  const getClassificationColor = (classification: string) => {
    switch (classification) {
      case "genuine":
        return "text-success"
      case "suspicious":
        return "text-warning"
      case "fake":
        return "text-destructive"
      default:
        return "text-muted-foreground"
    }
  }

  const getClassificationIcon = (classification: string) => {
    switch (classification) {
      case "genuine":
        return <CheckCircle className="h-8 w-8 text-success" />
      case "suspicious":
        return <AlertTriangle className="h-8 w-8 text-warning" />
      case "fake":
        return <XCircle className="h-8 w-8 text-destructive" />
      default:
        return null
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "bg-success/10 text-success border-success/20"
      case "medium":
        return "bg-warning/10 text-warning border-warning/20"
      case "high":
        return "bg-destructive/10 text-destructive border-destructive/20"
      default:
        return ""
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Input Section */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Input Advertisement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="text" className="w-full">
              <TabsList className="mb-4 w-full">
                <TabsTrigger value="text" className="flex-1">
                  <FileText className="mr-2 h-4 w-4" />
                  Text
                </TabsTrigger>
                <TabsTrigger value="url" className="flex-1">
                  <LinkIcon className="mr-2 h-4 w-4" />
                  URL
                </TabsTrigger>
                <TabsTrigger value="image" className="flex-1">
                  <Upload className="mr-2 h-4 w-4" />
                  Image
                </TabsTrigger>
              </TabsList>

              <TabsContent value="text" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="ad-title">Ad Title</Label>
                  <Input id="ad-title" placeholder="Enter advertisement title..." className="bg-secondary/50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ad-content">Ad Content</Label>
                  <Textarea
                    id="ad-content"
                    placeholder="Paste the full advertisement text here..."
                    className="min-h-[200px] bg-secondary/50"
                    value={adText}
                    onChange={(e) => setAdText(e.target.value)}
                  />
                </div>
              </TabsContent>

              <TabsContent value="url" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="ad-url">Advertisement URL</Label>
                  <Input
                    id="ad-url"
                    type="url"
                    placeholder="https://example.com/ad/..."
                    className="bg-secondary/50"
                    value={adUrl}
                    onChange={(e) => setAdUrl(e.target.value)}
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  Our system will automatically fetch and analyze the advertisement content.
                </p>
              </TabsContent>

              <TabsContent value="image" className="space-y-4">
                <div className="flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-secondary/30 transition-colors hover:border-primary/50 hover:bg-secondary/50">
                  <Upload className="mb-4 h-10 w-10 text-muted-foreground" />
                  <p className="text-sm font-medium">Drop image here or click to upload</p>
                  <p className="mt-1 text-xs text-muted-foreground">PNG, JPG, or GIF up to 10MB</p>
                </div>
              </TabsContent>
            </Tabs>

            <Button
              className="mt-6 w-full"
              size="lg"
              onClick={handleAnalyze}
              disabled={isAnalyzing || (!adText && !adUrl)}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain className="mr-2 h-4 w-4" />
                  Analyze Advertisement
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Sample Ads */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Try Sample Advertisements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              "Genuine product listing with verified seller",
              "Suspicious offer with unrealistic discount",
              "Fake investment opportunity scam",
            ].map((sample, idx) => (
              <Button
                key={idx}
                variant="outline"
                size="sm"
                className="w-full justify-start text-left bg-transparent"
                onClick={() => setAdText(sample)}
              >
                {sample}
              </Button>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Results Section */}
      <div className="space-y-6">
        {isAnalyzing && (
          <Card>
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center">
                <div className="relative">
                  <div className="h-20 w-20 animate-spin rounded-full border-4 border-muted border-t-primary" />
                  <Brain className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-primary" />
                </div>
                <p className="mt-6 font-medium">Running AutoML Analysis</p>
                <p className="mt-2 text-sm text-muted-foreground">Processing through 5 model ensemble...</p>
              </div>
            </CardContent>
          </Card>
        )}

        {result && (
          <>
            {/* Main Result */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Analysis Result
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-6">
                  {getClassificationIcon(result.classification)}
                  <div className="flex-1">
                    <p className={`text-2xl font-bold capitalize ${getClassificationColor(result.classification)}`}>
                      {result.classification}
                    </p>
                    <p className="text-sm text-muted-foreground">Confidence: {result.confidence.toFixed(1)}%</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold">{result.overallScore.toFixed(0)}%</p>
                    <p className="text-xs text-muted-foreground">Risk Score</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Model Scores */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Model Ensemble Scores
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {result.modelScores.map((model) => (
                  <div key={model.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{model.name}</span>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {model.prediction}
                        </Badge>
                        <span className="text-sm font-medium">{model.score.toFixed(1)}%</span>
                      </div>
                    </div>
                    <Progress value={model.score} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Feature Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Feature Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2 sm:grid-cols-2">
                  {result.features.map((feature) => (
                    <div
                      key={feature.name}
                      className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-3"
                    >
                      <span className="text-sm">{feature.name}</span>
                      <Badge variant="outline" className={getRiskColor(feature.risk)}>
                        {feature.value}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {!isAnalyzing && !result && (
          <Card>
            <CardContent className="py-16">
              <div className="flex flex-col items-center justify-center text-center">
                <div className="rounded-full bg-secondary p-6">
                  <Brain className="h-12 w-12 text-muted-foreground" />
                </div>
                <p className="mt-6 font-medium">Ready to Analyze</p>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  Enter advertisement content on the left and click analyze to get a comprehensive fraud assessment.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
