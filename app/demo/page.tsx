import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AdAnalyzer } from "@/components/ad-analyzer"

export default function DemoPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Ad Detection Demo</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Submit an advertisement for analysis. Our AutoML system will evaluate it using multiple models and provide
              a comprehensive fraud assessment.
            </p>
          </div>
          <AdAnalyzer />
        </div>
      </main>
      <Footer />
    </div>
  )
}
