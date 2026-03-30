"use client"

import { useState, useEffect } from "react"
import { Brain, Zap, Shield, Target, TrendingUp, ChevronDown, ChevronUp } from "lucide-react"

interface VictoryPath {
  method: string
  probability: number
  icon: React.ElementType
  color: string
  description: string
}

interface Matchup {
  id: string
  label: string
  fighterA: { name: string; country: string; record: string; winProb: number }
  fighterB: { name: string; country: string; record: string; winProb: number }
  confidenceLevel: "High" | "Medium" | "Low"
  victoryPaths: VictoryPath[]
  keyInsight: string
}

const matchups: Matchup[] = [
  {
    id: "topuria-holloway",
    label: "UFC 310 - Main Event",
    fighterA: { name: "I. Topuria", country: "ESP", record: "16-0-0", winProb: 62 },
    fighterB: { name: "M. Holloway", country: "USA", record: "26-7-0", winProb: 38 },
    confidenceLevel: "High",
    victoryPaths: [
      { method: "KO/TKO", probability: 42, icon: Zap, color: "#C8102E", description: "Topuria's power advantage creates high finish threat in rounds 2-3" },
      { method: "Decision", probability: 35, icon: Shield, color: "#6B7280", description: "If Holloway controls distance, this likely goes to scorecards" },
      { method: "Submission", probability: 15, icon: Target, color: "#00B4D8", description: "Low probability but Topuria has shown guillotine ability" },
      { method: "Late Stoppage", probability: 8, icon: TrendingUp, color: "#FFB800", description: "Accumulation damage could lead to corner/doctor stoppage" },
    ],
    keyInsight: "Topuria's KO rate of 50% vs Holloway's chin durability creates a fascinating clash. AI model weights Topuria's undefeated momentum at 1.4x.",
  },
  {
    id: "jones-aspinall",
    label: "UFC 311 - Co-Main",
    fighterA: { name: "J. Jones", country: "USA", record: "27-1-0", winProb: 55 },
    fighterB: { name: "T. Aspinall", country: "GBR", record: "15-3-0", winProb: 45 },
    confidenceLevel: "Medium",
    victoryPaths: [
      { method: "Decision", probability: 38, icon: Shield, color: "#6B7280", description: "Jones' experience and fight IQ favors a tactical 5-round approach" },
      { method: "KO/TKO", probability: 32, icon: Zap, color: "#C8102E", description: "Aspinall's explosive power could end it early, or Jones' elbows late" },
      { method: "Submission", probability: 22, icon: Target, color: "#00B4D8", description: "Jones' grappling pedigree gives him strong submission paths" },
      { method: "Late Stoppage", probability: 8, icon: TrendingUp, color: "#FFB800", description: "Ground-and-pound accumulation in championship rounds" },
    ],
    keyInsight: "Closest AI prediction in heavyweight division. Jones' 84.5\" reach advantage is historically significant, but Aspinall's speed is unprecedented for HW.",
  },
]

