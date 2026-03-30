"use client"

import { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/mma/header"
import { BottomNav } from "@/components/mma/bottom-nav"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { useI18n } from "@/lib/i18n"
import {
  Heart,
  Bell,
  Trophy,
  TrendingUp,
  CalendarDays,
  Crown,
  ShieldOff,
  Star,
  Users,
  ChevronRight,
  BarChart3,
} from "lucide-react"
import { useUpgrade } from "@/components/mma/upgrade-modal"
import { fighters, calcGlobalPoints } from "@/lib/rankings-data"

// ---------------------------------------------------------------------------
// Props for Supabase / API -- swap mock data with real user data
// ---------------------------------------------------------------------------
interface FollowedFighter {
  id: number
  name: string
  league: string
  leagueColor: string
  record: string
  country: string
  alertEvents: boolean
  alertResults: boolean
  alertRankChanges: boolean
}

const initialFollowed: FollowedFighter[] = [
  { id: 1, name: "Islam Makhachev", league: "UFC", leagueColor: "#C8102E", record: "29-1-0", country: "RUS", alertEvents: true, alertResults: true, alertRankChanges: false },
  { id: 19, name: "Benoit Saint-Denis", league: "ARES", leagueColor: "#FFB800", record: "16-0-0", country: "FRA", alertEvents: true, alertResults: true, alertRankChanges: true },
  { id: 15, name: "Alex Pereira", league: "UFC", leagueColor: "#C8102E", record: "12-2-0", country: "BRA", alertEvents: false, alertResults: true, alertRankChanges: false },
  { id: 3, name: "Ilia Topuria", league: "UFC", leagueColor: "#C8102E", record: "16-0-0", country: "ESP", alertEvents: true, alertResults: false, alertRankChanges: true },
  { id: 14, name: "Tom Aspinall", league: "UFC", leagueColor: "#C8102E", record: "15-3-0", country: "GBR", alertEvents: true, alertResults: true, alertRankChanges: false },
]

function getGlobalRank(fighterId: number): number {
  const sorted = [...fighters].sort((a, b) => calcGlobalPoints(b) - calcGlobalPoints(a))
  return sorted.findIndex((f) => f.id === fighterId) + 1
}

export function ProfileClient() {
  const { t } = useI18n()
  const { openUpgrade } = useUpgrade()
  const [followed, setFollowed] = useState<FollowedFighter[]>(initialFollowed)

  const toggleAlert = (id: number, field: "alertEvents" | "alertResults" | "alertRankChanges") => {
    setFollowed((prev) =>
      prev.map((f) => (f.id === id ? { ...f, [field]: !f[field] } : f))
    )
  }

  const unfollow = (id: number) => {
    setFollowed((prev) => prev.filter((f) => f.id !== id))
  }

  return (
    <div className="min-h-dvh bg-background text-foreground max-w-md mx-auto relative">
      <Header />
      <main className="pb-24">
        {/* User card */}
        <div className="px-4 pt-5 pb-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary font-bold text-lg">
              FL
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-base font-bold text-foreground">FightLabUser</h2>
              <p className="text-xs text-muted-foreground">
                {followed.length} {t("profile.followed").toLowerCase()} &middot; 624 pts
              </p>
            </div>
            <Link
              href="/pro"
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gold/15 border border-gold/30 text-gold text-[10px] font-bold uppercase tracking-wider hover:bg-gold/25 transition-colors"
            >
              <Crown className="w-3 h-3" />
              PRO
            </Link>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="favorites" className="px-4 gap-3">
          <TabsList className="w-full bg-secondary/60 border border-border/40">
            <TabsTrigger value="favorites" className="flex-1 text-xs font-semibold gap-1 data-[state=active]:bg-card data-[state=active]:text-foreground">
              <Heart className="w-3.5 h-3.5" />
              {t("profile.favorites")}
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex-1 text-xs font-semibold gap-1 data-[state=active]:bg-card data-[state=active]:text-foreground">
              <Bell className="w-3.5 h-3.5" />
              {t("profile.settings")}
            </TabsTrigger>
          </TabsList>

          {/* Favorites Tab */}
          <TabsContent value="favorites" className="mt-1">
            <div className="flex flex-col gap-2">
              {followed.length === 0 ? (
                <div className="flex flex-col items-center py-10 text-muted-foreground">
                  <Heart className="w-8 h-8 mb-2 opacity-40" />
                  <p className="text-xs">No followed fighters yet.</p>
                </div>
              ) : (
                followed.map((f) => {
                  const rank = getGlobalRank(f.id)
                  return (
                    <div
                      key={f.id}
                      className="rounded-xl bg-card border border-border/50 p-3 transition-colors hover:border-border"
                    >
                      {/* Fighter row */}
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-xs font-bold text-muted-foreground border border-border/50">
                          #{rank}
                        </div>
                        <div className="flex-1 min-w-0">
                          <Link href={`/fighter/${f.id}`} className="hover:text-primary transition-colors">
                            <p className="text-sm font-bold text-foreground truncate">{f.name}</p>
                          </Link>
                          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                            <span className="inline-flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full" style={{ background: f.leagueColor }} />
                              {f.league}
                            </span>
                            <span>{f.record}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => unfollow(f.id)}
                          className="p-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                          aria-label={`Unfollow ${f.name}`}
                        >
                          <Heart className="w-3.5 h-3.5 fill-current" />
                        </button>
                      </div>

                      {/* Alert toggles */}
                      <div className="flex flex-col gap-2 pl-[52px]">
                        <label className="flex items-center justify-between cursor-pointer" htmlFor={`events-${f.id}`}>
                          <div className="flex items-center gap-2">
                            <CalendarDays className="w-3 h-3 text-muted-foreground" />
                            <span className="text-[10px] text-muted-foreground font-medium">{t("profile.events")}</span>
                          </div>
                          <Switch
                            id={`events-${f.id}`}
                            checked={f.alertEvents}
                            onCheckedChange={() => toggleAlert(f.id, "alertEvents")}
                          />
                        </label>
                        <label className="flex items-center justify-between cursor-pointer" htmlFor={`results-${f.id}`}>
                          <div className="flex items-center gap-2">
                            <Trophy className="w-3 h-3 text-muted-foreground" />
                            <span className="text-[10px] text-muted-foreground font-medium">{t("profile.results")}</span>
                          </div>
                          <Switch
                            id={`results-${f.id}`}
                            checked={f.alertResults}
                            onCheckedChange={() => toggleAlert(f.id, "alertResults")}
                          />
                        </label>
                        <label className="flex items-center justify-between cursor-pointer" htmlFor={`rank-${f.id}`}>
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-3 h-3 text-muted-foreground" />
                            <span className="text-[10px] text-muted-foreground font-medium">{t("profile.rankChanges")}</span>
                          </div>
                          <Switch
                            id={`rank-${f.id}`}
                            checked={f.alertRankChanges}
                            onCheckedChange={() => toggleAlert(f.id, "alertRankChanges")}
                          />
                        </label>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="mt-1">
            <div className="flex flex-col gap-2">
              {/* Premium upsell */}
              <div className="rounded-xl bg-gradient-to-br from-gold/10 to-primary/5 border border-gold/25 p-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full -translate-y-8 translate-x-8 blur-xl" />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-2">
                    <Crown className="w-4 h-4 text-gold" />
                    <h3 className="text-sm font-bold text-gold">{t("profile.premium")}</h3>
                  </div>
                  <p className="text-[10px] text-muted-foreground leading-relaxed mb-3">
                    {t("profile.premiumDesc")}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {[
                      { icon: ShieldOff, label: t("profile.noAds") },
                      { icon: Users, label: "Private Leaderboards" },
                      { icon: Star, label: "AI Predictions" },
                      { icon: BarChart3, label: "Fighter Analyses" },
                    ].map((item) => (
                      <span
                        key={item.label}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold/10 text-gold text-[9px] font-semibold"
                      >
                        <item.icon className="w-2.5 h-2.5" />
                        {item.label}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => openUpgrade("Premium Features")}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-gold/20 border border-gold/30 text-gold text-xs font-bold hover:bg-gold/30 transition-colors"
                  >
                    Upgrade to PRO
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Settings links */}
              <div className="rounded-xl bg-card border border-border/50 divide-y divide-border/30">
                {[
                  { label: "Push Notifications", desc: "Manage global alert preferences" },
                  { label: "Account", desc: "Email, password, linked accounts" },
                  { label: "Privacy", desc: "Data sharing, profile visibility" },
                  { label: "About MMA Fight Lab", desc: "v1.0.0 - BALLDONTLIE API" },
                ].map((item) => (
                  <button
                    key={item.label}
                    className="flex items-center justify-between w-full px-4 py-3 text-left hover:bg-secondary/30 transition-colors"
                  >
                    <div>
                      <p className="text-xs font-semibold text-foreground">{item.label}</p>
                      <p className="text-[10px] text-muted-foreground">{item.desc}</p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
      <BottomNav active="profile" />
    </div>
  )
}
