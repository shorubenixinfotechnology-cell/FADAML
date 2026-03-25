const stats = [
  { value: "98.7%", label: "Detection Accuracy", company: "Benchmark Dataset" },
  { value: "50ms", label: "Average Latency", company: "Production Inference" },
  { value: "300%", label: "Faster Training", company: "vs Traditional ML" },
  { value: "10M+", label: "Ads Processed", company: "Monthly Volume" },
]

export function StatsSection() {
  return (
    <section className="border-y border-border">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <p className="text-3xl font-bold tracking-tight lg:text-4xl">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              <p className="mt-2 text-xs font-medium text-primary">{stat.company}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
