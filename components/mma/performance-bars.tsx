"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts"
import type { FighterProfile } from "@/lib/fighter-profiles"

interface PerformanceBarsProps {
  fighter: FighterProfile
}

export function PerformanceBars({ fighter }: PerformanceBarsProps) {
  const { performance: p } = fighter

  const data = [
    {
      label: "Str. Landed/m",
      value: p.strikesLandedPerMin,
      max: 8,
      color: "#C8102E",
    },
    {
      label: "Str. Absorbed/m",
      value: p.strikesAbsorbedPerMin,
      max: 8,
      color: "#6B7280",
    },
    {
      label: "TD Avg/Fight",
      value: p.takedownAvgPerFight,
      max: 6,
      color: "#00B4D8",
    },
    {
      label: "Sig. Str. Acc %",
      value: p.significantStrikeAcc,
      max: 100,
      color: "#C8102E",
    },
    {
      label: "TD Defense %",
      value: p.takedownDefense,
      max: 100,
      color: "#00B4D8",
    },
    {
      label: "Avg Fight (min)",
      value: p.avgFightTimeMin,
      max: 25,
      color: "#6B7280",
    },
  ]

  return (
    <section className="px-4" aria-label="Performance statistics">
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
        Performance Metrics
      </h2>
      <div className="rounded-xl border border-border/50 bg-card p-4">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 0, right: 40, left: 0, bottom: 0 }}
            barCategoryGap="20%"
          >
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="label"
              width={105}
              tick={{
                fill: "var(--muted-foreground)",
                fontSize: 10,
                fontWeight: 600,
              }}
              axisLine={false}
              tickLine={false}
            />
            <Bar
              dataKey="value"
              radius={[0, 4, 4, 0]}
              barSize={14}
              background={{ fill: "var(--secondary)", radius: 4 }}
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
              <LabelList
                dataKey="value"
                position="right"
                style={{
                  fill: "var(--foreground)",
                  fontSize: 11,
                  fontWeight: 700,
                }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
