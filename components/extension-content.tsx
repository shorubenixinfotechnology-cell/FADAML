"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Chrome,
  Download,
  Shield,
  Zap,
  Eye,
  Bell,
  Settings,
  CheckCircle2,
  Code,
  FileJson,
  FolderOpen,
  Loader2,
} from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Real-time Protection",
    description: "Automatically scans and flags suspicious ads as you browse",
  },
  {
    icon: Zap,
    title: "Instant Analysis",
    description: "Get fraud scores in milliseconds without slowing down your browsing",
  },
  {
    icon: Eye,
    title: "Visual Indicators",
    description: "Clear visual badges show ad trust levels directly on the page",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description: "Receive notifications when high-risk advertisements are detected",
  },
]

const installSteps = [
  {
    step: 1,
    title: "Download Extension",
    description: "Click the download button to get the extension ZIP file",
  },
  {
    step: 2,
    title: "Extract Files",
    description: "Unzip the downloaded file to a folder on your computer",
  },
  {
    step: 3,
    title: "Open Chrome Extensions",
    description: "Navigate to chrome://extensions in your browser",
  },
  {
    step: 4,
    title: "Enable Developer Mode",
    description: "Toggle the Developer mode switch in the top right corner",
  },
  {
    step: 5,
    title: "Load Extension",
    description: 'Click "Load unpacked" and select the extracted folder',
  },
  {
    step: 6,
    title: "Start Browsing",
    description: "The FADAML icon will appear in your toolbar - you're protected!",
  },
]

const extensionFiles = [
  { name: "manifest.json", icon: FileJson, description: "Extension configuration" },
  { name: "popup.html", icon: Code, description: "Extension popup interface" },
  { name: "popup.js", icon: Code, description: "Popup functionality" },
  { name: "content.js", icon: Code, description: "Page content scanner" },
  { name: "background.js", icon: Code, description: "Background service worker" },
  { name: "styles.css", icon: Code, description: "Extension styles" },
]

