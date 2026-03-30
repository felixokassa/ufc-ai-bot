"use client"

import { useState, useMemo } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Swords } from "lucide-react"
import { fighters as allFighters, calcGlobalPoints } from "@/lib/rankings-data"
import type { FighterProfile } from "@/lib/fighter-profiles"
import { cn } from "@/lib/utils"

interface CompareModalProps {
  fighter: FighterProfile
  children: React.ReactNode
}

function StatRow({
  label,
  valueA,
  valueB,
  suffix = "",
  higherIsGreen = true,
}: {
  label: string
  valueA: number
  valueB: number
  suffix?: string
  higherIsGreen?: boolean
}) {
  const aWins = higherIsGreen ? valueA > valueB : valueA < valueB
  const bWins = higherIsGreen ? valueB > valueA : valueA > valueB
  return (
    <div className="flex items-center gap-2 py-1.5" role="row" aria-label={`${label} comparison`}>
      <span
        className={cn(
          "text-xs font-bold tabular-nums w-14 text-right",
          aWins ? "text-emerald-400" : "text-foreground"
        )}
      >
        {valueA}{suffix}
      </span>
      <div className="flex-1 relative h-1 rounded-full bg-secondary overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full rounded-full bg-primary transition-all duration-500"
          style={{ width: `${Math.min(100, (valueA / Math.max(valueA, valueB, 1)) * 100)}%` }}
        />
      </div>
      <span className="text-[10px] text-muted-foreground font-medium w-20 text-center shrink-0">
        {label}
      </span>
      <div className="flex-1 relative h-1 rounded-full bg-secondary overflow-hidden">
        <div
          className="absolute right-0 top-0 h-full rounded-full bg-[#00B4D8] transition-all duration-500"
          style={{ width: `${Math.min(100, (valueB / Math.max(valueA, valueB, 1)) * 100)}%` }}
        />
      </div>
      <span
        className={cn(
          "text-xs font-bold tabular-nums w-14 text-left",
          bWins ? "text-emerald-400" : "text-foreground"
        )}
      >
        {valueB}{suffix}
      </span>
    </div>
  )
}

export function CompareModal({ fighter, children }: CompareModalProps) {
  const [opponentId, setOpponentId] = useState<string>("")

  const opponents = useMemo(
    () => allFighters.filter((f) => f.id !== fighter.id),
    [fighter.id]
  )

  const opponent = useMemo(
    () => (opponentId ? allFighters.find((f) => f.id === Number(opponentId)) : null),
    [opponentId]
  )

  const fighterPts = calcGlobalPoints(fighter)
  const opponentPts = opponent ? calcGlobalPoints(opponent) : 0

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        className="bg-card border-border/50 text-card-foreground max-w-md mx-auto max-h-[85dvh] overflow-y-auto"
        aria-describedby={undefined}
      >
        <DialogHeader>
          <DialogTitle className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 text-foreground">
            <Swords className="w-4 h-4 text-primary" />
            Fighter Comparison
          </DialogTitle>
        </DialogHeader>

        {/* Opponent selector */}
        <div className="mb-4">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">
            Select Opponent
          </label>
          <Select value={opponentId} onValueChange={setOpponentId}>
            <SelectTrigger className="bg-secondary border-border/50 text-foreground h-10">
              <SelectValue placeholder="Choose a fighter..." />
            </SelectTrigger>
            <SelectContent className="bg-card border-border/50 text-foreground">
              {opponents.map((f) => (
                <SelectItem key={f.id} value={String(f.id)} className="text-foreground">
                  {f.name} ({f.league} - {f.weightClass})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {opponent ? (
          <div className="space-y-4">
            {/* Fighter name headers */}
            <div className="flex items-center justify-between">
              <div className="text-center flex-1">
                <div
                  className="w-12 h-12 rounded-full mx-auto flex items-center justify-center border-2 bg-secondary mb-1"
                  style={{ borderColor: fighter.leagueColor }}
                >
                  <span className="text-sm font-bold text-foreground">
                    {fighter.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <p className="text-xs font-bold text-foreground truncate max-w-[120px] mx-auto">
                  {fighter.name}
                </p>
                <p className="text-[9px] text-muted-foreground">
                  {fighter.record.wins}-{fighter.record.losses}-{fighter.record.draws}
                </p>
              </div>

              <div className="flex flex-col items-center px-2">
                <span className="text-[9px] font-bold uppercase tracking-wider text-primary">VS</span>
              </div>

              <div className="text-center flex-1">
                <div
                  className="w-12 h-12 rounded-full mx-auto flex items-center justify-center border-2 bg-secondary mb-1"
                  style={{ borderColor: opponent.leagueColor }}
                >
                  <span className="text-sm font-bold text-foreground">
                    {opponent.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <p className="text-xs font-bold text-foreground truncate max-w-[120px] mx-auto">
                  {opponent.name}
                </p>
                <p className="text-[9px] text-muted-foreground">
                  {opponent.record.wins}-{opponent.record.losses}-{opponent.record.draws}
                </p>
              </div>
            </div>

            {/* Stat comparisons */}
            <div
              className="rounded-xl border border-border/50 bg-secondary/30 p-3 space-y-0.5"
              role="table"
              aria-label="Statistical comparison"
            >
              <StatRow label="Striking" valueA={fighter.stats.striking} valueB={opponent.stats.striking} />
              <StatRow label="Grappling" valueA={fighter.stats.grappling} valueB={opponent.stats.grappling} />
              <StatRow label="Defense" valueA={fighter.stats.defense} valueB={opponent.stats.defense} />
              <StatRow label="Power" valueA={fighter.stats.power} valueB={opponent.stats.power} />
              <StatRow label="Speed" valueA={fighter.stats.speed} valueB={opponent.stats.speed} />
              <StatRow label="Cardio" valueA={fighter.stats.cardio} valueB={opponent.stats.cardio} />
              <StatRow label="Wins" valueA={fighter.record.wins} valueB={opponent.record.wins} />
              <StatRow label="Losses" valueA={fighter.record.losses} valueB={opponent.record.losses} higherIsGreen={false} />
              <StatRow label="KO Wins" valueA={fighter.winMethod.ko} valueB={opponent.winMethod.ko} />
              <StatRow label="Sub Wins" valueA={fighter.winMethod.sub} valueB={opponent.winMethod.sub} />
              <StatRow label="Global Pts" valueA={fighterPts} valueB={opponentPts} />
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Swords className="w-10 h-10 text-muted-foreground/30 mb-3" />
            <p className="text-sm text-muted-foreground">
              Select a fighter above to compare stats
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
