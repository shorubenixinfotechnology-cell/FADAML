import { Shield, Chrome } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <span className="font-bold">FADAML</span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <Link href="/demo" className="hover:text-foreground">
              Demo
            </Link>
            <Link href="/dashboard" className="hover:text-foreground">
              Dashboard
            </Link>
            <Link href="/extension" className="hover:text-foreground flex items-center gap-1">
              <Chrome className="h-4 w-4" />
              Extension
            </Link>
            <Link href="#features" className="hover:text-foreground">
              Features
            </Link>
            <Link href="/feedback" className="hover:text-foreground">
              Feedback
            </Link>
          </nav>

          <p className="text-sm text-muted-foreground">© 2025 FADAML. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
