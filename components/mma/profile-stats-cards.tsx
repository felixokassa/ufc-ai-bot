"use client"

import { Ruler, Footprints, Swords, Calendar } from "lucide-react"
import type { FighterProfile } from "@/lib/fighter-profiles"

interface ProfileStatsCardsProps {
  fighter: FighterProfile
}

const iconMap = {
  reach: Ruler,
  legReach: Footprints,
  stance: Swords,
  age: Calendar,
}

export function ProfileStatsCards({ fighter }: ProfileStatsCardsProps) {
  const stats = [
    { key: "reach" as const, label: "Reach", value: fighter.reach },
    { key: "legReach" as const, label: "Leg Reach", value: fighter.legReach },
    { key: "stance" as const, label: "Stance", value: fighter.stance },
    { key: "age" as const, label: "Age", value: `${fighter.age} yrs` },
  ]

  return (
    <section className="px-4" aria-label="Key statistics">
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
        Key Stats
      </h2>
      <div className="grid grid-cols-4 gap-2">
        {stats.map(({ key, label, value }) => {
          const Icon = iconMap[key]
          return (
            <div
              key={key}
              className="flex flex-col items-center p-3 rounded-xl border border-border/50 bg-card relative overflow-hidden"
            >
              {/* Subtle top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] bg-primary/40"
              />
              <Icon className="w-4 h-4 text-primary mb-2" />
              <span className="text-sm font-bold text-foreground leading-tight text-center">
                {value}
              </span>
              <span className="text-[9px] text-muted-foreground uppercase tracking-wider font-medium mt-0.5">
                {label}
              </span>
            </div>
          )
        })}
      </div>
      {/* Secondary info row */}
      <div className="flex items-center justify-between mt-3 px-1">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-muted-foreground">Height:</span>
          <span className="text-xs font-bold text-foreground">{fighter.height}</span>
        </div>
        <div className="w-px h-3 bg-border" />
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-muted-foreground">Gym:</span>
          <span className="text-xs font-bold text-foreground truncate max-w-[140px]">{fighter.gym}</span>
        </div>
        <div className="w-px h-3 bg-border" />
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-muted-foreground">From:</span>
          <span className="text-xs font-bold text-foreground truncate max-w-[100px]">{fighter.hometown.split(",")[0]}</span>
        </div>
      </div>
    </section>
  )
}
