"use client"

import { useState } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Brain,
  ChevronDown,
  ChevronUp,
  Zap,
  Calendar,
  MapPin,
  TrendingUp,
} from "lucide-react"
import type { PredictableFight, UserPrediction } from "@/lib/predictions-data"

interface PredictionCardProps {
  fight: PredictableFight
  prediction: UserPrediction
  onUpdate: (p: UserPrediction) => void
}

const METHODS = ["KO/TKO", "Submission", "Decision"] as const
const ROUNDS = [1, 2, 3, 4, 5]

export function PredictionCard({ fight, prediction, onUpdate }: PredictionCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [showAiHint, setShowAiHint] = useState(false)

  const isComplete = prediction.winner && prediction.method && prediction.round
  const pointsPreview = prediction.winner
    ? 10 + (prediction.method ? 5 : 0) + (prediction.round ? 3 : 0)
    : 0

  return (
    <article
      className="relative rounded-xl overflow-hidden border transition-all duration-300"
      style={{
        borderColor: isComplete
          ? "rgba(34,197,94,0.4)"
          : "var(--border)",
        background: "linear-gradient(135deg, var(--card) 0%, rgba(13,10,10,0.98) 100%)",
        boxShadow: isComplete ? "0 0 20px rgba(34,197,94,0.06)" : "inset 0 1px 0 rgba(255,255,255,0.03)",
      }}
    >
      {/* League accent stripe */}
      <div
        className="absolute top-0 left-0 w-1 h-full rounded-l-xl"
        style={{ backgroundColor: fight.leagueColor }}
      />

      <div className="p-4 pl-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span
              className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded"
              style={{
                color: fight.leagueColor,
                backgroundColor: `${fight.leagueColor}15`,
                border: `1px solid ${fight.leagueColor}30`,
              }}
            >
              {fight.league}
            </span>
            <span className="text-xs text-muted-foreground font-medium">{fight.event}</span>
            {fight.isTitle && (
              <span className="text-[10px] font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded uppercase">
                Title
              </span>
            )}
          </div>
          {isComplete && (
            <span className="text-[10px] font-bold text-green-500 bg-green-500/10 px-2 py-0.5 rounded">
              +{pointsPreview} pts max
            </span>
          )}
        </div>

        {/* Fighters pick buttons */}
        <div className="flex items-stretch gap-2 mb-3">
          <button
            onClick={() => onUpdate({ ...prediction, winner: prediction.winner === "A" ? null : "A" })}
            className="flex-1 flex items-center gap-2.5 p-3 rounded-lg border-2 transition-all duration-200"
            style={{
              borderColor: prediction.winner === "A" ? fight.leagueColor : "var(--border)",
              backgroundColor: prediction.winner === "A" ? `${fight.leagueColor}10` : "var(--secondary)",
              boxShadow: prediction.winner === "A" ? `0 0 16px ${fight.leagueColor}20` : "none",
            }}
            aria-pressed={prediction.winner === "A"}
            aria-label={`Pick ${fight.fighterA.name} as winner`}
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 border text-foreground"
              style={{
                borderColor: prediction.winner === "A" ? fight.leagueColor : "var(--border)",
                backgroundColor: prediction.winner === "A" ? `${fight.leagueColor}20` : "transparent",
              }}
            >
              {fight.fighterA.name.charAt(0)}
            </div>
            <div className="text-left min-w-0">
              <p className="text-sm font-bold text-foreground truncate">{fight.fighterA.name}</p>
              <p className="text-[10px] text-muted-foreground">{fight.fighterA.country} &middot; {fight.fighterA.record}</p>
            </div>
          </button>

          <div className="flex items-center">
            <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">VS</span>
          </div>

          <button
            onClick={() => onUpdate({ ...prediction, winner: prediction.winner === "B" ? null : "B" })}
            className="flex-1 flex items-center gap-2.5 p-3 rounded-lg border-2 transition-all duration-200"
            style={{
              borderColor: prediction.winner === "B" ? fight.leagueColor : "var(--border)",
              backgroundColor: prediction.winner === "B" ? `${fight.leagueColor}10` : "var(--secondary)",
              boxShadow: prediction.winner === "B" ? `0 0 16px ${fight.leagueColor}20` : "none",
            }}
            aria-pressed={prediction.winner === "B"}
            aria-label={`Pick ${fight.fighterB.name} as winner`}
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 border text-foreground"
              style={{
                borderColor: prediction.winner === "B" ? fight.leagueColor : "var(--border)",
                backgroundColor: prediction.winner === "B" ? `${fight.leagueColor}20` : "transparent",
              }}
            >
              {fight.fighterB.name.charAt(0)}
            </div>
            <div className="text-left min-w-0">
              <p className="text-sm font-bold text-foreground truncate">{fight.fighterB.name}</p>
              <p className="text-[10px] text-muted-foreground">{fight.fighterB.country} &middot; {fight.fighterB.record}</p>
            </div>
          </button>
        </div>

        {/* Expandable details */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-between py-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
          aria-expanded={expanded}
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {new Date(fight.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span className="truncate max-w-[140px]">{fight.location}</span>
            </span>
          </div>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {expanded && (
          <div className="space-y-4 pt-2 border-t border-border/30 animate-in fade-in slide-in-from-top-2 duration-200">
            {/* Method & Round selectors */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-1.5 block">
                  Method (+5 pts)
                </label>
                <Select
                  value={prediction.method ?? ""}
                  onValueChange={(v) =>
                    onUpdate({ ...prediction, method: v as UserPrediction["method"] })
                  }
                >
                  <SelectTrigger className="h-10 bg-secondary border-border/50 text-xs w-full">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {METHODS.map((m) => (
                      <SelectItem key={m} value={m} className="text-xs">
                        {m}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-1.5 block">
                  Round (+3 pts)
                </label>
                <div className="flex gap-1">
                  {ROUNDS.slice(0, fight.isTitle ? 5 : 3).map((r) => (
                    <button
                      key={r}
                      onClick={() => onUpdate({ ...prediction, round: prediction.round === r ? null : r })}
                      className="flex-1 h-10 rounded-lg text-xs font-bold transition-all duration-150 border"
                      style={{
                        borderColor: prediction.round === r ? "var(--primary)" : "var(--border)",
                        backgroundColor: prediction.round === r ? "rgba(200,16,46,0.15)" : "var(--secondary)",
                        color: prediction.round === r ? "var(--primary)" : "var(--foreground)",
                        boxShadow: prediction.round === r ? "0 0 8px var(--neon-red-glow)" : "none",
                      }}
                      aria-pressed={prediction.round === r}
                      aria-label={`Round ${r}`}
                    >
                      R{r}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* AI Hint */}
            <button
              onClick={() => setShowAiHint(!showAiHint)}
              className="w-full flex items-center gap-2 py-2.5 px-3 rounded-lg border border-border/50 bg-secondary/50 text-xs font-medium transition-colors hover:bg-secondary"
              aria-expanded={showAiHint}
            >
              <Brain className="w-4 h-4 text-primary shrink-0" />
              <span className="text-foreground">AI Insight</span>
              <span className="text-primary font-bold ml-auto">
                {fight.aiHint.confidence}% {fight.aiHint.method}
              </span>
            </button>

            {showAiHint && (
              <div
                className="rounded-lg p-3 border border-primary/20 text-xs text-muted-foreground leading-relaxed animate-in fade-in duration-200"
                style={{ backgroundColor: "rgba(200,16,46,0.04)" }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-3.5 h-3.5 text-primary" />
                  <span className="text-foreground font-bold">
                    {fight.aiHint.favored === "A" ? fight.fighterA.name : fight.fighterB.name} favored
                  </span>
                </div>
                <p>{fight.aiHint.reasoning}</p>
              </div>
            )}

            {/* Odds */}
            <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-secondary/50 border border-border/30">
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
                  {fight.odds.source}
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs font-bold">
                <span className={fight.odds.fighterA.startsWith("-") ? "text-green-400" : "text-muted-foreground"}>
                  {fight.fighterA.name.split(" ").pop()} {fight.odds.fighterA}
                </span>
                <span className="text-border">|</span>
                <span className={fight.odds.fighterB.startsWith("-") ? "text-green-400" : "text-muted-foreground"}>
                  {fight.fighterB.name.split(" ").pop()} {fight.odds.fighterB}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
