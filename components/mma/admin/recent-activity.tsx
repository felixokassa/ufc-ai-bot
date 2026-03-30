"use client"

import { CheckCircle2, Zap, Target, Gavel, TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

type Fighter = {
  id: number
  name: string
  league: string
  league_color: string
  elo_rating: number
}

type Fight = {
  id: number
  event_name: string
  fighter_a_id: number
  fighter_b_id: number
  winner_id: number | null
  method: string | null
  round_ended: number | null
  elo_change: number | null
  status: string
}

const methodIcons: Record<string, typeof Zap> = {
  "KO/TKO": Zap,
  Submission: Target,
  Decision: Gavel,
}

export function RecentActivity({
  fights,
  fighters,
}: {
  fights: Fight[]
  fighters: Fighter[]
}) {
  const completedFights = fights.filter((f) => f.status === "completed")

  if (completedFights.length === 0) return null

  return (
    <section className="px-4 pb-4">
      <div className="flex items-center gap-2 mb-3">
        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
        <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
          Recent Results
        </h2>
        <span className="ml-auto text-[10px] font-bold text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
          {completedFights.length}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {completedFights.map((fight) => {
          const winner = fighters.find((f) => f.id === fight.winner_id)
          const loserId =
            fight.winner_id === fight.fighter_a_id
              ? fight.fighter_b_id
              : fight.fighter_a_id
          const loser = fighters.find((f) => f.id === loserId)
          const MethodIcon = fight.method
            ? methodIcons[fight.method] ?? Gavel
            : Gavel

          return (
            <div
              key={fight.id}
              className="flex items-center gap-3 p-3 rounded-xl bg-secondary/40 border border-border/30"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                <MethodIcon className="w-4 h-4 text-emerald-400" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-foreground truncate">
                    {winner?.name}
                  </span>
                  <span className="text-[9px] font-medium text-muted-foreground">
                    def.
                  </span>
                  <span className="text-xs font-medium text-muted-foreground truncate">
                    {loser?.name}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[9px] font-semibold text-muted-foreground/70 uppercase">
                    {fight.method}
                  </span>
                  <span className="text-muted-foreground/30">{"/"}</span>
                  <span className="text-[9px] font-semibold text-muted-foreground/70">
                    R{fight.round_ended}
                  </span>
                </div>
              </div>

              {fight.elo_change && (
                <div className="flex flex-col items-end gap-0.5 shrink-0">
                  <div className="flex items-center gap-0.5 text-[10px] font-bold text-emerald-400">
                    <TrendingUp className="w-3 h-3" />
                    +{fight.elo_change}
                  </div>
                  <div className="flex items-center gap-0.5 text-[10px] font-bold text-red-400">
                    <TrendingDown className="w-3 h-3" />
                    -{fight.elo_change}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
