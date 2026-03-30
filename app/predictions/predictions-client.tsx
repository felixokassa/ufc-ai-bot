"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/mma/header"
import { BottomNav } from "@/components/mma/bottom-nav"
import { Leaderboard } from "@/components/mma/predictions/leaderboard"
import { PredictionCard } from "@/components/mma/predictions/prediction-card"
import { ShareButtons } from "@/components/mma/predictions/share-buttons"
import { FooterDisclaimer } from "@/components/mma/footer-disclaimer"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  Target,
  Trophy,
  Zap,
  CheckCircle2,
} from "lucide-react"
import {
  mockLeaderboard,
  predictableFights,
  type UserPrediction,
} from "@/lib/predictions-data"

export function PredictionsClient() {
  // Local state for picks — ready to swap with Supabase/auth-backed state
  const [predictions, setPredictions] = useState<UserPrediction[]>(
    predictableFights.map((f) => ({
      fightId: f.id,
      winner: null,
      method: null,
      round: null,
    }))
  )

  const handleUpdate = (updated: UserPrediction) => {
    setPredictions((prev) =>
      prev.map((p) => (p.fightId === updated.fightId ? updated : p))
    )
  }

  const completedCount = predictions.filter((p) => p.winner).length
  const totalMaxPoints = useMemo(
    () =>
      predictions.reduce((sum, p) => {
        let pts = 0
        if (p.winner) pts += 10
        if (p.method) pts += 5
        if (p.round) pts += 3
        return sum + pts
      }, 0),
    [predictions]
  )

  return (
    <div className="min-h-dvh bg-background text-foreground max-w-md mx-auto relative">
      <Header />
      <main className="pb-24">
        {/* Page title + stats bar */}
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center">
                <Target className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-wider uppercase text-foreground leading-none">
                  Predictions
                </h1>
                <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-muted-foreground">
                  Pick winners & earn points
                </p>
              </div>
            </div>
            <ShareButtons
              predictions={predictions}
              fights={predictableFights}
              points={totalMaxPoints}
            />
          </div>

          {/* Stats summary cards */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div
              className="rounded-lg border border-border/50 p-3 text-center"
              style={{ background: "linear-gradient(135deg, var(--card) 0%, rgba(13,10,10,0.98) 100%)" }}
            >
              <CheckCircle2 className="w-4 h-4 text-green-400 mx-auto mb-1" />
              <p className="text-lg font-bold text-foreground">{completedCount}/{predictableFights.length}</p>
              <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-medium">Picks Made</p>
            </div>
            <div
              className="rounded-lg border border-border/50 p-3 text-center"
              style={{ background: "linear-gradient(135deg, var(--card) 0%, rgba(13,10,10,0.98) 100%)" }}
            >
              <Zap className="w-4 h-4 text-primary mx-auto mb-1" />
              <p className="text-lg font-bold text-foreground">{totalMaxPoints}</p>
              <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-medium">Max Points</p>
            </div>
            <div
              className="rounded-lg border border-border/50 p-3 text-center"
              style={{ background: "linear-gradient(135deg, var(--card) 0%, rgba(13,10,10,0.98) 100%)" }}
            >
              <Trophy className="w-4 h-4 text-gold mx-auto mb-1" />
              <p className="text-lg font-bold text-foreground">--</p>
              <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-medium">Your Rank</p>
            </div>
          </div>

          {/* Scoring legend */}
          <div
            className="flex items-center justify-center gap-4 px-3 py-2 rounded-lg border border-border/30 mb-1"
            style={{ backgroundColor: "var(--secondary)" }}
          >
            <span className="text-[10px] text-muted-foreground font-medium">
              <span className="text-foreground font-bold">+10</span> Winner
            </span>
            <span className="text-border">|</span>
            <span className="text-[10px] text-muted-foreground font-medium">
              <span className="text-foreground font-bold">+5</span> Method
            </span>
            <span className="text-border">|</span>
            <span className="text-[10px] text-muted-foreground font-medium">
              <span className="text-foreground font-bold">+3</span> Round
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-4">
          <Tabs defaultValue="picks" className="gap-0">
            <TabsList className="w-full h-11 bg-secondary/70 border border-border/30 rounded-xl p-1 mb-4">
              <TabsTrigger
                value="picks"
                className="flex-1 text-xs font-bold uppercase tracking-wider data-[state=active]:bg-primary/15 data-[state=active]:text-primary data-[state=active]:border-primary/30 rounded-lg"
              >
                <Target className="w-3.5 h-3.5 mr-1.5" />
                My Picks
              </TabsTrigger>
              <TabsTrigger
                value="leaderboard"
                className="flex-1 text-xs font-bold uppercase tracking-wider data-[state=active]:bg-primary/15 data-[state=active]:text-primary data-[state=active]:border-primary/30 rounded-lg"
              >
                <Trophy className="w-3.5 h-3.5 mr-1.5" />
                Leaderboard
              </TabsTrigger>
            </TabsList>

            <TabsContent value="picks">
              <div className="flex flex-col gap-3" role="list" aria-label="Upcoming fights to predict">
                {predictableFights.map((fight) => {
                  const pred = predictions.find((p) => p.fightId === fight.id) ?? {
                    fightId: fight.id,
                    winner: null,
                    method: null,
                    round: null,
                  }
                  return (
                    <div key={fight.id} role="listitem">
                      <PredictionCard
                        fight={fight}
                        prediction={pred}
                        onUpdate={handleUpdate}
                      />
                    </div>
                  )
                })}
              </div>
            </TabsContent>

            <TabsContent value="leaderboard">
              <Leaderboard users={mockLeaderboard} />
            </TabsContent>
          </Tabs>
        </div>
        <FooterDisclaimer />
      </main>
      <BottomNav active="predict" />
    </div>
  )
}
