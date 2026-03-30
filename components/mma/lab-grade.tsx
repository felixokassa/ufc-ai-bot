"use client"

import { useMemo } from "react"
import { cn } from "@/lib/utils"
import type { FighterProfile } from "@/lib/fighter-profiles"
import { calcGlobalPoints, fighters } from "@/lib/rankings-data"

interface LabGradeProps {
  fighter: FighterProfile
}

/**
 * Lab Grade Algorithm:
 * Composite score from win rate, finish rate, stat average, streak, and relative ranking.
 * Returns a letter grade from A+ down to F.
 */
function computeLabGrade(fighter: FighterProfile): {
  grade: string
  score: number
  breakdown: { label: string; value: number; max: number }[]
} {
  const totalFights = fighter.record.wins + fighter.record.losses + fighter.record.draws
  const winRate = totalFights > 0 ? fighter.record.wins / totalFights : 0
  const finishes = fighter.winMethod.ko + fighter.winMethod.sub
  const finishRate = fighter.record.wins > 0 ? finishes / fighter.record.wins : 0

  const statAvg =
    (fighter.stats.striking +
      fighter.stats.grappling +
      fighter.stats.defense +
      fighter.stats.cardio +
      fighter.stats.power +
      fighter.stats.speed) /
    6

  // Win streak bonus
  let streak = 0
  for (const r of fighter.form) {
    if (r === "W") streak++
    else break
  }

  // Relative ranking (percentile among all fighters)
  const allPts = fighters.map((f) => calcGlobalPoints(f)).sort((a, b) => b - a)
  const myPts = calcGlobalPoints(fighter)
  const rank = allPts.indexOf(myPts)
  const percentile = 1 - rank / Math.max(allPts.length - 1, 1)

  // Components (0-100 scale)
  const winRateScore = winRate * 100
  const finishRateScore = finishRate * 100
  const statScore = statAvg
  const streakScore = Math.min(streak * 20, 100)
  const rankScore = percentile * 100

  // Weighted composite
  const composite =
    winRateScore * 0.25 +
    finishRateScore * 0.15 +
    statScore * 0.3 +
    streakScore * 0.15 +
    rankScore * 0.15

  const breakdown = [
    { label: "Win Rate", value: Math.round(winRateScore), max: 100 },
    { label: "Finish Rate", value: Math.round(finishRateScore), max: 100 },
    { label: "Skill Avg", value: Math.round(statScore), max: 100 },
    { label: "Streak", value: Math.round(streakScore), max: 100 },
    { label: "Ranking", value: Math.round(rankScore), max: 100 },
  ]

  let grade: string
  if (composite >= 92) grade = "A+"
  else if (composite >= 86) grade = "A"
  else if (composite >= 80) grade = "A-"
  else if (composite >= 75) grade = "B+"
  else if (composite >= 70) grade = "B"
  else if (composite >= 65) grade = "B-"
  else if (composite >= 60) grade = "C+"
  else if (composite >= 55) grade = "C"
  else if (composite >= 50) grade = "C-"
  else if (composite >= 45) grade = "D+"
  else if (composite >= 40) grade = "D"
  else grade = "F"

  return { grade, score: Math.round(composite), breakdown }
}

const gradeColors: Record<string, string> = {
  "A+": "#10B981",
  A: "#10B981",
  "A-": "#34D399",
  "B+": "#3B82F6",
  B: "#3B82F6",
  "B-": "#60A5FA",
  "C+": "#F59E0B",
  C: "#F59E0B",
  "C-": "#FBBF24",
  "D+": "#EF4444",
  D: "#EF4444",
  F: "#7F1D1D",
}

export function LabGrade({ fighter }: LabGradeProps) {
  const { grade, score, breakdown } = useMemo(() => computeLabGrade(fighter), [fighter])
  const color = gradeColors[grade] || "#6B7280"

  return (
    <section className="px-4" aria-label="Lab Grade assessment">
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
        Lab Grade
      </h2>
      <div className="rounded-xl border border-border/50 bg-card p-4">
        <div className="flex items-center gap-5">
          {/* Grade circle */}
          <div
            className="relative w-20 h-20 rounded-full flex items-center justify-center shrink-0"
            style={{
              background: `conic-gradient(${color} ${score * 3.6}deg, var(--secondary) 0deg)`,
            }}
            role="img"
            aria-label={`Lab Grade: ${grade}, score ${score} out of 100`}
          >
            <div className="w-16 h-16 rounded-full bg-card flex flex-col items-center justify-center">
              <span className="text-2xl font-black leading-none" style={{ color }}>
                {grade}
              </span>
              <span className="text-[9px] text-muted-foreground font-semibold uppercase tracking-wider">
                {score}/100
              </span>
            </div>
          </div>

          {/* Breakdown bars */}
          <div className="flex-1 space-y-2">
            {breakdown.map(({ label, value, max }) => (
              <div key={label}>
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                    {label}
                  </span>
                  <span className="text-[10px] font-bold text-foreground tabular-nums">
                    {value}
                  </span>
                </div>
                <div
                  className="h-1.5 rounded-full bg-secondary overflow-hidden"
                  role="progressbar"
                  aria-valuenow={value}
                  aria-valuemin={0}
                  aria-valuemax={max}
                  aria-label={`${label}: ${value} out of ${max}`}
                >
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${(value / max) * 100}%`,
                      backgroundColor: color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
