"use client"

import { useState } from "react"

const leagues = [
  { id: "ufc", name: "UFC", color: "#C8102E", events: 3, logo: "/logos/ufc.png" },
  { id: "ares", name: "ARES", color: "#FFB800", events: 1, logo: "/logos/ares.png" },
  { id: "ksw", name: "KSW", color: "#00B4D8", events: 2, logo: "/logos/ksw.png" },
  { id: "pfl", name: "PFL", color: "#7B2FF7", events: 1, logo: "/logos/pfl.png" },
  { id: "one", name: "ONE", color: "#FBB03B", events: 2, logo: "/logos/one.png" },
]

export function LeagueBar() {
  const [activeLeague, setActiveLeague] = useState("ufc")

  return (
    <section className="px-4 py-4" aria-label="Active Leagues">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold tracking-wider uppercase text-muted-foreground">
          Active Leagues
        </h2>
        <span className="text-xs text-primary font-medium">View All</span>
      </div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
        {leagues.map((league) => {
          const isActive = activeLeague === league.id
          return (
            <button
              key={league.id}
              onClick={() => setActiveLeague(league.id)}
              className="flex flex-col items-center gap-1.5 flex-shrink-0"
              aria-pressed={isActive}
              aria-label={`${league.name} - ${league.events} active events`}
            >
              <div
                className="relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 overflow-hidden"
                style={{
                  background: isActive
                    ? `linear-gradient(135deg, ${league.color}33, ${league.color}11)`
                    : "var(--secondary)",
                  border: isActive
                    ? `2px solid ${league.color}`
                    : "2px solid transparent",
                  boxShadow: isActive ? `0 0 20px ${league.color}40` : "none",
                }}
              >
                {/* Conteneur du logo avec fond blanc pour uniformité */}
                <div className="w-10 h-10 flex items-center justify-center bg-white rounded-full p-1">
                  <img
                    src={league.logo}
                    alt={league.name}
                    className="w-full h-full object-contain"
                  />
                </div>

                {league.events > 0 && (
                  <span
                    className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center text-foreground"
                    style={{ backgroundColor: league.color }}
                  >
                    {league.events}
                  </span>
                )}
              </div>
              <span
                className="text-[11px] font-semibold tracking-wide transition-colors"
                style={{ color: isActive ? league.color : "var(--muted-foreground)" }}
              >
                {league.name}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}