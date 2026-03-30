"use client"

import { useState } from "react"
import { Crown, Check, Sparkles, Zap, Brain, MapPin, BarChart3, Lock } from "lucide-react"
import { useUpgrade } from "@/components/mma/upgrade-modal"

interface PlanFeature {
  text: string
  icon: React.ElementType
  proOnly?: boolean
}

const features: PlanFeature[] = [
  { text: "AI Fight Predictions", icon: Brain, proOnly: true },
  { text: "Real-Time Odds Comparison", icon: BarChart3, proOnly: true },
  { text: "Club Finder & Gym Map", icon: MapPin, proOnly: true },
  { text: "Fight Lab Simulator", icon: Zap, proOnly: true },
  { text: "Advanced Fighter Analytics", icon: Sparkles, proOnly: true },
  { text: "Basic Rankings & Stats", icon: BarChart3 },
  { text: "Live Fight Companion", icon: Zap },
]

export function SubscriptionTiers() {
  const { openUpgrade } = useUpgrade()
  const [isYearly, setIsYearly] = useState(true)

  const monthlyPrice = 9.99
  const yearlyPrice = 79.99
  const yearlyMonthly = (yearlyPrice / 12).toFixed(2)
  const savingsPercent = Math.round((1 - yearlyPrice / (monthlyPrice * 12)) * 100)

  const currentPrice = isYearly ? yearlyPrice : monthlyPrice
  const period = isYearly ? "/year" : "/month"

  return (
    <section className="px-4" aria-label="Subscription Plans">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Crown className="w-4 h-4 text-gold" />
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Unlock Full Access
          </h2>
        </div>
      </div>

      <div
        className="rounded-xl overflow-hidden"
        style={{
          border: "1px solid rgba(212,175,55,0.3)",
          boxShadow: "0 0 40px rgba(212,175,55,0.08), 0 0 80px rgba(212,175,55,0.03)",
        }}
      >
        {/* Gold gradient header */}
        <div
          className="relative px-4 py-5 overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(212,175,55,0.12) 0%, rgba(212,175,55,0.04) 50%, rgba(212,175,55,0.08) 100%)",
          }}
        >
          {/* Decorative background elements */}
          <div
            className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-20"
            style={{
              background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)",
              transform: "translate(30%, -40%)",
            }}
          />

          <div className="relative">
            <div className="flex items-center gap-2 mb-1">
              <Crown className="w-5 h-5 text-gold" />
              <h3 className="text-lg font-bold text-foreground uppercase tracking-wide">
                Fight Lab Pro
              </h3>
            </div>
            <p className="text-xs text-muted-foreground">
              Everything you need to dominate your fight analysis
            </p>

            {/* Billing toggle */}
            <div className="flex items-center gap-3 mt-4">
              <button
                onClick={() => setIsYearly(false)}
                className={`text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg transition-all ${
                  !isYearly
                    ? "bg-gold/20 text-gold border border-gold/30"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsYearly(true)}
                className={`text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg transition-all relative ${
                  isYearly
                    ? "bg-gold/20 text-gold border border-gold/30"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Yearly
                {isYearly && (
                  <span className="absolute -top-2 -right-2 text-[8px] font-bold px-1.5 py-0.5 rounded-full bg-[#22c55e] text-background">
                    -{savingsPercent}%
                  </span>
                )}
              </button>
            </div>

            {/* Price display */}
            <div className="mt-4 flex items-end gap-1">
              <span className="text-3xl font-bold text-gold">${currentPrice}</span>
              <span className="text-xs text-muted-foreground mb-1">{period}</span>
            </div>
            {isYearly && (
              <p className="text-[10px] text-muted-foreground mt-0.5">
                That&apos;s just <span className="text-gold font-semibold">${yearlyMonthly}/month</span>
              </p>
            )}
          </div>
        </div>

        {/* Features list */}
        <div className="bg-card px-4 py-4">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-3">
            What&apos;s Included
          </h4>
          <div className="space-y-2.5">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <div key={feature.text} className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 ${
                      feature.proOnly
                        ? "bg-gold/10 border border-gold/20"
                        : "bg-secondary border border-border/30"
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 ${
                        feature.proOnly ? "text-gold" : "text-muted-foreground"
                      }`}
                    />
                  </div>
                  <span className="text-xs text-foreground font-medium flex-1">
                    {feature.text}
                  </span>
                  {feature.proOnly ? (
                    <span className="text-[8px] font-bold uppercase tracking-wider text-gold bg-gold/10 border border-gold/20 px-1.5 py-0.5 rounded">
                      Pro
                    </span>
                  ) : (
                    <Check className="w-3.5 h-3.5 text-[#22c55e]" />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* CTA Button */}
        <div className="px-4 pb-5 bg-card">
          <button
            onClick={() => openUpgrade("Pro Access")}
            className="w-full relative group overflow-hidden rounded-xl py-3.5 font-bold text-sm uppercase tracking-wider text-background transition-all duration-300 active:scale-[0.98]"
            style={{
              background: "linear-gradient(135deg, #D4AF37 0%, #F5D060 30%, #D4AF37 60%, #AA8B2F 100%)",
              boxShadow: "0 4px 20px rgba(212,175,55,0.35), 0 0 40px rgba(212,175,55,0.15)",
            }}
          >
            {/* Shimmer effect */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)",
                animation: "shimmer 2s infinite",
              }}
            />
            <div className="relative flex items-center justify-center gap-2">
              <Crown className="w-4 h-4" />
              <span>Unlock Pro Access</span>
              <Lock className="w-3.5 h-3.5" />
            </div>
          </button>
          <p className="text-center text-[10px] text-muted-foreground mt-2.5">
            7-day free trial. Cancel anytime.
          </p>
        </div>
      </div>
    </section>
  )
}
