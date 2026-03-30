"use client"

import Link from "next/link"
import { ArrowLeft, Tv } from "lucide-react"

interface CompanionHeaderProps {
  event: string
  league: string
  leagueColor: string
  weightClass: string
}

export function CompanionHeader({ event, league, leagueColor, weightClass }: CompanionHeaderProps) {
  return (
    <header
      className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 border-b border-border/50"
      style={{
        background: "linear-gradient(180deg, rgba(13,10,10,0.95) 0%, rgba(13,10,10,0.85) 100%)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="w-8 h-8 flex items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Back to home"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <div className="flex items-center gap-2">
            <span
              className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded"
              style={{
                color: leagueColor,
                backgroundColor: `${leagueColor}15`,
                border: `1px solid ${leagueColor}30`,
              }}
            >
              {league}
            </span>
            <span className="text-xs font-bold text-foreground">{event}</span>
          </div>
          <p className="text-[10px] text-muted-foreground font-medium mt-0.5">{weightClass}</p>
        </div>
      </div>
      <button
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/15 border border-primary/30 text-primary hover:bg-primary/20 transition-colors"
        aria-label="Watch live"
      >
        <Tv className="w-3.5 h-3.5" />
        <span className="text-[10px] font-bold uppercase tracking-wider">Watch</span>
      </button>
    </header>
  )
}
