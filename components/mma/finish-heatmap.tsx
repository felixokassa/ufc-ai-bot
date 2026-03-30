"use client"

import { cn } from "@/lib/utils"
import type { FightHistoryEntry } from "@/lib/fighter-profiles"

interface FinishHeatmapProps {
  history: FightHistoryEntry[]
  totalWins: number
}

type MethodBucket = "KO" | "SUB" | "DEC" | "OTHER" | "LOSS"

function bucketMethod(method: string, result: string): MethodBucket {
  if (result !== "W") return "LOSS"
  const m = method.toLowerCase()
  if (m.includes("ko") || m.includes("tko") || m.includes("punch") || m.includes("kick") || m.includes("slam"))
    return "KO"
  if (m.includes("sub") || m.includes("choke") || m.includes("kimura") || m.includes("armbar") || m.includes("triangle") || m.includes("guillotine") || m.includes("d'arce") || m.includes("rnc") || m.includes("arm triangle"))
    return "SUB"
  if (m.includes("dec") || m.includes("unanimous") || m.includes("split") || m.includes("majority"))
    return "DEC"
  return "OTHER"
}

const methodColors: Record<MethodBucket, string> = {
  KO: "#C8102E",
  SUB: "#00B4D8",
  DEC: "#6B7280",
  OTHER: "#FFB800",
  LOSS: "transparent",
}

const methodLabels: Record<MethodBucket, string> = {
  KO: "KO/TKO",
  SUB: "Submission",
  DEC: "Decision",
  OTHER: "Other",
  LOSS: "",
}

const rounds = [1, 2, 3, 4, 5] as const
const methods: MethodBucket[] = ["KO", "SUB", "DEC", "OTHER", "LOSS"]

export function FinishHeatmap({ history }: FinishHeatmapProps) {
  // Build grid: rows = method, cols = round
  const grid: Record<string, number> = {}
  for (const fight of history) {
    const bucket = bucketMethod(fight.method, fight.result)
    if (bucket === "LOSS") continue
    const key = `${bucket}-${fight.round > 5 ? 5 : fight.round}`
    grid[key] = (grid[key] || 0) + 1
  }

  const maxVal = Math.max(1, ...Object.values(grid))

  // Only show win method rows
  const visibleMethods: MethodBucket[] = ["KO", "SUB", "DEC", "OTHER"]

  return (
    <section className="px-4" aria-label="Finish heatmap by round">
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
        Finish Heatmap
      </h2>
      <div className="rounded-xl border border-border/50 bg-card p-4">
        {/* Column headers (rounds) */}
        <div className="grid gap-1.5" style={{ gridTemplateColumns: "80px repeat(5, 1fr)" }}>
          <div />
          {rounds.map((r) => (
            <div
              key={r}
              className="text-center text-[10px] font-bold text-muted-foreground uppercase tracking-wider pb-1.5"
            >
              R{r}
            </div>
          ))}

          {/* Rows */}
          {visibleMethods.map((method) => (
            <div key={method} className="contents" role="row" aria-label={`${methodLabels[method]} by round`}>
              <div className="flex items-center text-[10px] font-bold text-muted-foreground uppercase tracking-wider pr-2">
                <span
                  className="w-2 h-2 rounded-full mr-1.5 flex-shrink-0"
                  style={{ backgroundColor: methodColors[method] }}
                  aria-hidden="true"
                />
                {methodLabels[method]}
              </div>
              {rounds.map((r) => {
                const count = grid[`${method}-${r}`] || 0
                const intensity = count / maxVal
                return (
                  <div
                    key={r}
                    className={cn(
                      "aspect-square rounded-lg flex items-center justify-center border transition-all duration-300",
                      count > 0
                        ? "border-transparent"
                        : "border-border/30 bg-secondary/50"
                    )}
                    style={
                      count > 0
                        ? {
                            backgroundColor: `color-mix(in oklch, ${methodColors[method]} ${Math.round(20 + intensity * 60)}%, transparent)`,
                            boxShadow:
                              intensity > 0.5
                                ? `0 0 8px ${methodColors[method]}40`
                                : undefined,
                          }
                        : undefined
                    }
                    role="gridcell"
                    aria-label={`${methodLabels[method]} round ${r}: ${count} ${count === 1 ? "finish" : "finishes"}`}
                  >
                    <span
                      className={cn(
                        "text-xs font-bold",
                        count > 0 ? "text-foreground" : "text-muted-foreground/40"
                      )}
                    >
                      {count || "-"}
                    </span>
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-4 mt-4 pt-3 border-t border-border/30">
          <div className="flex items-center gap-4">
            <span className="text-[9px] text-muted-foreground uppercase tracking-wider">Intensity:</span>
            <div className="flex items-center gap-1">
              {[0.2, 0.4, 0.6, 0.8, 1.0].map((level) => (
                <div
                  key={level}
                  className="w-4 h-4 rounded"
                  style={{
                    backgroundColor: `color-mix(in oklch, #C8102E ${Math.round(20 + level * 60)}%, transparent)`,
                  }}
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="text-[9px] text-muted-foreground">High</span>
          </div>
        </div>
      </div>
    </section>
  )
}
