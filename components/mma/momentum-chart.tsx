"use client"

import { useMemo } from "react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  ReferenceLine,
} from "recharts"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import type { FighterProfile, FightHistoryEntry } from "@/lib/fighter-profiles"

interface MomentumChartProps {
  fighter: FighterProfile
}

interface MomentumPoint {
  fight: number
  label: string
  momentum: number
  result: "W" | "L" | "D"
  opponent: string
}

/**
 * Momentum algorithm:
 * Start at 0. Win = +2, Loss = -3, Draw = 0.
 * Finish bonus: KO/Sub win = +1 extra.
 * This produces a line that trends upward for dominant fighters
 * and dips sharply for losses.
 */
function buildMomentumData(history: FightHistoryEntry[]): MomentumPoint[] {
  // Reverse to show chronological order (oldest first)
  const chronological = [...history].reverse()
  let momentum = 0
  return chronological.map((fight, i) => {
    if (fight.result === "W") {
      momentum += 2
      const m = fight.method.toLowerCase()
      if (
        m.includes("ko") ||
        m.includes("tko") ||
        m.includes("sub") ||
        m.includes("choke") ||
        m.includes("kimura") ||
        m.includes("armbar") ||
        m.includes("guillotine")
      ) {
        momentum += 1
      }
    } else if (fight.result === "L") {
      momentum -= 3
    }
    return {
      fight: i + 1,
      label: fight.date,
      momentum,
      result: fight.result,
      opponent: fight.opponent,
    }
  })
}

function getTrend(data: MomentumPoint[]): "up" | "down" | "flat" {
  if (data.length < 2) return "flat"
  const last3 = data.slice(-3)
  const delta = last3[last3.length - 1].momentum - last3[0].momentum
  if (delta > 2) return "up"
  if (delta < -2) return "down"
  return "flat"
}

export function MomentumChart({ fighter }: MomentumChartProps) {
  const data = useMemo(() => buildMomentumData(fighter.fightHistory), [fighter.fightHistory])
  const trend = useMemo(() => getTrend(data), [data])

  const minVal = Math.min(0, ...data.map((d) => d.momentum))
  const maxVal = Math.max(5, ...data.map((d) => d.momentum))

  const trendConfig = {
    up: { icon: TrendingUp, label: "Rising", color: "#10B981" },
    down: { icon: TrendingDown, label: "Declining", color: "#EF4444" },
    flat: { icon: Minus, label: "Steady", color: "#F59E0B" },
  }
  const { icon: TrendIcon, label: trendLabel, color: trendColor } = trendConfig[trend]

  return (
    <section className="px-4" aria-label="Fighter momentum chart">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Momentum
        </h2>
        <div
          className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold"
          style={{ backgroundColor: `${trendColor}15`, color: trendColor }}
        >
          <TrendIcon className="w-3 h-3" />
          {trendLabel}
        </div>
      </div>
      <div className="rounded-xl border border-border/50 bg-card p-4">
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="momentumGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="label"
              tick={{ fill: "var(--muted-foreground)", fontSize: 9 }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              domain={[minVal - 1, maxVal + 1]}
              tick={{ fill: "var(--muted-foreground)", fontSize: 9 }}
              axisLine={false}
              tickLine={false}
            />
            <ReferenceLine y={0} stroke="var(--border)" strokeDasharray="3 3" />
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null
                const d = payload[0].payload as MomentumPoint
                const resultColors = { W: "#10B981", L: "#EF4444", D: "#F59E0B" }
                return (
                  <div className="bg-card border border-border/60 rounded-lg px-3 py-2 shadow-xl text-xs">
                    <p className="font-bold text-foreground">vs. {d.opponent}</p>
                    <p className="text-muted-foreground">{d.label}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded"
                        style={{
                          color: resultColors[d.result],
                          backgroundColor: `${resultColors[d.result]}15`,
                        }}
                      >
                        {d.result === "W" ? "WIN" : d.result === "L" ? "LOSS" : "DRAW"}
                      </span>
                      <span className="font-bold text-foreground">
                        {d.momentum > 0 ? "+" : ""}
                        {d.momentum}
                      </span>
                    </div>
                  </div>
                )
              }}
            />
            <Area
              type="monotone"
              dataKey="momentum"
              stroke="var(--primary)"
              strokeWidth={2}
              fill="url(#momentumGrad)"
              dot={(props: { cx: number; cy: number; payload: MomentumPoint; index: number }) => {
                const { cx, cy, payload, index } = props
                const colors = { W: "#10B981", L: "#EF4444", D: "#F59E0B" }
                return (
                  <circle
                    key={index}
                    cx={cx}
                    cy={cy}
                    r={3.5}
                    fill={colors[payload.result]}
                    stroke="var(--card)"
                    strokeWidth={2}
                  />
                )
              }}
            />
          </AreaChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="flex items-center justify-center gap-5 mt-3 pt-3 border-t border-border/30">
          {[
            { label: "Win", color: "#10B981" },
            { label: "Loss", color: "#EF4444" },
            { label: "Draw", color: "#F59E0B" },
          ].map(({ label, color }) => (
            <div key={label} className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: color }}
                aria-hidden="true"
              />
              <span className="text-[10px] text-muted-foreground font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
