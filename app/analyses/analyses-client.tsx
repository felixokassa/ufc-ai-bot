"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/mma/header"
import { BottomNav } from "@/components/mma/bottom-nav"
import { FighterComparison } from "@/components/mma/analyses/fighter-comparison"
import { WinTrendsChart } from "@/components/mma/analyses/win-trends-chart"
import { BettingOddsPanel } from "@/components/mma/analyses/betting-odds-panel"
import { useUpgrade } from "@/components/mma/upgrade-modal"
import { useI18n } from "@/lib/i18n"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  BarChart3,
  TrendingUp,
  DollarSign,
  Lock,
  Crown,
} from "lucide-react"
import { fighters } from "@/lib/rankings-data"

export function AnalysesClient() {
  const { t } = useI18n()
  const { isPro, openUpgrade } = useUpgrade()
  const [fighterA, setFighterA] = useState(fighters[0])
  const [fighterB, setFighterB] = useState(fighters[2])

  const fighterOptions = useMemo(
    () => fighters.map((f) => ({ id: f.id, name: f.name, league: f.league })),
    []
  )

  return (
    <div className="min-h-dvh bg-background text-foreground max-w-md mx-auto relative">
      <Header />
      <main className="pb-24">
        {/* Page title */}
        <div className="px-4 pt-4 pb-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-9 h-9 rounded-lg bg-gold/15 border border-gold/30 flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-gold" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-wider uppercase text-foreground leading-none">
                  {t("analyses.title")}
                </h1>
                <span
                  className="flex items-center gap-1 text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                  style={{
                    color: "var(--gold)",
                    background: "linear-gradient(135deg, rgba(212,175,55,0.15), rgba(212,175,55,0.05))",
                    border: "1px solid rgba(212,175,55,0.3)",
                  }}
                >
                  <Crown className="w-2.5 h-2.5" />
                  Pro
                </span>
              </div>
              <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-muted-foreground">
                Premium Exclusives
              </p>
            </div>
          </div>
        </div>

        {/* Premium gate overlay for non-pro */}
        {!isPro && (
          <div className="mx-4 mb-3 rounded-lg bg-gradient-to-r from-gold/8 to-primary/5 border border-gold/20 px-3 py-2.5 flex items-center gap-3">
            <Lock className="w-4 h-4 text-gold shrink-0" />
            <p className="flex-1 text-[10px] text-muted-foreground leading-snug">
              {t("upgrade.subtitle")}
            </p>
            <button
              onClick={() => openUpgrade(t("analyses.title"))}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gold/20 border border-gold/30 text-gold text-[9px] font-bold uppercase tracking-wider shrink-0 hover:bg-gold/30 transition-colors"
            >
              <Crown className="w-2.5 h-2.5" />
              Upgrade
            </button>
          </div>
        )}

        {/* Fighter selectors */}
        <div className="px-4 mb-3">
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="text-[9px] uppercase tracking-wider text-muted-foreground font-semibold mb-1 block">
                Fighter A
              </label>
              <select
                value={fighterA.id}
                onChange={(e) => {
                  const f = fighters.find((x) => x.id === Number(e.target.value))
                  if (f) setFighterA(f)
                }}
                className="w-full rounded-lg bg-secondary border border-border/50 text-xs font-semibold text-foreground px-3 py-2 appearance-none outline-none focus:ring-1 focus:ring-primary/50"
              >
                {fighterOptions.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name} ({f.league})
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end pb-2">
              <span className="text-xs font-bold text-primary">VS</span>
            </div>
            <div className="flex-1">
              <label className="text-[9px] uppercase tracking-wider text-muted-foreground font-semibold mb-1 block">
                Fighter B
              </label>
              <select
                value={fighterB.id}
                onChange={(e) => {
                  const f = fighters.find((x) => x.id === Number(e.target.value))
                  if (f) setFighterB(f)
                }}
                className="w-full rounded-lg bg-secondary border border-border/50 text-xs font-semibold text-foreground px-3 py-2 appearance-none outline-none focus:ring-1 focus:ring-primary/50"
              >
                {fighterOptions.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name} ({f.league})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-4">
          <Tabs defaultValue="comparison" className="gap-0">
            <TabsList className="w-full h-11 bg-secondary/70 border border-border/30 rounded-xl p-1 mb-4">
              <TabsTrigger
                value="comparison"
                className="flex-1 text-[10px] font-bold uppercase tracking-wider data-[state=active]:bg-gold/10 data-[state=active]:text-gold data-[state=active]:border-gold/20 rounded-lg"
              >
                <BarChart3 className="w-3 h-3 mr-1" />
                Compare
              </TabsTrigger>
              <TabsTrigger
                value="trends"
                className="flex-1 text-[10px] font-bold uppercase tracking-wider data-[state=active]:bg-gold/10 data-[state=active]:text-gold data-[state=active]:border-gold/20 rounded-lg"
              >
                <TrendingUp className="w-3 h-3 mr-1" />
                Trends
              </TabsTrigger>
              <TabsTrigger
                value="odds"
                className="flex-1 text-[10px] font-bold uppercase tracking-wider data-[state=active]:bg-gold/10 data-[state=active]:text-gold data-[state=active]:border-gold/20 rounded-lg"
              >
                <DollarSign className="w-3 h-3 mr-1" />
                Odds
              </TabsTrigger>
            </TabsList>

            <TabsContent value="comparison">
              <FighterComparison fighterA={fighterA} fighterB={fighterB} />
            </TabsContent>

            <TabsContent value="trends">
              <WinTrendsChart fighterA={fighterA} fighterB={fighterB} />
            </TabsContent>

            <TabsContent value="odds">
              <BettingOddsPanel fighterA={fighterA} fighterB={fighterB} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <BottomNav />
    </div>
  )
}
