import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ExtensionContent } from "@/components/extension-content"

export default function ExtensionPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        <ExtensionContent />
      </main>
      <Footer />
    </div>
  )
}
