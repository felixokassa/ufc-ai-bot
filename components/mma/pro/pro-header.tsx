"use client"

import Link from "next/link"
import { ArrowLeft, Crown, Sparkles } from "lucide-react"

export function ProHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      {/* Gold accent line at top */}
      <div
        className="h-[2px] w-full"
        style={{
          background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
        }}
      />
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Back to home"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-wider uppercase text-foreground leading-none">
                Pro Analytics
              </h1>
              <span
                className="flex items-center gap-1 text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                style={{
                  color: "var(--gold)",
                  background: "linear-gradient(135deg, rgba(212,175,55,0.15), rgba(212,175,55,0.05))",
                  border: "1px solid rgba(212,175,55,0.3)",
                  boxShadow: "0 0 8px var(--gold-glow)",
                }}
              >
                <Crown className="w-2.5 h-2.5" />
                Pro
              </span>
            </div>
            <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-muted-foreground leading-tight">
              MMA Fight Lab
            </p>
          </div>
        </div>
        <button
          className="w-9 h-9 flex items-center justify-center rounded-full text-muted-foreground hover:text-gold transition-colors"
          style={{
            background: "linear-gradient(135deg, rgba(212,175,55,0.08), rgba(212,175,55,0.02))",
            border: "1px solid rgba(212,175,55,0.2)",
          }}
          aria-label="AI Insights"
        >
          <Sparkles className="w-4 h-4" />
        </button>
      </div>
    </header>
  )
}
