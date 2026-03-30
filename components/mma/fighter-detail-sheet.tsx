"use client"

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import type { Fighter, FightResult } from "@/lib/rankings-data"
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts"
import { MapPin, Ruler, Crosshair } from "lucide-react"

interface FighterDetailSheetProps {
  fighter: Fighter | null
  open: boolean
  onOpenChange: (open: boolean) => void
  isAiMode: boolean
  rank: number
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
      className={`w-3.5 h-3.5 rounded-full ${color}`}
      title={label}
      aria-label={label}
    />
  )
}

export function FighterDetailSheet({
  fighter,
  open,
  onOpenChange,
  isAiMode,
  rank,
}: FighterDetailSheetProps) {
  if (!fighter) return null

  const radarData = [
    { stat: "Striking", value: fighter.stats.striking },
    { stat: "Speed", value: fighter.stats.speed },
    { stat: "Power", value: fighter.stats.power },
    { stat: "Grappling", value: fighter.stats.grappling },
    { stat: "Defense", value: fighter.stats.defense },
    { stat: "Cardio", value: fighter.stats.cardio },
  ]

  const accentColor = isAiMode ? "var(--gold)" : "var(--primary)"
  const totalWinMethods = fighter.winMethod.ko + fighter.winMethod.sub + fighter.winMethod.dec
  const koPercent = totalWinMethods > 0 ? Math.round((fighter.winMethod.ko / totalWinMethods) * 100) : 0
  const subPercent = totalWinMethods > 0 ? Math.round((fighter.winMethod.sub / totalWinMethods) * 100) : 0
  const decPercent = totalWinMethods > 0 ? Math.round((fighter.winMethod.dec / totalWinMethods) * 100) : 0

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="h-[92dvh] rounded-t-3xl bg-background border-t overflow-y-auto"
        style={{
          borderTopColor: isAiMode ? "var(--gold)" : "var(--primary)",
          borderTopWidth: "2px",
        }}
      >
        <SheetHeader className="px-6 pt-6 pb-2">
          <div className="flex items-start gap-4">
            {/* Fighter avatar */}
            <div
              className="relative w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 border-2"
              style={{
                borderColor: fighter.leagueColor,
                background: `linear-gradient(135deg, ${fighter.leagueColor}22, transparent)`,
              }}
            >
              <span className="text-xl font-bold text-foreground">
                {fighter.name.split(" ").map(n => n[0]).join("")}
              </span>
              <div
                className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-background"
                style={{ backgroundColor: isAiMode ? "var(--gold)" : "var(--primary)" }}
              >
                #{rank}
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <SheetTitle className="text-xl font-bold text-foreground">
                {fighter.name}
              </SheetTitle>
              <SheetDescription className="text-sm text-muted-foreground">
                &quot;{fighter.nickname}&quot;
              </SheetDescription>
              <div className="flex items-center gap-2 mt-1.5">
                <Badge
                  variant="outline"
                  className="text-[10px] font-bold border-transparent"
                  style={{
                    color: fighter.leagueColor,
                    backgroundColor: `${fighter.leagueColor}15`,
                    borderColor: `${fighter.leagueColor}30`,
                  }}
                >
                  {fighter.league}
                </Badge>
                <Badge variant="secondary" className="text-[10px] text-secondary-foreground">
                  {fighter.weightClass}
                </Badge>
              </div>
            </div>
          </div>
        </SheetHeader>

        <div className="px-6 pb-10 space-y-6">
          {/* Quick Stats Row */}
          <div className="grid grid-cols-4 gap-3">
            {[
              { label: "Record", value: `${fighter.record.wins}-${fighter.record.losses}-${fighter.record.draws}` },
              { label: "Age", value: `${fighter.age}` },
              { label: "Height", value: fighter.height },
              { label: "Reach", value: fighter.reach },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="flex flex-col items-center p-2.5 rounded-xl bg-card border border-border/50"
              >
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium">{label}</span>
                <span className="text-sm font-bold text-foreground">{value}</span>
              </div>
            ))}
          </div>

          {/* Form */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Last 5 Fights
            </h3>
            <div className="flex items-center gap-2">
              {fighter.form.map((result, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <FormDot result={result} />
                  <span className="text-[9px] text-muted-foreground font-medium">{result}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Radar Chart */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Fighter Profile
            </h3>
            <div
              className="rounded-xl border border-border/50 bg-card p-3"
              style={isAiMode ? { borderColor: "var(--gold-glow)" } : {}}
            >
              <ResponsiveContainer width="100%" height={260}>
                <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="72%">
                  <PolarGrid
                    stroke="var(--border)"
                    strokeOpacity={0.5}
                  />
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
                    stroke={accentColor}
                    fill={accentColor}
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Stat Bars */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Detailed Stats
            </h3>
            <div className="space-y-3">
              {radarData.map(({ stat, value }) => (
                <div key={stat}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-foreground">{stat}</span>
                    <span
                      className="text-xs font-bold"
                      style={{ color: accentColor }}
                    >
                      {value}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${value}%`,
                        background: `linear-gradient(90deg, ${accentColor}, ${accentColor}88)`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Win Methods */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Win Methods
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "KO/TKO", value: fighter.winMethod.ko, percent: koPercent, icon: Crosshair },
                { label: "Submission", value: fighter.winMethod.sub, percent: subPercent, icon: Ruler },
                { label: "Decision", value: fighter.winMethod.dec, percent: decPercent, icon: MapPin },
              ].map(({ label, value, percent, icon: Icon }) => (
                <div
                  key={label}
                  className="flex flex-col items-center p-3 rounded-xl bg-card border border-border/50"
                >
                  <Icon className="w-4 h-4 text-muted-foreground mb-1" />
                  <span className="text-lg font-bold text-foreground">{value}</span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{label}</span>
                  <span
                    className="text-[10px] font-bold mt-0.5"
                    style={{ color: accentColor }}
                  >
                    {percent}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
