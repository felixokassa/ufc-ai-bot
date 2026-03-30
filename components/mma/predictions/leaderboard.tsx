"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Crown, Lock, Flame, Users } from "lucide-react"
import { useUpgrade } from "@/components/mma/upgrade-modal"
import type { LeaderboardUser } from "@/lib/predictions-data"

interface LeaderboardProps {
  users: LeaderboardUser[]
}

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1)
    return (
      <span
        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black"
        style={{ background: "linear-gradient(135deg, #FFD700, #B8860B)", color: "#1a1a1a" }}
      >
        1
      </span>
    )
  if (rank === 2)
    return (
      <span className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black bg-[#C0C0C0] text-[#1a1a1a]">
        2
      </span>
    )
  if (rank === 3)
    return (
      <span className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black bg-[#CD7F32] text-[#1a1a1a]">
        3
      </span>
    )
  return (
    <span className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold bg-secondary text-muted-foreground">
      {rank}
    </span>
  )
}

export function Leaderboard({ users }: LeaderboardProps) {
  const { openUpgrade } = useUpgrade()

  return (
    <section aria-label="Prediction Leaderboard">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Crown className="w-4 h-4 text-gold" />
          <h2 className="text-sm font-semibold tracking-wider uppercase text-muted-foreground">
            Top Predictors
          </h2>
        </div>
        <span className="text-[10px] text-muted-foreground font-medium">
          Season 2026
        </span>
      </div>

      <div
        className="rounded-xl border border-border/50 overflow-hidden"
        style={{ background: "linear-gradient(135deg, var(--card) 0%, rgba(13,10,10,0.98) 100%)" }}
      >
        <Table>
          <TableHeader>
            <TableRow className="border-border/30 hover:bg-transparent">
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground w-10">#</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground">User</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground text-center hidden sm:table-cell">Correct</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground text-right">Pts</TableHead>
              <TableHead className="text-[10px] uppercase tracking-widest text-muted-foreground text-right">Acc%</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((u) => (
              <TableRow
                key={u.rank}
                className="border-border/20 hover:bg-secondary/40 transition-colors"
              >
                <TableCell className="py-2.5 px-2">
                  <RankBadge rank={u.rank} />
                </TableCell>
                <TableCell className="py-2.5">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold border text-foreground"
                      style={{
                        borderColor: u.isPremium ? "var(--gold)" : "var(--border)",
                        backgroundColor: u.isPremium ? "rgba(255,215,0,0.08)" : "var(--secondary)",
                      }}
                    >
                      {u.avatar}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-foreground truncate">
                          {u.username}
                        </span>
                        {u.isPremium && (
                          <Crown className="w-3 h-3 text-gold shrink-0" />
                        )}
                      </div>
                      {u.streak >= 3 && (
                        <span className="flex items-center gap-0.5 text-[9px] text-primary font-medium">
                          <Flame className="w-2.5 h-2.5" />
                          {u.streak} streak
                        </span>
                      )}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-2.5 text-center text-xs text-muted-foreground hidden sm:table-cell">
                  {u.correctPicks}/{u.totalPicks}
                </TableCell>
                <TableCell className="py-2.5 text-right text-xs font-bold text-foreground">
                  {u.points.toLocaleString()}
                </TableCell>
                <TableCell className="py-2.5 text-right">
                  <span
                    className="text-xs font-bold px-1.5 py-0.5 rounded"
                    style={{
                      color: u.accuracy >= 85 ? "#22c55e" : u.accuracy >= 75 ? "var(--foreground)" : "var(--muted-foreground)",
                      backgroundColor: u.accuracy >= 85 ? "rgba(34,197,94,0.1)" : "transparent",
                    }}
                  >
                    {u.accuracy}%
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Premium Friends Leaderboard Lock */}
      <button
        onClick={() => openUpgrade("Private Leaderboards")}
        className="w-full mt-3 flex items-center justify-center gap-2 py-3 rounded-xl border border-gold/30 text-gold text-xs font-semibold tracking-wide uppercase transition-colors hover:bg-gold/5"
        style={{ background: "linear-gradient(135deg, rgba(255,215,0,0.03) 0%, transparent 100%)" }}
        aria-label="Unlock private leaderboards with premium"
      >
        <Lock className="w-3.5 h-3.5" />
        Private Leaderboard
        <span className="text-[9px] px-1.5 py-0.5 rounded bg-gold/15 text-gold font-bold">
          PRO
        </span>
      </button>

      <button
        onClick={() => openUpgrade("Friends Group")}
        className="w-full mt-2 flex items-center justify-center gap-2 py-3 rounded-xl border border-gold/30 text-gold text-xs font-semibold tracking-wide uppercase transition-colors hover:bg-gold/5"
        style={{ background: "linear-gradient(135deg, rgba(255,215,0,0.03) 0%, transparent 100%)" }}
        aria-label="Create friends group with premium"
      >
        <Users className="w-3.5 h-3.5" />
        Friends Group
        <span className="text-[9px] px-1.5 py-0.5 rounded bg-gold/15 text-gold font-bold">
          PRO
        </span>
      </button>
    </section>
  )
}
