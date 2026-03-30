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
import { TrendingUp, TrendingDown, ArrowRight, CircleDot } from "lucide-react"

interface OddsRow {
  site: string
  siteColor: string
  fighterAOdds: string
  fighterBOdds: string
  fighterADecimal: number
  fighterBDecimal: number
  movement: "up" | "down" | "stable"
}

interface OddsMatchup {
  label: string
  fighterA: string
  fighterB: string
  odds: OddsRow[]
}

const oddsData: OddsMatchup[] = [
  {
    label: "Topuria vs Holloway",
    fighterA: "Topuria",
    fighterB: "Holloway",
    odds: [
      { site: "DraftKings", siteColor: "#56BC40", fighterAOdds: "-170", fighterBOdds: "+145", fighterADecimal: 1.59, fighterBDecimal: 2.45, movement: "down" },
      { site: "FanDuel", siteColor: "#1493FF", fighterAOdds: "-165", fighterBOdds: "+140", fighterADecimal: 1.61, fighterBDecimal: 2.40, movement: "stable" },
      { site: "BetMGM", siteColor: "#C4A342", fighterAOdds: "-175", fighterBOdds: "+150", fighterADecimal: 1.57, fighterBDecimal: 2.50, movement: "up" },
      { site: "Caesars", siteColor: "#003D29", fighterAOdds: "-160", fighterBOdds: "+135", fighterADecimal: 1.63, fighterBDecimal: 2.35, movement: "down" },
      { site: "bet365", siteColor: "#006C37", fighterAOdds: "-168", fighterBOdds: "+142", fighterADecimal: 1.60, fighterBDecimal: 2.42, movement: "stable" },
    ],
  },
  {
    label: "Jones vs Aspinall",
    fighterA: "Jones",
    fighterB: "Aspinall",
    odds: [
      { site: "DraftKings", siteColor: "#56BC40", fighterAOdds: "-130", fighterBOdds: "+110", fighterADecimal: 1.77, fighterBDecimal: 2.10, movement: "up" },
      { site: "FanDuel", siteColor: "#1493FF", fighterAOdds: "-125", fighterBOdds: "+105", fighterADecimal: 1.80, fighterBDecimal: 2.05, movement: "down" },
      { site: "BetMGM", siteColor: "#C4A342", fighterAOdds: "-135", fighterBOdds: "+115", fighterADecimal: 1.74, fighterBDecimal: 2.15, movement: "stable" },
      { site: "Caesars", siteColor: "#003D29", fighterAOdds: "-120", fighterBOdds: "+100", fighterADecimal: 1.83, fighterBDecimal: 2.00, movement: "up" },
      { site: "bet365", siteColor: "#006C37", fighterAOdds: "-128", fighterBOdds: "+108", fighterADecimal: 1.78, fighterBDecimal: 2.08, movement: "down" },
    ],
  },
]

function MovementIcon({ movement }: { movement: "up" | "down" | "stable" }) {
  if (movement === "up") return <TrendingUp className="w-3 h-3 text-[#22c55e]" />
  if (movement === "down") return <TrendingDown className="w-3 h-3 text-primary" />
  return <CircleDot className="w-3 h-3 text-muted-foreground" />
}

export function OddsComparison() {
  const [selected, setSelected] = useState(0)
  const data = oddsData[selected]

  // Find best odds for highlighting
  const bestADecimal = Math.max(...data.odds.map((o) => o.fighterADecimal))
  const bestBDecimal = Math.max(...data.odds.map((o) => o.fighterBDecimal))

  return (
    <section className="px-4" aria-label="Odds Comparison">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Odds Comparison
        </h2>
        <span className="text-[9px] text-muted-foreground italic">Updated 2m ago</span>
      </div>

      <div
        className="rounded-xl border bg-card overflow-hidden"
        style={{
          borderColor: "rgba(212,175,55,0.15)",
          boxShadow: "0 0 20px rgba(212,175,55,0.03)",
        }}
      >
        {/* Matchup tabs */}
        <div className="flex border-b border-border/40">
          {oddsData.map((m, i) => (
            <button
              key={m.label}
              onClick={() => setSelected(i)}
              className={`flex-1 py-2.5 text-[10px] font-bold uppercase tracking-wider transition-all ${
                i === selected
                  ? "text-gold border-b-2"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={i === selected ? { borderColor: "var(--gold)" } : undefined}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Column headers with fighter names */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-secondary/30 border-b border-border/30">
          <span className="text-[10px] font-bold text-muted-foreground w-20">Sportsbook</span>
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-bold text-primary w-16 text-center">{data.fighterA}</span>
            <ArrowRight className="w-3 h-3 text-border" />
            <span className="text-[10px] font-bold text-foreground w-16 text-center">{data.fighterB}</span>
          </div>
          <span className="text-[10px] font-bold text-muted-foreground w-8 text-center">Mvt</span>
        </div>

        <Table>
          <TableHeader className="sr-only">
            <TableRow>
              <TableHead>Sportsbook</TableHead>
              <TableHead>{data.fighterA} Odds</TableHead>
              <TableHead>{data.fighterB} Odds</TableHead>
              <TableHead>Movement</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.odds.map((row) => {
              const isBestA = row.fighterADecimal === bestADecimal
              const isBestB = row.fighterBDecimal === bestBDecimal
              return (
                <TableRow key={row.site} className="border-border/30 hover:bg-secondary/20">
                  <TableCell className="py-2.5">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: row.siteColor }}
                      />
                      <span className="text-xs font-medium text-foreground">{row.site}</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-2.5 text-center">
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded ${
                        isBestA ? "text-[#22c55e] bg-[rgba(34,197,94,0.1)]" : "text-foreground"
                      }`}
                    >
                      {row.fighterAOdds}
                    </span>
                    <span className="text-[9px] text-muted-foreground ml-1">({row.fighterADecimal})</span>
                  </TableCell>
                  <TableCell className="py-2.5 text-center">
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded ${
                        isBestB ? "text-[#22c55e] bg-[rgba(34,197,94,0.1)]" : "text-foreground"
                      }`}
                    >
                      {row.fighterBOdds}
                    </span>
                    <span className="text-[9px] text-muted-foreground ml-1">({row.fighterBDecimal})</span>
                  </TableCell>
                  <TableCell className="py-2.5 text-center">
                    <MovementIcon movement={row.movement} />
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>

        {/* Best value footer */}
        <div className="px-4 py-2.5 border-t border-border/30 bg-secondary/20">
          <p className="text-[10px] text-muted-foreground">
            <span className="text-[#22c55e] font-semibold">Best value</span> highlighted in green. Odds are for informational purposes only.
          </p>
        </div>
      </div>
    </section>
  )
}