export function AIFightPredictor() {
  const [selectedMatchup, setSelectedMatchup] = useState(0)
  const [expandedPath, setExpandedPath] = useState<number | null>(null)
  const [animatedProb, setAnimatedProb] = useState(0)

  const matchup = matchups[selectedMatchup]

  useEffect(() => {
    setAnimatedProb(0)
    const timeout = setTimeout(() => {
      setAnimatedProb(matchup.fighterA.winProb)
    }, 100)
    return () => clearTimeout(timeout)
  }, [selectedMatchup, matchup.fighterA.winProb])

  return (
    <section className="px-4" aria-label="AI Fight Predictor">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Brain className="w-4 h-4 text-gold" />
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            AI Fight Predictor
          </h2>
        </div>
        <span
          className="text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
          style={{
            color: matchup.confidenceLevel === "High" ? "#22c55e" : matchup.confidenceLevel === "Medium" ? "#eab308" : "#ef4444",
            backgroundColor: matchup.confidenceLevel === "High" ? "rgba(34,197,94,0.1)" : matchup.confidenceLevel === "Medium" ? "rgba(234,179,8,0.1)" : "rgba(239,68,68,0.1)",
            border: `1px solid ${matchup.confidenceLevel === "High" ? "rgba(34,197,94,0.3)" : matchup.confidenceLevel === "Medium" ? "rgba(234,179,8,0.3)" : "rgba(239,68,68,0.3)"}`,
          }}
        >
          {matchup.confidenceLevel} Confidence
        </span>
      </div>

      <div
        className="rounded-xl border bg-card overflow-hidden"
        style={{
          borderColor: "rgba(212,175,55,0.2)",
          boxShadow: "0 0 30px rgba(212,175,55,0.05), inset 0 1px 0 rgba(212,175,55,0.1)",
        }}
      >
        {/* Matchup selector */}
        <div className="flex border-b border-border/40">
          {matchups.map((m, i) => (
            <button
              key={m.id}
              onClick={() => { setSelectedMatchup(i); setExpandedPath(null) }}
              className={`flex-1 py-2.5 text-[10px] font-bold uppercase tracking-wider transition-all ${
                i === selectedMatchup
                  ? "text-gold border-b-2"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={i === selectedMatchup ? { borderColor: "var(--gold)" } : undefined}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Fighters head-to-head */}
        <div className="p-4">
          <div className="flex items-center gap-3">
            {/* Fighter A */}
            <div className="flex-1 text-center">
              <div
                className="w-14 h-14 mx-auto rounded-full flex items-center justify-center border-2 bg-card mb-2"
                style={{ borderColor: "#C8102E", boxShadow: "0 0 16px rgba(200,16,46,0.25)" }}
              >
                <span className="text-lg font-bold text-foreground">
                  {matchup.fighterA.name.charAt(0)}
                </span>
              </div>
              <p className="text-sm font-bold text-foreground leading-tight">{matchup.fighterA.name}</p>
              <p className="text-[10px] text-muted-foreground">{matchup.fighterA.record}</p>
            </div>

            {/* VS / probability */}
            <div className="flex flex-col items-center gap-1 px-2">
              <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Win Prob</span>
              <div className="flex items-center gap-1">
                <span className="text-lg font-bold text-primary">{animatedProb}%</span>
                <span className="text-xs text-muted-foreground">-</span>
                <span className="text-lg font-bold text-foreground">{100 - animatedProb}%</span>
              </div>
              <span className="text-[8px] text-gold font-semibold uppercase tracking-wider">AI Model v3.2</span>
            </div>

            {/* Fighter B */}
            <div className="flex-1 text-center">
              <div
                className="w-14 h-14 mx-auto rounded-full flex items-center justify-center border-2 bg-card mb-2"
                style={{ borderColor: "#00B4D8", boxShadow: "0 0 16px rgba(0,180,216,0.25)" }}
              >
                <span className="text-lg font-bold text-foreground">
                  {matchup.fighterB.name.charAt(0)}
                </span>
              </div>
              <p className="text-sm font-bold text-foreground leading-tight">{matchup.fighterB.name}</p>
              <p className="text-[10px] text-muted-foreground">{matchup.fighterB.record}</p>
            </div>
          </div>

          {/* Win probability bar */}
          <div className="mt-4 mb-1 flex items-center gap-1">
            <div className="h-2 rounded-l-full bg-primary transition-all duration-700 ease-out" style={{ width: `${animatedProb}%` }} />
            <div className="h-2 rounded-r-full bg-muted-foreground/30 transition-all duration-700 ease-out" style={{ width: `${100 - animatedProb}%` }} />
          </div>
        </div>

        {/* Victory Paths */}
        <div className="px-4 pb-4">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-2">
            Victory Paths
          </h3>
          <div className="space-y-1.5">
            {matchup.victoryPaths.map((path, i) => {
              const Icon = path.icon
              const isExpanded = expandedPath === i
              return (
                <button
                  key={path.method}
                  onClick={() => setExpandedPath(isExpanded ? null : i)}
                  className="w-full text-left rounded-lg border border-border/40 bg-secondary/30 overflow-hidden transition-all hover:border-border/60"
                >
                  <div className="flex items-center gap-3 p-2.5">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${path.color}15`, border: `1px solid ${path.color}30` }}
                    >
                      <Icon className="w-4 h-4" style={{ color: path.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-bold text-foreground">{path.method}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <div className="w-16 h-1.5 rounded-full bg-secondary overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${path.probability}%`, backgroundColor: path.color }}
                        />
                      </div>
                      <span className="text-xs font-bold text-foreground w-8 text-right">{path.probability}%</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                  {isExpanded && (
                    <div className="px-2.5 pb-2.5 pt-0">
                      <p className="text-[11px] text-muted-foreground leading-relaxed pl-11">
                        {path.description}
                      </p>
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Key insight banner */}
        <div
          className="px-4 py-3 border-t"
          style={{
            borderColor: "rgba(212,175,55,0.15)",
            background: "linear-gradient(135deg, rgba(212,175,55,0.05), transparent)",
          }}
        >
          <div className="flex items-start gap-2">
            <Brain className="w-3.5 h-3.5 text-gold flex-shrink-0 mt-0.5" />
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              <span className="text-gold font-semibold">AI Insight: </span>
              {matchup.keyInsight}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
