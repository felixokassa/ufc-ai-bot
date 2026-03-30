"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { TrendingUp, TrendingDown, CircleDot, ExternalLink } from "lucide-react"
import type { Fighter } from "@/lib/rankings-data"

interface Props {
  fighterA: Fighter
  fighterB: Fighter
}

interface OddsRow {
  source: string
  sourceColor: string
  oddsA: string
  oddsB: string
  decA: number
  decB: number
  movement: "up" | "down" | "stable"
}

/**
 * Mock odds data — in production, replace with BALLDONTLIE API call:
 * const { data } = await fetch(`https://api.balldontlie.io/mma/v1/odds?fighter_a=${fighterA.id}&fighter_b=${fighterB.id}`)
 */
function generateMockOdds(fighterA: Fighter, fighterB: Fighter): OddsRow[] {
  const diff = (fighterA.stats.striking + fighterA.stats.grappling) - (fighterB.stats.striking + fighterB.stats.grappling)
  const favored = diff >= 0
  const spread = Math.abs(diff) + 40

  const sources = [
    { source: "BALLDONTLIE", sourceColor: "#22c55e" },
    { source: "DraftKings", sourceColor: "#56BC40" },
    { source: "FanDuel", sourceColor: "#1493FF" },
    { source: "BetMGM", sourceColor: "#C4A342" },
    { source: "bet365", sourceColor: "#006C37" },
  ]

  return sources.map((s, i) => {
    const variance = (i - 2) * 5
    const moneyline = spread + variance
    const fav = favored
    return {
      ...s,
      oddsA: fav ? `-${moneyline + 100}` : `+${moneyline + 80}`,
      oddsB: fav ? `+${moneyline + 80}` : `-${moneyline + 100}`,
      decA: fav ? +(1 + 100 / (moneyline + 100)).toFixed(2) : +(1 + (moneyline + 80) / 100).toFixed(2),
      decB: fav ? +(1 + (moneyline + 80) / 100).toFixed(2) : +(1 + 100 / (moneyline + 100)).toFixed(2),
      movement: (["up", "down", "stable"] as const)[i % 3],
    }
  })
}

function MovementIcon({ movement }: { movement: "up" | "down" | "stable" }) {
  if (movement === "up") return <TrendingUp className="w-3 h-3 text-[#22c55e]" />
  if (movement === "down") return <TrendingDown className="w-3 h-3 text-primary" />
  return <CircleDot className="w-3 h-3 text-muted-foreground" />
}

export function BettingOddsPanel({ fighterA, fighterB }: Props) {
  const [odds] = useState(() => generateMockOdds(fighterA, fighterB))

  const bestADec = Math.max(...odds.map((o) => o.decA))
  const bestBDec = Math.max(...odds.map((o) => o.decB))

  return (
    <div className="flex flex-col gap-3">
      {/* Odds table */}
      <div
        className="rounded-xl bg-card border border-border/50 overflow-hidden"
        style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)" }}
      >
        {/* Column header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-secondary/30 border-b border-border/30">
          <span className="text-[10px] font-bold text-muted-foreground w-24">Source</span>
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-bold text-[#C8102E] w-14 text-center truncate">
              {fighterA.name.split(" ").pop()}
            </span>
            <span className="text-[10px] font-bold text-[#00B4D8] w-14 text-center truncate">
              {fighterB.name.split(" ").pop()}
            </span>
          </div>
          <span className="text-[10px] font-bold text-muted-foreground w-6 text-center">Mvt</span>
        </div>

        <Table>
          <TableHeader className="sr-only">
            <TableRow>
              <TableHead>Source</TableHead>
              <TableHead>{fighterA.name} Odds</TableHead>
              <TableHead>{fighterB.name} Odds</TableHead>
              <TableHead>Movement</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {odds.map((row) => {
              const isBestA = row.decA === bestADec
              const isBestB = row.decB === bestBDec
              return (
                <TableRow key={row.source} className="border-border/30 hover:bg-secondary/20">
                  <TableCell className="py-2.5">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: row.sourceColor }}
                      />
                      <span className="text-xs font-medium text-foreground">{row.source}</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-2.5 text-center">
                    <span
                      className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                        isBestA ? "text-[#22c55e] bg-[rgba(34,197,94,0.1)]" : "text-foreground"
                      }`}
                    >
                      {row.oddsA}
                    </span>
                    <span className="text-[9px] text-muted-foreground ml-1">({row.decA})</span>
                  </TableCell>
                  <TableCell className="py-2.5 text-center">
                    <span
                      className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                        isBestB ? "text-[#22c55e] bg-[rgba(34,197,94,0.1)]" : "text-foreground"
                      }`}
                    >
                      {row.oddsB}
                    </span>
                    <span className="text-[9px] text-muted-foreground ml-1">({row.decB})</span>
                  </TableCell>
                  <TableCell className="py-2.5 text-center">
                    <MovementIcon movement={row.movement} />
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>

        <div className="px-4 py-2.5 border-t border-border/30 bg-secondary/20">
          <p className="text-[10px] text-muted-foreground">
            <span className="text-[#22c55e] font-semibold">Best value</span> highlighted. Odds from BALLDONTLIE API placeholder.
          </p>
        </div>
      </div>

      {/* API attribution */}
      <div className="rounded-xl bg-card border border-border/50 p-3 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#22c55e]/10 border border-[#22c55e]/20 flex items-center justify-center shrink-0">
          <ExternalLink className="w-4 h-4 text-[#22c55e]" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-foreground">BALLDONTLIE API</p>
          <p className="text-[10px] text-muted-foreground">
            Odds data placeholder. Replace with real API integration.
          </p>
        </div>
      </div>
    </div>
  )
}
