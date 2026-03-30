"use client"

import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

export interface RoundScore {
  round: number
  fighter: "A" | "B" | null
  score: "10-9" | "10-8" | null
}

interface ScoringButtonsProps {
  fighterA: { name: string; country: string }
  fighterB: { name: string; country: string }
  currentRound: number
  roundScores: RoundScore[]
  onScore: (fighter: "A" | "B", score: "10-9" | "10-8") => void
}

export function ScoringButtons({
  fighterA,
  fighterB,
  currentRound,
  roundScores,
  onScore,
}: ScoringButtonsProps) {
  const currentScore = roundScores.find((s) => s.round === currentRound)
  const initialsA = fighterA.name
    .split(" ")
    .map((n) => n[0])
    .join("")
  const initialsB = fighterB.name
    .split(" ")
    .map((n) => n[0])
    .join("")

  return (
    <div className="px-4 py-3">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Score This Round
        </h2>
        {currentScore?.fighter && (
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30">
            <Check className="w-3 h-3 text-emerald-400" />
            <span className="text-[10px] font-bold text-emerald-400">Scored</span>
          </div>
        )}
      </div>

      <div className="flex gap-3">
        {/* Fighter A card -- using div to avoid nested buttons */}
        <div
          className={cn(
            "flex-1 relative rounded-2xl border-2 p-4 transition-all duration-200 overflow-hidden",
            currentScore?.fighter === "A"
              ? "border-primary bg-primary/10"
              : "border-border/60 bg-card"
          )}
          style={{
            boxShadow:
              currentScore?.fighter === "A"
                ? "0 0 30px var(--neon-red-glow), inset 0 0 30px rgba(200,16,46,0.08)"
                : "none",
          }}
        >
          {/* Glow effect behind */}
          {currentScore?.fighter === "A" && (
            <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
          )}
          <div className="relative flex flex-col items-center gap-2">
            <div
              className={cn(
                "w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold border-2 transition-all",
                currentScore?.fighter === "A"
                  ? "border-primary text-primary bg-primary/15"
                  : "border-border text-foreground bg-secondary"
              )}
            >
              {initialsA}
            </div>
            <span className="text-sm font-bold text-foreground truncate max-w-full">
              {fighterA.name}
            </span>
            <span className="text-[10px] text-muted-foreground">{fighterA.country}</span>

            {/* Score options */}
            <div className="flex gap-2 mt-1 w-full">
              <button
                type="button"
                onClick={() => onScore("A", "10-9")}
                className={cn(
                  "flex-1 py-1.5 rounded-lg text-xs font-bold transition-all border active:scale-95",
                  currentScore?.fighter === "A" && currentScore.score === "10-9"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-secondary text-foreground border-border/60 hover:border-primary/40"
                )}
              >
                10-9
              </button>
              <button
                type="button"
                onClick={() => onScore("A", "10-8")}
                className={cn(
                  "flex-1 py-1.5 rounded-lg text-xs font-bold transition-all border active:scale-95",
                  currentScore?.fighter === "A" && currentScore.score === "10-8"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-secondary text-foreground border-border/60 hover:border-primary/40"
                )}
              >
                10-8
              </button>
            </div>
          </div>
        </div>

        {/* VS divider */}
        <div className="flex items-center">
          <span className="text-xs font-bold text-muted-foreground bg-secondary px-2 py-1 rounded-md">
            VS
          </span>
        </div>

        {/* Fighter B card -- using div to avoid nested buttons */}
        <div
          className={cn(
            "flex-1 relative rounded-2xl border-2 p-4 transition-all duration-200 overflow-hidden",
            currentScore?.fighter === "B"
              ? "border-[#00B4D8] bg-[#00B4D8]/10"
              : "border-border/60 bg-card"
          )}
          style={{
            boxShadow:
              currentScore?.fighter === "B"
                ? "0 0 30px rgba(0,180,216,0.3), inset 0 0 30px rgba(0,180,216,0.06)"
                : "none",
          }}
        >
          {currentScore?.fighter === "B" && (
            <div className="absolute inset-0 bg-gradient-to-b from-[#00B4D8]/10 to-transparent pointer-events-none" />
          )}
          <div className="relative flex flex-col items-center gap-2">
            <div
              className={cn(
                "w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold border-2 transition-all",
                currentScore?.fighter === "B"
                  ? "border-[#00B4D8] text-[#00B4D8] bg-[#00B4D8]/15"
                  : "border-border text-foreground bg-secondary"
              )}
            >
              {initialsB}
            </div>
            <span className="text-sm font-bold text-foreground truncate max-w-full">
              {fighterB.name}
            </span>
            <span className="text-[10px] text-muted-foreground">{fighterB.country}</span>

            <div className="flex gap-2 mt-1 w-full">
              <button
                type="button"
                onClick={() => onScore("B", "10-9")}
                className={cn(
                  "flex-1 py-1.5 rounded-lg text-xs font-bold transition-all border active:scale-95",
                  currentScore?.fighter === "B" && currentScore.score === "10-9"
                    ? "bg-[#00B4D8] text-foreground border-[#00B4D8]"
                    : "bg-secondary text-foreground border-border/60 hover:border-[#00B4D8]/40"
                )}
              >
                10-9
              </button>
              <button
                type="button"
                onClick={() => onScore("B", "10-8")}
                className={cn(
                  "flex-1 py-1.5 rounded-lg text-xs font-bold transition-all border active:scale-95",
                  currentScore?.fighter === "B" && currentScore.score === "10-8"
                    ? "bg-[#00B4D8] text-foreground border-[#00B4D8]"
                    : "bg-secondary text-foreground border-border/60 hover:border-[#00B4D8]/40"
                )}
              >
                10-8
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}