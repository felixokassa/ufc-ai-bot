"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import type { Fighter, FightResult, SortKey } from "@/lib/rankings-data"
import { calcGlobalPoints } from "@/lib/rankings-data"
import { FighterDetailSheet } from "./fighter-detail-sheet"
import { ChevronRight, ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react"
import { fighterProfiles } from "@/lib/fighter-profiles"

interface RankingsTableProps {
  fighters: Fighter[]
  isGlobalMode: boolean
  isLoading?: boolean
}

function FormDot({ result }: { result: FightResult }) {
  const color =
    result === "W"
      ? "bg-emerald-500"
      : result === "L"
        ? "bg-red-500"
        : "bg-amber-400"
  const label = result === "W" ? "Win" : result === "L" ? "Loss" : "Draw"
  return (
    <span
      className={`w-2 h-2 rounded-full ${color} inline-block`}
      title={label}
      aria-label={label}
    />
  )
}

function getWinStreak(form: FightResult[]): number {
  let streak = 0
  for (const r of form) {
    if (r === "W") streak++
    else break
  }
  return streak
}

function pct(num: number, total: number): string {
  if (total === 0) return "0"
  return Math.round((num / total) * 100).toString()
}

const profileIds = new Set(fighterProfiles.map((f) => f.id))

export function RankingsTableSkeleton() {
  return (
    <div className="rounded-xl border border-border/50 overflow-hidden">
      <div className="flex items-center gap-3 p-3 border-b border-border/30">
        {Array.from({ length: 9 }).map((_, i) => (
          <Skeleton key={i} className="h-4 w-14 rounded bg-secondary" />
        ))}
      </div>
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-3 px-3 py-3.5 border-b border-border/20"
        >
          <Skeleton className="h-6 w-6 rounded-lg bg-secondary" />
          <Skeleton className="h-8 w-8 rounded-full bg-secondary" />
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-3.5 w-28 rounded bg-secondary" />
            <Skeleton className="h-2.5 w-16 rounded bg-secondary" />
          </div>
          <Skeleton className="h-3.5 w-12 rounded bg-secondary" />
          <Skeleton className="h-3.5 w-8 rounded bg-secondary" />
          <Skeleton className="h-3.5 w-8 rounded bg-secondary" />
          <Skeleton className="h-3.5 w-8 rounded bg-secondary" />
          <Skeleton className="h-3.5 w-8 rounded bg-secondary" />
          <Skeleton className="h-3.5 w-12 rounded bg-secondary" />
        </div>
      ))}
    </div>
  )
}

type SortDir = "asc" | "desc"

