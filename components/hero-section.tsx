import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-16">
      {/* Glow effect background */}
      <div className="pointer-events-none absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2">
        <div className="h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm text-muted-foreground">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
              AutoML-Powered Detection
            </div>

            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Detect fake ads <span className="text-primary">before they spread.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              FADAML is an end-to-end machine learning framework that harnesses multimodal and automated ML techniques
              to identify fraudulent advertisements with exceptional accuracy.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button size="lg" asChild>
                <Link href="/demo">
                  Try Demo
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/dashboard">
                  <Play className="mr-2 h-4 w-4" />
                  View Dashboard
                </Link>
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8 border-t border-border pt-8">
              <div>
                <p className="text-3xl font-bold text-primary">98.7%</p>
                <p className="mt-1 text-sm text-muted-foreground">Detection Accuracy</p>
              </div>
              <div>
                <p className="text-3xl font-bold">50ms</p>
                <p className="mt-1 text-sm text-muted-foreground">Avg Response Time</p>
              </div>
              <div>
                <p className="text-3xl font-bold">10M+</p>
                <p className="mt-1 text-sm text-muted-foreground">Ads Analyzed</p>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-lg">
              {/* Model Stacking Visualization */}
              <div className="rounded-xl border border-border bg-card p-6 shadow-2xl">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-medium">Model Ensemble</span>
                  <span className="text-xs text-muted-foreground">Live</span>
                </div>

                <div className="space-y-3">
                  {[
                    { name: "CatBoost", accuracy: 97.2, color: "bg-chart-1" },
                    { name: "XGBoost", accuracy: 96.8, color: "bg-chart-2" },
                    { name: "LightGBM", accuracy: 95.4, color: "bg-chart-3" },
                    { name: "Random Forest", accuracy: 94.1, color: "bg-chart-4" },
                    { name: "Neural Network", accuracy: 93.6, color: "bg-chart-5" },
                  ].map((model) => (
                    <div key={model.name} className="flex items-center gap-3">
                      <div className="w-28 text-sm text-muted-foreground">{model.name}</div>
                      <div className="flex-1 overflow-hidden rounded-full bg-secondary">
                        <div
                          className={`h-2 rounded-full ${model.color} transition-all duration-1000`}
                          style={{ width: `${model.accuracy}%` }}
                        />
                      </div>
                      <div className="w-14 text-right text-sm font-medium">{model.accuracy}%</div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between rounded-lg bg-secondary/50 p-4">
                  <span className="text-sm">Stacked Ensemble</span>
                  <span className="text-lg font-bold text-primary">98.7%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
