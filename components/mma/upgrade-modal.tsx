"use client"

import { useState, createContext, useContext, useCallback, type ReactNode } from "react"
import { useI18n } from "@/lib/i18n"
import {
  Crown,
  Brain,
  BarChart3,
  TrendingUp,
  ShieldOff,
  Users,
  Newspaper,
  Lock,
  X,
  CreditCard,
} from "lucide-react"

// ---------------------------------------------------------------------------
// Context so any component can trigger the upgrade modal
// ---------------------------------------------------------------------------
interface UpgradeCtx {
  /** Whether the current user has a Pro subscription (from Supabase auth / subscriptions) */
  isPro: boolean
  /** Open the upgrade modal with an optional feature label */
  openUpgrade: (feature?: string) => void
}

const UpgradeContext = createContext<UpgradeCtx>({
  isPro: false,
  openUpgrade: () => {},
})

export function useUpgrade() {
  return useContext(UpgradeContext)
}

// ---------------------------------------------------------------------------
// Provider wraps the app – swap `isPro` with real Supabase auth logic
// ---------------------------------------------------------------------------
export function UpgradeProvider({
  children,
  isPro = false,
}: {
  children: ReactNode
  isPro?: boolean
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [featureLabel, setFeatureLabel] = useState<string | undefined>()

  const openUpgrade = useCallback((feature?: string) => {
    setFeatureLabel(feature)
    setIsOpen(true)
  }, [])

  return (
    <UpgradeContext.Provider value={{ isPro, openUpgrade }}>
      {children}
      {isOpen && (
        <UpgradeModal
          feature={featureLabel}
          onClose={() => setIsOpen(false)}
        />
      )}
    </UpgradeContext.Provider>
  )
}

// ---------------------------------------------------------------------------
// The modal itself
// ---------------------------------------------------------------------------
function UpgradeModal({
  feature,
  onClose,
}: {
  feature?: string
  onClose: () => void
}) {
  const { t } = useI18n()
  const [processing, setProcessing] = useState(false)

  const features = [
    { icon: Brain, key: "upgrade.aiPredictions" },
    { icon: BarChart3, key: "upgrade.analytics" },
    { icon: TrendingUp, key: "upgrade.odds" },
    { icon: ShieldOff, key: "upgrade.noAds" },
    { icon: Users, key: "upgrade.privateLeaderboards" },
    { icon: Newspaper, key: "upgrade.frNews" },
  ]

  const handleStripe = () => {
    setProcessing(true)
    // Stripe Checkout placeholder — replace with:
    // const { url } = await fetch("/api/stripe/checkout", { method: "POST" }).then(r => r.json())
    // window.location.href = url
    setTimeout(() => {
      setProcessing(false)
      alert("Stripe Checkout placeholder: integrate with /api/stripe/checkout")
    }, 1200)
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t("upgrade.title")}
        className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-[101] max-w-md mx-auto rounded-2xl overflow-hidden border border-gold/30 animate-in zoom-in-95 fade-in duration-200"
        style={{
          background: "var(--card)",
          boxShadow: "0 0 60px rgba(212,175,55,0.12), 0 0 120px rgba(212,175,55,0.04)",
        }}
      >
        {/* Gold top bar */}
        <div
          className="h-1 w-full"
          style={{
            background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
          }}
        />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-secondary/80 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors z-10"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Content */}
        <div className="p-5 pt-4">
          {/* Header */}
          <div className="flex items-center gap-2 mb-1">
            <Crown className="w-5 h-5 text-gold" />
            <h2 className="text-lg font-bold text-foreground uppercase tracking-wide">
              {t("upgrade.title")}
            </h2>
          </div>
          <p className="text-xs text-muted-foreground mb-1">
            {t("upgrade.subtitle")}
          </p>

          {/* Feature trigger hint */}
          {feature && (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20 mb-3 mt-1">
              <Lock className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
                {feature}
              </span>
            </div>
          )}

          {/* Features list */}
          <div className="grid grid-cols-1 gap-2 my-4">
            {features.map((f) => {
              const Icon = f.icon
              return (
                <div key={f.key} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                    <Icon className="w-3.5 h-3.5 text-gold" />
                  </div>
                  <span className="text-xs font-medium text-foreground">
                    {t(f.key)}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Price */}
          <div className="flex items-end gap-1 mb-4">
            <span className="text-2xl font-bold text-gold">{t("upgrade.price")}</span>
          </div>

          {/* Stripe CTA */}
          <button
            onClick={handleStripe}
            disabled={processing}
            className="w-full relative group overflow-hidden rounded-xl py-3 font-bold text-sm uppercase tracking-wider text-background transition-all duration-300 active:scale-[0.98] disabled:opacity-70"
            style={{
              background: "linear-gradient(135deg, #D4AF37 0%, #F5D060 30%, #D4AF37 60%, #AA8B2F 100%)",
              boxShadow: "0 4px 20px rgba(212,175,55,0.35), 0 0 40px rgba(212,175,55,0.15)",
            }}
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)",
                animation: "shimmer 2s infinite",
              }}
            />
            <div className="relative flex items-center justify-center gap-2">
              <CreditCard className="w-4 h-4" />
              <span>{processing ? "Processing..." : t("upgrade.cta")}</span>
            </div>
          </button>
          <p className="text-center text-[10px] text-muted-foreground mt-2">
            {t("upgrade.trial")}
          </p>
        </div>
      </div>
    </>
  )
}
