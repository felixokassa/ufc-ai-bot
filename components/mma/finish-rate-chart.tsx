"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import type { FighterProfile } from "@/lib/fighter-profiles"

interface FinishRateChartProps {
  fighter: FighterProfile
}

const COLORS = {
  ko: "#C8102E",
  sub: "#00B4D8",
  dec: "#6B7280",
  other: "#FFB800",
}

export function FinishRateChart({ fighter }: FinishRateChartProps) {
  const { ko, sub, dec } = fighter.winMethod
  const totalFights = fighter.record.wins + fighter.record.losses + fighter.record.draws
  const totalWinMethods = ko + sub + dec
  const other = Math.max(0, fighter.record.wins - totalWinMethods)

  const data = [
    { name: "KO/TKO", value: ko, color: COLORS.ko },
    { name: "Submission", value: sub, color: COLORS.sub },
    { name: "Decision", value: dec, color: COLORS.dec },
    ...(other > 0 ? [{ name: "Other", value: other, color: COLORS.other }] : []),
  ]

  const total = data.reduce((s, d) => s + d.value, 0)
  const koPercent = total > 0 ? Math.round((ko / total) * 100) : 0
  const subPercent = total > 0 ? Math.round((sub / total) * 100) : 0
  const decPercent = total > 0 ? Math.round((dec / total) * 100) : 0
  const otherPercent = total > 0 ? Math.round((other / total) * 100) : 0
  const finishRate = total > 0 ? Math.round(((ko + sub + other) / total) * 100) : 0

  const legendItems = [
    { label: "KO / TKO", count: ko, percent: koPercent, color: COLORS.ko },
    { label: "Submission", count: sub, percent: subPercent, color: COLORS.sub },
    { label: "Decision", count: dec, percent: decPercent, color: COLORS.dec },
    ...(other > 0
      ? [{ label: "Other", count: other, percent: otherPercent, color: COLORS.other }]
      : []),
  ]

  return (
    <section className="px-4" aria-label="Finish rate breakdown">
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
        Finish Rate
      </h2>
      <div className="rounded-xl border border-border/50 bg-card p-4">
        <div className="flex items-center gap-6">
          {/* Donut chart */}
          <div className="relative w-32 h-32 flex-shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={36}
                  outerRadius={56}
                  paddingAngle={3}
                  dataKey="value"
                  startAngle={90}
                  endAngle={-270}
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null
                    const d = payload[0]
                    return (
                      <div className="bg-card border border-border/50 rounded-lg px-3 py-1.5 text-[11px] text-foreground shadow-lg">
                        <span className="font-bold">{d.name}</span>: {String(d.value)} wins
                      </div>
                    )
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-bold text-foreground leading-none">{finishRate}%</span>
              <span className="text-[8px] text-muted-foreground uppercase tracking-wider font-medium">
                Finish
              </span>
            </div>
          </div>

          {/* Legend */}
          <div className="flex-1 space-y-3">
            {legendItems.map(({ label, count, percent, color }) => (
              <div key={label}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: color }}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-medium text-foreground">{label}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-foreground">{count}</span>
                    <span className="text-[10px] text-muted-foreground">({percent}%)</span>
                  </div>
                </div>
                <div className="h-1 rounded-full bg-secondary overflow-hidden" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label={`${label}: ${percent}%`}>
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${percent}%`,
                      backgroundColor: color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Total fights summary */}
        <div className="flex items-center justify-center gap-4 mt-4 pt-3 border-t border-border/30">
          <span className="text-[10px] text-muted-foreground">
            {totalFights} total fights
          </span>
          <span className="w-0.5 h-0.5 rounded-full bg-muted-foreground" aria-hidden="true" />
          <span className="text-[10px] text-muted-foreground">
            {ko + sub + other} finishes
          </span>
          <span className="w-0.5 h-0.5 rounded-full bg-muted-foreground" aria-hidden="true" />
          <span className="text-[10px] text-muted-foreground">
            {dec} decisions
          </span>
        </div>
      </div>
    </section>
  )
}
