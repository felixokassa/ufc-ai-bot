"use client"

import { cn } from "@/lib/utils"
import type { FightHistoryEntry } from "@/lib/fighter-profiles"

interface FightHistoryTimelineProps {
  history: FightHistoryEntry[]
}

function ResultBadge({ result }: { result: "W" | "L" | "D" }) {
  const config = {
    W: { label: "WIN", bg: "bg-emerald-500/15", text: "text-emerald-400", border: "border-emerald-500/30" },
    L: { label: "LOSS", bg: "bg-red-500/15", text: "text-red-400", border: "border-red-500/30" },
    D: { label: "DRAW", bg: "bg-amber-400/15", text: "text-amber-400", border: "border-amber-400/30" },
  }
  const c = config[result]

  return (
    <span
      className={cn("text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border", c.bg, c.text, c.border)}
    >
      {c.label}
    </span>
  )
}

export function FightHistoryTimeline({ history }: FightHistoryTimelineProps) {
  return (
    <section className="px-4" aria-label="Fight history">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Fight History
        </h2>
        <span className="text-[10px] text-muted-foreground font-medium">
          Last {history.length} {history.length === 1 ? "fight" : "fights"}
        </span>
      </div>
      <div className="relative">
        {/* Timeline connector line */}
        <div className="absolute left-5 top-6 bottom-6 w-px bg-border/60" aria-hidden="true" />

        <div className="space-y-0">
          {history.map((fight, index) => (
            <div key={index} className="relative flex gap-4 py-3">
              {/* Timeline node */}
              <div className="relative z-10 flex-shrink-0 w-10 flex items-start justify-center pt-1">
                <div
                  className={cn(
                    "w-3 h-3 rounded-full border-2",
                    fight.result === "W"
                      ? "bg-emerald-500/30 border-emerald-500"
                      : fight.result === "L"
                        ? "bg-red-500/30 border-red-500"
                        : "bg-amber-400/30 border-amber-400"
                  )}
                />
              </div>

              {/* Fight card */}
              <div
                className="flex-1 rounded-xl border border-border/50 bg-card p-3 relative overflow-hidden"
              >
                {/* League color accent stripe */}
                <div
                  className="absolute top-0 left-0 w-1 h-full rounded-l-xl"
                  style={{ backgroundColor: fight.leagueColor }}
                />

                <div className="pl-2">
                  {/* Top row: opponent + result */}
                  <div className="flex items-start justify-between mb-1.5">
                    <div>
                      <p className="text-sm font-bold text-foreground leading-tight">
                        vs. {fight.opponent}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span
                          className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded"
                          style={{
                            color: fight.leagueColor,
                            backgroundColor: `${fight.leagueColor}12`,
                          }}
                        >
                          {fight.league}
                        </span>
                        <span className="text-[10px] text-muted-foreground">{fight.event}</span>
                      </div>
                    </div>
                    <ResultBadge result={fight.result} />
                  </div>

                  {/* Method */}
                  <p className="text-xs text-foreground font-medium">{fight.method}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[10px] text-muted-foreground">
                      Round {fight.round}
                    </span>
                    <span className="w-0.5 h-0.5 rounded-full bg-muted-foreground" />
                    <span className="text-[10px] text-muted-foreground">{fight.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
