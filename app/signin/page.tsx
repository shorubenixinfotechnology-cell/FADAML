import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SignInForm } from "@/components/signin-form"

export default function SignInPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex flex-1 items-center justify-center px-4 pt-16">
        <SignInForm />
      </main>
      <Footer />
    </div>
  )
}