export function ExtensionContent() {
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadError, setDownloadError] = useState<string | null>(null)

  const handleDownload = async () => {
    setIsDownloading(true)
    setDownloadError(null)

    try {
      const response = await fetch("/api/download-extension")

      if (!response.ok) {
        throw new Error("Failed to download extension")
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = "fadaml-extension.zip"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Download error:", error)
      setDownloadError("Failed to download. Please try again.")
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <div className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm text-muted-foreground">
            <Chrome className="h-4 w-4" />
            Browser Extension
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            FADAML for <span className="text-primary">Chrome</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Protect yourself from fake advertisements in real-time. Our Chrome extension uses the same powerful ML
            models to analyze ads as you browse.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" onClick={handleDownload} disabled={isDownloading}>
              {isDownloading ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                <Download className="mr-2 h-5 w-5" />
              )}
              {isDownloading ? "Downloading..." : "Download Extension"}
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#installation">View Installation Guide</a>
            </Button>
          </div>
          {downloadError && <p className="mt-4 text-sm text-destructive">{downloadError}</p>}
        </div>

        {/* Features Grid */}
        <div className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="border-border bg-card/50">
              <CardHeader>
                <div className="mb-2 inline-flex rounded-lg bg-primary/10 p-2 w-fit">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Extension Preview */}
        <div className="mt-24">
          <h2 className="text-center text-3xl font-bold tracking-tight">How It Works</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            The extension integrates seamlessly with your browsing experience
          </p>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Popup Preview */}
            <Card className="border-border bg-card overflow-hidden">
              <CardHeader className="bg-secondary/30 border-b border-border">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <CardTitle>Extension Popup</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="rounded-lg border border-border bg-background p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Shield className="h-6 w-6 text-primary" />
                      <span className="font-bold">FADAML</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-green-500">
                      <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                      Active
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                      <span className="text-sm">Ads Scanned</span>
                      <span className="font-bold text-primary">24</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                      <span className="text-sm">Threats Blocked</span>
                      <span className="font-bold text-destructive">3</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                      <span className="text-sm">Trust Score</span>
                      <span className="font-bold text-green-500">Safe</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4" size="sm">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Page Overlay Preview */}
            <Card className="border-border bg-card overflow-hidden">
              <CardHeader className="bg-secondary/30 border-b border-border">
                <div className="flex items-center gap-2">
                  <Eye className="h-5 w-5 text-primary" />
                  <CardTitle>Page Overlay</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="rounded-lg border border-border bg-background p-4 space-y-4">
                  {/* Fake ad example - flagged */}
                  <div className="relative rounded-lg border-2 border-destructive/50 bg-destructive/5 p-3">
                    <div className="absolute -top-2 -right-2 flex items-center gap-1 rounded-full bg-destructive px-2 py-0.5 text-xs text-destructive-foreground">
                      <Shield className="h-3 w-3" />
                      Fake
                    </div>
                    <div className="h-16 rounded bg-secondary/50 flex items-center justify-center text-muted-foreground text-sm">
                      Suspicious Advertisement
                    </div>
                  </div>
                  {/* Safe ad example */}
                  <div className="relative rounded-lg border-2 border-green-500/50 bg-green-500/5 p-3">
                    <div className="absolute -top-2 -right-2 flex items-center gap-1 rounded-full bg-green-500 px-2 py-0.5 text-xs text-white">
                      <CheckCircle2 className="h-3 w-3" />
                      Safe
                    </div>
                    <div className="h-16 rounded bg-secondary/50 flex items-center justify-center text-muted-foreground text-sm">
                      Verified Advertisement
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Installation Guide */}
        <div id="installation" className="mt-24 scroll-mt-24">
          <h2 className="text-center text-3xl font-bold tracking-tight">Installation Guide</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            Follow these simple steps to install the FADAML Chrome extension
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {installSteps.map((item) => (
              <Card key={item.step} className="border-border bg-card/50">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Extension Files */}
        <div className="mt-24">
          <Tabs defaultValue="files" className="w-full">
            <div className="flex flex-col items-center">
              <h2 className="text-3xl font-bold tracking-tight">Extension Structure</h2>
              <p className="mt-4 max-w-2xl text-center text-muted-foreground">
                Explore the extension files or view the source code
              </p>
              <TabsList className="mt-8">
                <TabsTrigger value="files">Files Overview</TabsTrigger>
                <TabsTrigger value="manifest">manifest.json</TabsTrigger>
                <TabsTrigger value="content">content.js</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="files" className="mt-8">
              <Card className="border-border bg-card/50">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <FolderOpen className="h-5 w-5 text-primary" />
                    <CardTitle>fadaml-extension/</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {extensionFiles.map((file) => (
                      <div
                        key={file.name}
                        className="flex items-center gap-3 rounded-lg border border-border bg-background p-3"
                      >
                        <file.icon className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">{file.name}</p>
                          <p className="text-xs text-muted-foreground">{file.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="manifest" className="mt-8">
              <Card className="border-border bg-card/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileJson className="h-5 w-5 text-primary" />
                    manifest.json
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="overflow-x-auto rounded-lg bg-secondary/50 p-4 text-sm">
                    <code>{`{
  "manifest_version": 3,
  "name": "FADAML - Fake Ad Detector",
  "version": "1.0.0",
  "description": "Detect fake advertisements using AutoML",
  "permissions": ["activeTab", "storage", "scripting"],
  "host_permissions": ["<all_urls>"],
  "action": {
    "default_popup": "popup.html",
    "default_icon": {
      "16": "icons/icon16.png",
      "48": "icons/icon48.png",
      "128": "icons/icon128.png"
    }
  },
  "background": {
    "service_worker": "background.js"
  },
  "content_scripts": [{
    "matches": ["<all_urls>"],
    "js": ["content.js"],
    "css": ["styles.css"]
  }],
  "icons": {
    "16": "icons/icon16.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  }
}`}</code>
                  </pre>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="content" className="mt-8">
              <Card className="border-border bg-card/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="h-5 w-5 text-primary" />
                    content.js
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="overflow-x-auto rounded-lg bg-secondary/50 p-4 text-sm">
                    <code>{`// FADAML Content Script
const AD_SELECTORS = [
  '[data-ad]', '.ad', '.advertisement',
  '[id*="google_ads"]', '.sponsored'
];

function analyzeAd(element) {
  const text = element.textContent || '';
  const images = element.querySelectorAll('img');
  
  // Send to background for ML analysis
  chrome.runtime.sendMessage({
    type: 'ANALYZE_AD',
    data: { text, imageCount: images.length }
  }, (response) => {
    if (response.isFake) {
      markAsFake(element, response.score);
    } else {
      markAsSafe(element, response.score);
    }
  });
}

function scanPage() {
  AD_SELECTORS.forEach(selector => {
    document.querySelectorAll(selector).forEach(analyzeAd);
  });
}

// Initial scan and mutation observer
scanPage();
new MutationObserver(scanPage)
  .observe(document.body, { childList: true, subtree: true });`}</code>
                  </pre>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* CTA */}
        <div className="mt-24 rounded-2xl border border-border bg-card/50 p-8 text-center sm:p-12">
          <Chrome className="mx-auto h-12 w-12 text-primary" />
          <h2 className="mt-6 text-2xl font-bold sm:text-3xl">Ready to Browse Safely?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Download the FADAML Chrome extension and start protecting yourself from fake advertisements today.
          </p>
          <Button size="lg" className="mt-8" onClick={handleDownload} disabled={isDownloading}>
            {isDownloading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Download className="mr-2 h-5 w-5" />}
            {isDownloading ? "Downloading..." : "Download Extension"}
          </Button>
        </div>
      </div>
    </div>
  )
}
