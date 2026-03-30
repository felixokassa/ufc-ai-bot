"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Share2, Crown, Bell, BellOff, Swords } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { FighterProfile } from "@/lib/fighter-profiles"
import { getFlag } from "@/lib/fighter-profiles"
import { fighters, calcGlobalPoints } from "@/lib/rankings-data"
import { CompareModal } from "./compare-modal"

interface ProfileHeroProps {
  fighter: FighterProfile
}

export function ProfileHero({ fighter }: ProfileHeroProps) {
  const [following, setFollowing] = useState(false)

  const initials = fighter.name
    .split(" ")
    .map((n) => n[0])
    .join("")

  // Calculate global rank
  const globalRank = useMemo(() => {
    const sorted = [...fighters]
      .map((f) => ({ id: f.id, pts: calcGlobalPoints(f) }))
      .sort((a, b) => b.pts - a.pts)
    const idx = sorted.findIndex((f) => f.id === fighter.id)
    return idx >= 0 ? idx + 1 : null
  }, [fighter.id])

  const globalPts = calcGlobalPoints(fighter)

  return (
    <section className="relative w-full" aria-label="Fighter hero">
      {/* Background image with overlay */}
      <div className="relative h-72 overflow-hidden">
        <Image
          src="/images/fighter-silhouette.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background" />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${fighter.leagueColor}15 0%, transparent 60%)`,
          }}
        />

        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 py-3 z-10">
          <Link
            href="/rankings"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-background/40 backdrop-blur-md text-foreground hover:bg-background/60 transition-colors"
            aria-label="Back to rankings"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <button
            className="w-9 h-9 flex items-center justify-center rounded-full bg-background/40 backdrop-blur-md text-foreground hover:bg-background/60 transition-colors"
            aria-label="Share profile"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        {/* Fighter avatar */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-10">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center border-4 bg-card"
            style={{
              borderColor: fighter.leagueColor,
              boxShadow: `0 0 30px ${fighter.leagueColor}40`,
            }}
            role="img"
            aria-label={`${fighter.name} photo placeholder`}
          >
            <span className="text-2xl font-bold text-foreground">{initials}</span>
          </div>
          {fighter.beltHolder && (
            <div
              className="absolute -top-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center bg-gold border-2 border-background"
              style={{ boxShadow: "0 0 12px var(--gold-glow)" }}
              aria-label="Champion"
            >
              <Crown className="w-4 h-4 text-background" />
            </div>
          )}
        </div>
      </div>

      {/* Fighter info */}
      <div className="pt-14 pb-2 px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-1">
          <span className="text-lg" role="img" aria-label={fighter.country}>
            {getFlag(fighter.country)}
          </span>
          <h1 className="text-2xl font-bold uppercase tracking-wide text-foreground text-balance">
            {fighter.name}
          </h1>
        </div>
        <p className="text-sm text-muted-foreground italic mb-2">
          &quot;{fighter.nickname}&quot;
        </p>

        {/* Tags */}
        <div className="flex items-center justify-center gap-2 flex-wrap">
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
          {fighter.beltHolder && fighter.beltTitle && (
            <Badge
              className="text-[10px] font-bold border-transparent bg-gold/15 text-gold"
              style={{ borderColor: "var(--gold-glow)" }}
            >
              <Crown className="w-3 h-3 mr-0.5" />
              Champion
            </Badge>
          )}
        </div>

        {fighter.beltHolder && fighter.beltTitle && (
          <p className="text-xs text-gold font-semibold mt-2">{fighter.beltTitle}</p>
        )}

        {/* Record + Global Rank row */}
        <div className="mt-4 flex items-center justify-center gap-6">
          <div>
            <div className="flex items-center justify-center gap-1">
              <span className="text-3xl font-bold text-foreground tracking-tight">
                {fighter.record.wins}
              </span>
              <span className="text-xl text-muted-foreground font-medium">-</span>
              <span className="text-3xl font-bold text-foreground tracking-tight">
                {fighter.record.losses}
              </span>
              <span className="text-xl text-muted-foreground font-medium">-</span>
              <span className="text-3xl font-bold text-foreground tracking-tight">
                {fighter.record.draws}
              </span>
            </div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-[0.3em] font-medium">
              Win - Loss - Draw
            </p>
          </div>

          {/* Divider */}
          <div className="w-px h-12 bg-border/50" aria-hidden="true" />

          {/* Global rank */}
          <div className="text-center" aria-label={`Global rank ${globalRank}, ${globalPts} points`}>
            <span className="text-3xl font-bold text-primary tracking-tight">
              #{globalRank ?? "-"}
            </span>
            <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-medium">
              Global Rank
            </p>
            <p className="text-[10px] text-primary font-bold">{globalPts} pts</p>
          </div>
        </div>

        {/* Action buttons: Follow + Compare */}
        <div className="flex items-center justify-center gap-3 mt-5">
          <button
            onClick={() => setFollowing((p) => !p)}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
              following
                ? "bg-primary/15 text-primary border border-primary/30"
                : "bg-primary text-primary-foreground"
            }`}
            aria-label={following ? "Unfollow fighter alerts" : "Follow fighter for alerts"}
            aria-pressed={following}
          >
            {following ? (
              <>
                <BellOff className="w-3.5 h-3.5" />
                Following
              </>
            ) : (
              <>
                <Bell className="w-3.5 h-3.5" />
                Follow
              </>
            )}
          </button>

          <CompareModal fighter={fighter}>
            <button
              className="flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-secondary text-secondary-foreground border border-border/50 hover:bg-secondary/80 transition-colors"
              aria-label="Compare this fighter with another"
            >
              <Swords className="w-3.5 h-3.5" />
              Compare
            </button>
          </CompareModal>
        </div>
      </div>
    </section>
  )
}
