import { Brain, Layers, Zap, Shield, BarChart3, Globe } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AutoML Pipeline",
    description:
      "Automatically selects the best models and fine-tunes hyperparameters for optimal classification performance.",
  },
  {
    icon: Layers,
    title: "Model Stacking",
    description: "Combines CatBoost, XGBoost, LightGBM, Random Forests, and Neural Networks for superior accuracy.",
  },
  {
    icon: Zap,
    title: "Real-time Detection",
    description: "Process and classify advertisements in milliseconds with our optimized inference pipeline.",
  },
  {
    icon: Shield,
    title: "Multimodal Analysis",
    description: "Analyzes both text and image content to identify sophisticated fraudulent patterns.",
  },
  {
    icon: BarChart3,
    title: "Explainable AI",
    description: "Provides interpretable results with feature importance and confidence scores.",
  },
  {
    icon: Globe,
    title: "Multi-language Support",
    description: "Scalable detection capabilities across various domains and languages.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="border-t border-border bg-card/50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Powered by Advanced ML</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            FADAML leverages cutting-edge machine learning techniques to deliver unmatched accuracy in fake
            advertisement detection.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
