"use client"

import { useMemo } from "react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { useI18n } from "@/lib/i18n"
import type { Fighter } from "@/lib/rankings-data"

interface Props {
  fighterA: Fighter
  fighterB: Fighter
}

/**
 * Generates a mock cumulative-win timeline for a fighter based on their
 * record. In production this would come from BALLDONTLIE or equivalent API.
 */
function generateTimeline(fighter: Fighter) {
  const totalWins = fighter.record.wins
  const totalFights = totalWins + fighter.record.losses + fighter.record.draws
  const startYear = 2026 - Math.round(totalFights / 3)
  const points: { year: number; wins: number }[] = []
  let cumulative = 0
  const fightYears = Math.max(3, 2026 - startYear)

  for (let i = 0; i <= fightYears; i++) {
    const year = startYear + i
    const frac = i / fightYears
    const added = Math.round(totalWins * frac)
    cumulative = Math.min(added, totalWins)
    points.push({ year, wins: cumulative })
  }
  return points
}

export function WinTrendsChart({ fighterA, fighterB }: Props) {
  const { t } = useI18n()

  const data = useMemo(() => {
    const timelineA = generateTimeline(fighterA)
    const timelineB = generateTimeline(fighterB)
    const allYears = new Set([...timelineA.map((p) => p.year), ...timelineB.map((p) => p.year)])
    const sorted = Array.from(allYears).sort((a, b) => a - b)

    return sorted.map((year) => {
      const a = timelineA.find((p) => p.year === year)
      const b = timelineB.find((p) => p.year === year)
      return {
        year: String(year),
        [fighterA.name]: a?.wins ?? null,
        [fighterB.name]: b?.wins ?? null,
      }
    })
  }, [fighterA, fighterB])

  return (
    <div className="flex flex-col gap-3">
      <div
        className="rounded-xl bg-card border border-border/50 p-4 overflow-hidden"
        style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)" }}
      >
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4">
          {t("analyses.winsOverTime")}
        </h3>

        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis
                dataKey="year"
                tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                axisLine={{ stroke: "var(--border)" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                axisLine={{ stroke: "var(--border)" }}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  fontSize: 11,
                  color: "var(--foreground)",
                }}
                labelStyle={{ color: "var(--muted-foreground)", fontSize: 10 }}
              />
              <Legend
                wrapperStyle={{ fontSize: 10, paddingTop: 8 }}
                iconType="circle"
                iconSize={8}
              />
              <Line
                type="monotone"
                dataKey={fighterA.name}
                stroke="#C8102E"
                strokeWidth={2}
                dot={{ r: 3, fill: "#C8102E" }}
                activeDot={{ r: 5, stroke: "#C8102E", strokeWidth: 2 }}
                connectNulls
              />
              <Line
                type="monotone"
                dataKey={fighterB.name}
                stroke="#00B4D8"
                strokeWidth={2}
                dot={{ r: 3, fill: "#00B4D8" }}
                activeDot={{ r: 5, stroke: "#00B4D8", strokeWidth: 2 }}
                connectNulls
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick stats summary */}
      <div className="grid grid-cols-2 gap-2">
        <QuickStat
          label="Total Wins"
          valueA={fighterA.record.wins}
          valueB={fighterB.record.wins}
        />
        <QuickStat
          label="KO Rate"
          valueA={fighterA.record.wins > 0 ? Math.round((fighterA.winMethod.ko / fighterA.record.wins) * 100) : 0}
          valueB={fighterB.record.wins > 0 ? Math.round((fighterB.winMethod.ko / fighterB.record.wins) * 100) : 0}
          suffix="%"
        />
        <QuickStat
          label="Sub Rate"
          valueA={fighterA.record.wins > 0 ? Math.round((fighterA.winMethod.sub / fighterA.record.wins) * 100) : 0}
          valueB={fighterB.record.wins > 0 ? Math.round((fighterB.winMethod.sub / fighterB.record.wins) * 100) : 0}
          suffix="%"
        />
        <QuickStat
          label="Dec Rate"
          valueA={fighterA.record.wins > 0 ? Math.round((fighterA.winMethod.dec / fighterA.record.wins) * 100) : 0}
          valueB={fighterB.record.wins > 0 ? Math.round((fighterB.winMethod.dec / fighterB.record.wins) * 100) : 0}
          suffix="%"
        />
      </div>
    </div>
  )
}

function QuickStat({
  label,
  valueA,
  valueB,
  suffix = "",
}: {
  label: string
  valueA: number
  valueB: number
  suffix?: string
}) {
  return (
    <div className="rounded-lg bg-card border border-border/50 p-3">
      <p className="text-[9px] uppercase tracking-wider text-muted-foreground font-semibold mb-1.5">
        {label}
      </p>
      <div className="flex items-center justify-between">
        <span className={`text-sm font-bold ${valueA >= valueB ? "text-[#C8102E]" : "text-muted-foreground"}`}>
          {valueA}{suffix}
        </span>
        <span className="text-[9px] text-border">vs</span>
        <span className={`text-sm font-bold ${valueB >= valueA ? "text-[#00B4D8]" : "text-muted-foreground"}`}>
          {valueB}{suffix}
        </span>
      </div>
    </div>
  )
}
