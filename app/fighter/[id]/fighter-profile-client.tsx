"use client"

import { lazy, Suspense } from "react"
import type { FighterProfile } from "@/lib/fighter-profiles"
import { ProfileHero } from "@/components/mma/profile-hero"
import { LabGrade } from "@/components/mma/lab-grade"
import { ProfileStatsCards } from "@/components/mma/profile-stats-cards"
import { MomentumChart } from "@/components/mma/momentum-chart"
import { ProfileRadar } from "@/components/mma/profile-radar"
import { ExpertAnalysis } from "@/components/mma/expert-analysis"
import { FightHistoryTimeline } from "@/components/mma/fight-history-timeline"
import { SimulatorButton } from "@/components/mma/simulator-button"
import { FooterDisclaimer } from "@/components/mma/footer-disclaimer"
import { BottomNav } from "@/components/mma/bottom-nav"

/* Lazy-load heavier chart sections for performance */
const FinishRateChart = lazy(() =>
  import("@/components/mma/finish-rate-chart").then((m) => ({ default: m.FinishRateChart }))
)
const PerformanceBars = lazy(() =>
  import("@/components/mma/performance-bars").then((m) => ({ default: m.PerformanceBars }))
)
const FinishHeatmap = lazy(() =>
  import("@/components/mma/finish-heatmap").then((m) => ({ default: m.FinishHeatmap }))
)

function ChartFallback() {
  return (
    <div className="mx-4 h-48 rounded-xl border border-border/50 bg-card animate-pulse flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

interface FighterProfileClientProps {
  fighter: FighterProfile
}

export function FighterProfileClient({ fighter }: FighterProfileClientProps) {
  return (
    <div className="min-h-dvh bg-background text-foreground max-w-md mx-auto relative">
      {/* 1. Hero with photo, record, and VS Compare button */}
      <ProfileHero fighter={fighter} />

      <main className="pb-28 space-y-6">
        {/* 2. Lab Grade (A+ to F composite score) */}
        <LabGrade fighter={fighter} />

        {/* 3. Key stats (reach, stance, age) */}
        <ProfileStatsCards fighter={fighter} />

        {/* 4. Momentum Chart (wins/losses over time) */}
        <MomentumChart fighter={fighter} />

        {/* 5. Skill Radar (Striking, Grappling, Cardio) */}
        <ProfileRadar fighter={fighter} />

        {/* 6. Finish Rate breakdown (lazy-loaded chart) */}
        <Suspense fallback={<ChartFallback />}>
          <FinishRateChart fighter={fighter} />
        </Suspense>

        {/* 7. Performance Metrics (lazy-loaded) */}
        <Suspense fallback={<ChartFallback />}>
          <PerformanceBars fighter={fighter} />
        </Suspense>

        {/* 8. Finish Heatmap (lazy-loaded) */}
        <Suspense fallback={<ChartFallback />}>
          <FinishHeatmap
            history={fighter.fightHistory}
            totalWins={fighter.record.wins}
          />
        </Suspense>

        {/* 9. Expert Analysis (generated text blocks) */}
        <ExpertAnalysis fighter={fighter} />

        {/* 10. Fight History Timeline */}
        <FightHistoryTimeline history={fighter.fightHistory.slice(0, 10)} />

        {/* 11. Simulator CTA */}
        <SimulatorButton fighterName={fighter.name} />

        {/* Footer */}
        <FooterDisclaimer />
      </main>
      <BottomNav />
    </div>
  )
}
