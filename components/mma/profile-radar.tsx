"use client"

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts"
import type { FighterProfile } from "@/lib/fighter-profiles"

interface ProfileRadarProps {
  fighter: FighterProfile
}

export function ProfileRadar({ fighter }: ProfileRadarProps) {
  const radarData = [
    { stat: "Striking", value: fighter.stats.striking },
    { stat: "Speed", value: fighter.stats.speed },
    { stat: "Power", value: fighter.stats.power },
    { stat: "Grappling", value: fighter.stats.grappling },
    { stat: "Defense", value: fighter.stats.defense },
    { stat: "Cardio", value: fighter.stats.cardio },
  ]

  const avgStat = Math.round(
    radarData.reduce((sum, d) => sum + d.value, 0) / radarData.length
  )

  return (
    <section className="px-4" aria-label="Fighter skill profile">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Skill Profile
        </h2>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-muted-foreground">Overall:</span>
          <span className="text-sm font-bold text-primary">{avgStat}</span>
        </div>
      </div>
      <div className="rounded-xl border border-border/50 bg-card p-3">
        <ResponsiveContainer width="100%" height={260}>
          <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="72%">
            <PolarGrid stroke="var(--border)" strokeOpacity={0.5} />
            <PolarAngleAxis
              dataKey="stat"
              tick={{
                fill: "var(--muted-foreground)",
                fontSize: 11,
                fontWeight: 600,
              }}
            />
            <PolarRadiusAxis
              angle={30}
              domain={[0, 100]}
              tick={false}
              axisLine={false}
            />
            <Radar
              name="Stats"
              dataKey="value"
              stroke="var(--primary)"
              fill="var(--primary)"
              fillOpacity={0.2}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>

        {/* Stat pills row */}
        <div className="flex flex-wrap justify-center gap-2 mt-2">
          {radarData.map(({ stat, value }) => (
            <div
              key={stat}
              className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-secondary"
            >
              <span className="text-[10px] text-muted-foreground font-medium">{stat}</span>
              <span className="text-[10px] font-bold text-primary">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
