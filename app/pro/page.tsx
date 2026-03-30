"use client"

import Link from "next/link"
import { BarChart3, ChevronRight } from "lucide-react"
import { ProHeader } from "@/components/mma/pro/pro-header"
import { AIFightPredictor } from "@/components/mma/pro/ai-fight-predictor"
import { OddsComparison } from "@/components/mma/pro/odds-comparison"
import { ClubFinder } from "@/components/mma/pro/club-finder"
import { SubscriptionTiers } from "@/components/mma/pro/subscription-tiers"
import { FooterDisclaimer } from "@/components/mma/footer-disclaimer"
import { BottomNav } from "@/components/mma/bottom-nav"

export default function ProAnalyticsPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground max-w-md mx-auto relative">
      <ProHeader />

      <main className="pb-24 space-y-6 pt-4">
        {/* Analyses CTA */}
        <div className="px-4">
          <Link
            href="/analyses"
            className="flex items-center gap-3 rounded-xl border border-gold/25 bg-gradient-to-r from-gold/8 to-primary/5 p-3 hover:border-gold/40 transition-colors"
          >
            <div className="w-9 h-9 rounded-lg bg-gold/15 border border-gold/30 flex items-center justify-center shrink-0">
              <BarChart3 className="w-5 h-5 text-gold" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-foreground">Fighter Analyses</p>
              <p className="text-[10px] text-muted-foreground">Comparisons, trends, and betting odds</p>
            </div>
            <ChevronRight className="w-4 h-4 text-gold shrink-0" />
          </Link>
        </div>

        {/* Section 1: AI Fight Predictor */}
        <AIFightPredictor />

        {/* Divider */}
        <div className="px-4">
          <div
            className="h-px"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.2), transparent)",
            }}
          />
        </div>

        {/* Section 2: Odds Comparison */}
        <OddsComparison />

        {/* Divider */}
        <div className="px-4">
          <div
            className="h-px"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.2), transparent)",
            }}
          />
        </div>

        {/* Section 3: Club Finder */}
        <ClubFinder />

        {/* Divider */}
        <div className="px-4">
          <div
            className="h-px"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.2), transparent)",
            }}
          />
        </div>

        {/* Section 4: Subscription Tiers */}
        <SubscriptionTiers />

        <FooterDisclaimer />
      </main>

      <BottomNav />
    </div>
  )
}
