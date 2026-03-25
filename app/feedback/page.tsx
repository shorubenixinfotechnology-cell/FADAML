import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FeedbackContent } from "@/components/feedback-content"

export default function FeedbackPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 pt-16">
        <FeedbackContent />
      </main>
      <Footer />
    </div>
  )
}
