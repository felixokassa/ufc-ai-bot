import Link from "next/link"
import { ArrowLeft, Shield, Lock } from "lucide-react"

export function AdminHeader() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="w-9 h-9 flex items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Back to home"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div className="flex items-center gap-2">
          <div className="relative w-8 h-8 flex items-center justify-center rounded-lg bg-primary/15 border border-primary/30">
            <Shield className="w-4 h-4 text-primary" />
            <div className="absolute inset-0 rounded-lg shadow-[0_0_10px_var(--neon-red-glow)] opacity-50" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-wider uppercase text-foreground leading-none">
              Control Center
            </h1>
            <p className="text-[9px] font-semibold tracking-[0.25em] uppercase text-primary leading-tight">
              Admin Panel
            </p>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20">
        <Lock className="w-3 h-3 text-primary" />
        <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
          Authorized
        </span>
      </div>
    </header>
  )
}
