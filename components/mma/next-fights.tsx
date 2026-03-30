"use client"

import { useEffect, useState, useCallback } from "react"
import { Calendar, MapPin, ChevronRight } from "lucide-react"

interface Fight {
  id: number
  league: string
  leagueColor: string
  event: string
  date: string
  location: string
  fighterA: { name: string; record: string; country: string }
  fighterB: { name: string; record: string; country: string }
  weightClass: string
  isTitle: boolean
}

const upcomingFights: Fight[] = [
  {
    id: 1,
    league: "KSW",
    leagueColor: "#00B4D8",
    event: "KSW 116",
    date: "2026-03-14T19:00:00Z",
    location: "Arena Gorzów, Pologne",
    fighterA: { name: "A. Bartosiński", record: "15-0-0", country: "POL" },
    fighterB: { name: "M. Fleminas", record: "13-4-0", country: "LTU" },
    weightClass: "Welterweight Title",
    isTitle: true,
  },
  {
    id: 2,
    league: "PFL",
    leagueColor: "#0052FF",
    event: "PFL Madrid",
    date: "2026-03-20T19:30:00Z",
    location: "Palacio Vistalegre, Espagne",
    fighterA: { name: "C. van Steenis", record: "15-3-0", country: "NED" },
    fighterB: { name: "F. Edwards", record: "13-3-0", country: "GBR" },
    weightClass: "Middleweight",
    isTitle: false,
  },
  {
    id: 3,
    league: "UFC",
    leagueColor: "#C8102E",
    event: "UFC Vegas 115",
    date: "2026-04-04T22:00:00Z",
    location: "Apex, Las Vegas",
    fighterA: { name: "R. Moicano", record: "20-5-1", country: "BRA" },
    fighterB: { name: "C. Duncan", record: "11-2-0", country: "SCO" },
    weightClass: "Lightweight",
    isTitle: false,
  },
  {
    id: 4,
    league: "ARES",
    leagueColor: "#FFB800",
    event: "ARES 40",
    date: "2026-04-10T19:30:00Z",
    location: "Adidas Arena, Paris",
    fighterA: { name: "A. Begai", record: "6-1-0", country: "FRA" },
    fighterB: { name: "M. Diakhate", record: "5-2-0", country: "SEN" },
    weightClass: "Heavyweight",
    isTitle: false,
  },
  {
    id: 5,
    league: "UFC",
    leagueColor: "#C8102E",
    event: "UFC 327",
    date: "2026-04-11T23:00:00Z",
    location: "États-Unis (Ville TBC)",
    fighterA: { name: "J. Prochazka", record: "30-5-1", country: "CZE" },
    fighterB: { name: "C. Ulberg", record: "10-1-0", country: "NZL" },
    weightClass: "Light Heavyweight",
    isTitle: false,
  },
  {
    id: 6,
    league: "KSW",
    leagueColor: "#00B4D8",
    event: "KSW 117",
    date: "2026-04-18T19:00:00Z",
    location: "Arena COS Torwar, Varsovie",
    fighterA: { name: "P. Pawlak", record: "23-4-1", country: "POL" },
    fighterB: { name: "M. Khalidov", record: "37-9-2", country: "POL" },
    weightClass: "Middleweight Title",
    isTitle: true,
  }
]

// ... (Le reste du code reste inchangé, incluant FightCard et NextFights)

function getCountdown(dateStr: string) {
  const now = new Date().getTime()
  const target = new Date(dateStr).getTime()
  const diff = target - now
  if (diff <= 0) return { days: 0, hours: 0, mins: 0 }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  return { days, hours, mins }
}

function formatFightDate(dateStr: string) {
  const d = new Date(dateStr)
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}`
}

function FightCard({ fight }: { fight: Fight }) {
  const [countdown, setCountdown] = useState(() => getCountdown(fight.date))
  const [mounted, setMounted] = useState(false)

  const updateCountdown = useCallback(() => {
    setCountdown(getCountdown(fight.date))
  }, [fight.date])

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(updateCountdown, 60000)
    return () => clearInterval(interval)
  }, [updateCountdown])

  return (
    <article
      className="relative rounded-xl overflow-hidden border border-border/50 transition-all duration-300 hover:border-border active:scale-[0.98]"
      style={{
        background: "linear-gradient(135deg, var(--card) 0%, rgba(13,10,10,0.98) 100%)",
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.03)`,
      }}
    >
      <div
        className="absolute top-0 left-0 w-1 h-full rounded-l-xl"
        style={{ backgroundColor: fight.leagueColor }}
      />
      <div className="p-4 pl-5">
        {/* Top row */}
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
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </div>

        {/* Fighters matchup */}
        <div className="flex items-center gap-3 mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border text-foreground"
                style={{ borderColor: `${fight.leagueColor}50`, backgroundColor: `${fight.leagueColor}10` }}
              >
                {fight.fighterA.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">{fight.fighterA.name}</p>
                <p className="text-[10px] text-muted-foreground">{fight.fighterA.country} &middot; {fight.fighterA.record}</p>
              </div>
            </div>
          </div>
          <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">VS</span>
          <div className="flex-1">
            <div className="flex items-center gap-2 justify-end">
              <div className="text-right">
                <p className="text-sm font-bold text-foreground">{fight.fighterB.name}</p>
                <p className="text-[10px] text-muted-foreground">{fight.fighterB.record} &middot; {fight.fighterB.country}</p>
              </div>
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border text-foreground"
                style={{ borderColor: `${fight.leagueColor}50`, backgroundColor: `${fight.leagueColor}10` }}
              >
                {fight.fighterB.name.charAt(0)}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex items-center justify-between pt-3 border-t border-border/50">
          <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatFightDate(fight.date)}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span className="truncate max-w-[120px]">{fight.location}</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-secondary text-[10px] font-bold text-foreground">
              <span>{mounted ? countdown.days : "--"}</span>
              <span className="text-muted-foreground font-normal">d</span>
            </div>
            <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-secondary text-[10px] font-bold text-foreground">
              <span>{mounted ? countdown.hours : "--"}</span>
              <span className="text-muted-foreground font-normal">h</span>
            </div>
            <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-secondary text-[10px] font-bold text-foreground">
              <span>{mounted ? countdown.mins : "--"}</span>
              <span className="text-muted-foreground font-normal">m</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export function NextFights() {
  return (
    <section className="px-4 py-4" aria-label="Upcoming Fights">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold tracking-wider uppercase text-muted-foreground">
          Next Fights
        </h2>
        <span className="text-xs text-primary font-medium">See Schedule</span>
      </div>
      <div className="flex flex-col gap-3">
        {upcomingFights.map((fight) => (
          <FightCard key={fight.id} fight={fight} />
        ))}
      </div>
    </section>
  )
}
