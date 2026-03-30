"use client"

import { cn } from "@/lib/utils"
import type { RoundScore } from "./scoring-buttons"

interface RoundHistoryProps {
  roundScores: RoundScore[]
  currentRound: number
  fighterAName: string
  fighterBName: string
}

export function RoundHistory({
  roundScores,
  currentRound,
  fighterAName,
  fighterBName,
}: RoundHistoryProps) {
  const scoredRounds = roundScores.filter((s) => s.fighter !== null)
  const aTotal = scoredRounds.reduce((sum, s) => {
    if (s.fighter === "A") {
      return sum + (s.score === "10-9" ? 10 : 10)
    }
    return sum + (s.score === "10-8" ? 8 : 9)
  }, 0)
  const bTotal = scoredRounds.reduce((sum, s) => {
    if (s.fighter === "B") {
      return sum + (s.score === "10-9" ? 10 : 10)
    }
    return sum + (s.score === "10-8" ? 8 : 9)
  }, 0)

  return (
    <section className="px-4 py-3" aria-label="Round history">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Your Scorecard
        </h2>
        {scoredRounds.length > 0 && (
          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="text-primary">{aTotal}</span>
            <span className="text-muted-foreground">-</span>
            <span className="text-[#00B4D8]">{bTotal}</span>
          </div>
        )}
      </div>

      <div
        className="rounded-xl border border-border/50 bg-card p-3 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, var(--card) 0%, rgba(13,10,10,0.98) 100%)",
        }}
      >
        {/* Fighter name row */}
        <div className="flex items-center justify-between mb-3 px-1">
          <span className="text-[10px] font-bold text-primary uppercase tracking-wider truncate max-w-[100px]">
            {fighterAName}
          </span>
          <span className="text-[9px] text-muted-foreground uppercase tracking-wider">Round</span>
          <span className="text-[10px] font-bold text-[#00B4D8] uppercase tracking-wider truncate max-w-[100px]">
            {fighterBName}
          </span>
        </div>

        {/* Round steps */}
        <div className="flex flex-col gap-1.5">
          {roundScores.map((rs) => {
            const isCurrent = rs.round === currentRound
            const isScored = rs.fighter !== null
            const isFuture = rs.round > currentRound

            const aScore =
              rs.fighter === "A"
                ? 10
                : rs.fighter === "B"
                  ? rs.score === "10-8"
                    ? 8
                    : 9
                  : null
            const bScore =
              rs.fighter === "B"
                ? 10
                : rs.fighter === "A"
                  ? rs.score === "10-8"
                    ? 8
                    : 9
                  : null

            return (
              <div
                key={rs.round}
                className={cn(
                  "flex items-center justify-between px-3 py-2 rounded-lg transition-all",
                  isCurrent && "bg-secondary/80 border border-border/60",
                  !isCurrent && !isFuture && isScored && "bg-secondary/40",
                  isFuture && "opacity-40"
                )}
              >
                {/* Fighter A score */}
                <div className="w-10 text-center">
                  {isScored ? (
                    <span
                      className={cn(
                        "text-sm font-bold tabular-nums",
                        rs.fighter === "A" ? "text-primary" : "text-muted-foreground"
                      )}
                    >
                      {aScore}
                    </span>
                  ) : (
                    <span className="text-sm text-muted-foreground/40">--</span>
                  )}
                </div>

                {/* Round number */}
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold",
                    isCurrent
                      ? "bg-primary text-primary-foreground"
                      : isScored
                        ? "bg-muted text-foreground"
                        : "bg-transparent text-muted-foreground border border-border/50"
                  )}
                  style={{
                    boxShadow: isCurrent ? "0 0 12px var(--neon-red-glow)" : "none",
                  }}
                >
                  R{rs.round}
                </div>

                {/* Fighter B score */}
                <div className="w-10 text-center">
                  {isScored ? (
                    <span
                      className={cn(
                        "text-sm font-bold tabular-nums",
                        rs.fighter === "B" ? "text-[#00B4D8]" : "text-muted-foreground"
                      )}
                    >
                      {bScore}
                    </span>
                  ) : (
                    <span className="text-sm text-muted-foreground/40">--</span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