export function RankingsTable({
  fighters,
  isGlobalMode,
  isLoading,
}: RankingsTableProps) {
  const router = useRouter()
  const [selectedFighter, setSelectedFighter] = useState<Fighter | null>(null)
  const [selectedRank, setSelectedRank] = useState(0)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [sortKey, setSortKey] = useState<SortKey>("rank")
  const [sortDir, setSortDir] = useState<SortDir>("asc")

  if (isLoading) return <RankingsTableSkeleton />

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"))
    } else {
      setSortKey(key)
      setSortDir(key === "rank" ? "asc" : "desc")
    }
  }

  const getSortIcon = (key: SortKey) => {
    if (sortKey !== key)
      return <ArrowUpDown className="w-3 h-3 text-muted-foreground/40" />
    return sortDir === "asc" ? (
      <ArrowUp className="w-3 h-3 text-primary" />
    ) : (
      <ArrowDown className="w-3 h-3 text-primary" />
    )
  }

  const sorted = [...fighters].sort((a, b) => {
    const dir = sortDir === "asc" ? 1 : -1
    const totalA = a.winMethod.ko + a.winMethod.sub + a.winMethod.dec
    const totalB = b.winMethod.ko + b.winMethod.sub + b.winMethod.dec
    switch (sortKey) {
      case "name":
        return dir * a.name.localeCompare(b.name)
      case "league":
        return dir * a.league.localeCompare(b.league)
      case "record": {
        const wr = (f: Fighter) =>
          f.record.wins / Math.max(f.record.wins + f.record.losses + f.record.draws, 1)
        return dir * (wr(a) - wr(b))
      }
      case "ko":
        return dir * ((totalA > 0 ? a.winMethod.ko / totalA : 0) - (totalB > 0 ? b.winMethod.ko / totalB : 0))
      case "sub":
        return dir * ((totalA > 0 ? a.winMethod.sub / totalA : 0) - (totalB > 0 ? b.winMethod.sub / totalB : 0))
      case "dec":
        return dir * ((totalA > 0 ? a.winMethod.dec / totalA : 0) - (totalB > 0 ? b.winMethod.dec / totalB : 0))
      case "streak":
        return dir * (getWinStreak(a.form) - getWinStreak(b.form))
      case "points":
        return dir * (calcGlobalPoints(a) - calcGlobalPoints(b))
      default:
        return 0
    }
  })

  const top10 = sorted.slice(0, 10)

  const handleFighterClick = (fighter: Fighter, rank: number) => {
    if (profileIds.has(fighter.id)) {
      router.push(`/fighter/${fighter.id}`)
    } else {
      setSelectedFighter(fighter)
      setSelectedRank(rank)
      setSheetOpen(true)
    }
  }

  const accentBorder = isGlobalMode ? "border-gold/30" : "border-primary/30"

  return (
    <>
      <div
        className={cn(
          "rounded-xl border overflow-hidden transition-all duration-300",
          isGlobalMode ? "border-gold/25" : "border-border/50"
        )}
        style={
          isGlobalMode
            ? {
                boxShadow:
                  "0 0 30px var(--gold-glow), inset 0 1px 0 rgba(255,215,0,0.04)",
              }
            : {}
        }
      >
        <Table>
          <TableHeader>
            <TableRow
              className={cn(
                "border-b",
                accentBorder,
                "hover:bg-transparent"
              )}
            >
              {/* Rank */}
              <TableHead className="w-10">
                <button
                  onClick={() => handleSort("rank")}
                  className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold"
                >
                  # {getSortIcon("rank")}
                </button>
              </TableHead>
              {/* Fighter */}
              <TableHead>
                <button
                  onClick={() => handleSort("name")}
                  className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold"
                >
                  Fighter {getSortIcon("name")}
                </button>
              </TableHead>
              {/* League */}
              <TableHead className="hidden sm:table-cell">
                <button
                  onClick={() => handleSort("league")}
                  className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold"
                >
                  League {getSortIcon("league")}
                </button>
              </TableHead>
              {/* Record */}
              <TableHead className="text-center">
                <button
                  onClick={() => handleSort("record")}
                  className="flex items-center justify-center gap-1 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold w-full"
                >
                  Record {getSortIcon("record")}
                </button>
              </TableHead>
              {/* KO% */}
              <TableHead className="hidden sm:table-cell text-center">
                <button
                  onClick={() => handleSort("ko")}
                  className="flex items-center justify-center gap-1 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold w-full"
                >
                  {"KO%"} {getSortIcon("ko")}
                </button>
              </TableHead>
              {/* Sub% */}
              <TableHead className="hidden sm:table-cell text-center">
                <button
                  onClick={() => handleSort("sub")}
                  className="flex items-center justify-center gap-1 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold w-full"
                >
                  {"Sub%"} {getSortIcon("sub")}
                </button>
              </TableHead>
              {/* Dec% */}
              <TableHead className="hidden md:table-cell text-center">
                <button
                  onClick={() => handleSort("dec")}
                  className="flex items-center justify-center gap-1 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold w-full"
                >
                  {"Dec%"} {getSortIcon("dec")}
                </button>
              </TableHead>
              {/* Streak */}
              <TableHead className="text-center">
                <button
                  onClick={() => handleSort("streak")}
                  className="flex items-center justify-center gap-1 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold w-full"
                >
                  Strk {getSortIcon("streak")}
                </button>
              </TableHead>
              {/* Points (Global mode) */}
              {isGlobalMode && (
                <TableHead className="text-center">
                  <button
                    onClick={() => handleSort("points")}
                    className="flex items-center justify-center gap-1 text-[10px] uppercase tracking-wider font-semibold w-full text-gold"
                  >
                    Pts {getSortIcon("points")}
                  </button>
                </TableHead>
              )}
              {/* Chevron */}
              <TableHead className="w-6" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {top10.map((fighter, index) => {
              const rank = index + 1
              const isTop3 = rank <= 3
              const totalMethods =
                fighter.winMethod.ko +
                fighter.winMethod.sub +
                fighter.winMethod.dec
              const streak = getWinStreak(fighter.form)

              return (
                <TableRow
                  key={fighter.id}
                  onClick={() => handleFighterClick(fighter, rank)}
                  className={cn(
                    "cursor-pointer transition-all duration-200 border-b border-border/30",
                    "hover:bg-muted/30 active:scale-[0.995]",
                    isTop3 && "bg-card/50"
                  )}
                >
                  {/* Rank */}
                  <TableCell className="py-2.5">
                    <div
                      className={cn(
                        "w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-bold mx-auto",
                        isTop3
                          ? isGlobalMode
                            ? "bg-gold/15 text-gold"
                            : "bg-primary/15 text-primary"
                          : "bg-secondary text-muted-foreground"
                      )}
                    >
                      {rank}
                    </div>
                  </TableCell>

                  {/* Fighter Info */}
                  <TableCell className="py-2.5">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="relative w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border"
                        style={{
                          borderColor: `${fighter.leagueColor}50`,
                          background: `linear-gradient(135deg, ${fighter.leagueColor}15, transparent)`,
                        }}
                      >
                        <span className="text-[10px] font-bold text-foreground">
                          {fighter.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-foreground truncate max-w-[120px] sm:max-w-none">
                          {fighter.name}
                        </p>
                        <div className="flex items-center gap-1">
                          <span
                            className="text-[8px] font-bold uppercase tracking-wider px-1 py-0.5 rounded sm:hidden"
                            style={{
                              color: fighter.leagueColor,
                              backgroundColor: `${fighter.leagueColor}12`,
                            }}
                          >
                            {fighter.league}
                          </span>
                          <div className="flex items-center gap-0.5">
                            {fighter.form.map((r, i) => (
                              <FormDot key={i} result={r} />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </TableCell>

                  {/* League */}
                  <TableCell className="hidden sm:table-cell py-2.5">
                    <span
                      className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded"
                      style={{
                        color: fighter.leagueColor,
                        backgroundColor: `${fighter.leagueColor}12`,
                      }}
                    >
                      {fighter.league}
                    </span>
                  </TableCell>

                  {/* Record */}
                  <TableCell className="text-center py-2.5">
                    <span className="text-xs font-bold text-foreground tabular-nums">
                      {fighter.record.wins}-{fighter.record.losses}
                      {fighter.record.draws > 0 &&
                        `-${fighter.record.draws}`}
                    </span>
                  </TableCell>

                  {/* KO% */}
                  <TableCell className="hidden sm:table-cell text-center py-2.5">
                    <span className="text-xs font-semibold text-foreground/80 tabular-nums">
                      {pct(fighter.winMethod.ko, totalMethods)}%
                    </span>
                  </TableCell>

                  {/* Sub% */}
                  <TableCell className="hidden sm:table-cell text-center py-2.5">
                    <span className="text-xs font-semibold text-foreground/80 tabular-nums">
                      {pct(fighter.winMethod.sub, totalMethods)}%
                    </span>
                  </TableCell>

                  {/* Dec% */}
                  <TableCell className="hidden md:table-cell text-center py-2.5">
                    <span className="text-xs font-semibold text-foreground/80 tabular-nums">
                      {pct(fighter.winMethod.dec, totalMethods)}%
                    </span>
                  </TableCell>

                  {/* Streak */}
                  <TableCell className="text-center py-2.5">
                    {streak > 0 ? (
                      <span className="text-xs font-bold text-emerald-400 tabular-nums">
                        W{streak}
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-red-400 tabular-nums">
                        L
                      </span>
                    )}
                  </TableCell>

                  {/* Global Points */}
                  {isGlobalMode && (
                    <TableCell className="text-center py-2.5">
                      <span className="text-xs font-bold text-gold tabular-nums">
                        {calcGlobalPoints(fighter)}
                      </span>
                    </TableCell>
                  )}

                  {/* Chevron */}
                  <TableCell className="py-2.5 pr-3">
                    <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>

      {fighters.length === 0 && !isLoading && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-sm">
            No fighters found matching your criteria.
          </p>
        </div>
      )}

      {fighters.length > 10 && (
        <p className="text-center text-[10px] text-muted-foreground mt-3">
          Showing top 10 of {fighters.length} fighters
        </p>
      )}

      <FighterDetailSheet
        fighter={selectedFighter}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        isAiMode={isGlobalMode}
        rank={selectedRank}
      />
    </>
  )
}
