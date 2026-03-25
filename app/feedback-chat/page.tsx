import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FeedbackChatbot } from "@/components/feedback-chatbot"

export default function FeedbackChatPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 pt-16">
        <FeedbackChatbot />
      </main>
      <Footer />
    </div>
  )
}
