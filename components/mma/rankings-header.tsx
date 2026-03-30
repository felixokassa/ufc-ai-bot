"use client"

import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export function RankingsHeader() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="w-9 h-9 flex items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-lg font-bold tracking-wider uppercase text-foreground leading-none">
            Rankings
          </h1>
          <p className="text-[10px] font-medium tracking-[0.3em] uppercase text-muted-foreground leading-tight">
            Global MMA Rankings
          </p>
        </div>
      </div>
      <span className="text-[9px] font-semibold tracking-widest uppercase text-muted-foreground/50 bg-secondary px-2.5 py-1 rounded-full">
        BALLDONTLIE
      </span>
    </header>
  )
}
