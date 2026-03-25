"use client"

export function ConfusionMatrix() {
  const matrix = [
    { actual: "Genuine", predictedGenuine: 9847, predictedSuspicious: 32, predictedFake: 21 },
    { actual: "Suspicious", predictedGenuine: 28, predictedSuspicious: 487, predictedFake: 15 },
    { actual: "Fake", predictedGenuine: 18, predictedSuspicious: 24, predictedFake: 958 },
  ]

  const getIntensity = (value: number, max: number) => {
    const ratio = value / max
    if (ratio > 0.8) return "bg-primary text-primary-foreground"
    if (ratio > 0.1) return "bg-primary/40 text-foreground"
    return "bg-destructive/30 text-foreground"
  }

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[400px]">
        <div className="mb-2 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <span>Predicted</span>
        </div>
        <div className="flex">
          <div className="flex w-24 flex-col items-center justify-center text-sm text-muted-foreground">
            <span className="rotate-180" style={{ writingMode: "vertical-rl" }}>
              Actual
            </span>
          </div>
          <div className="flex-1">
            <div className="mb-2 grid grid-cols-3 gap-2 text-center text-sm font-medium">
              <span>Genuine</span>
              <span>Suspicious</span>
              <span>Fake</span>
            </div>
            {matrix.map((row) => (
              <div key={row.actual} className="mb-2 grid grid-cols-3 gap-2">
                {[row.predictedGenuine, row.predictedSuspicious, row.predictedFake].map((value, idx) => (
                  <div
                    key={idx}
                    className={`flex h-16 flex-col items-center justify-center rounded-lg ${getIntensity(
                      value,
                      10000,
                    )}`}
                  >
                    <span className="text-lg font-bold">{value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            ))}
            <div className="mt-2 grid grid-cols-3 gap-2 text-center text-xs text-muted-foreground">
              {matrix.map((row) => (
                <span key={row.actual} className="font-medium">
                  {row.actual}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded bg-primary" />
            <span className="text-muted-foreground">True Positive (High)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded bg-primary/40" />
            <span className="text-muted-foreground">Moderate</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded bg-destructive/30" />
            <span className="text-muted-foreground">Misclassification</span>
          </div>
        </div>
      </div>
    </div>
  )
}
