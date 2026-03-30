"use client"

import { useState } from "react"
import { MapPin, Star, Navigation, Clock, ChevronRight, Search } from "lucide-react"

interface Gym {
  id: number
  name: string
  address: string
  distance: string
  rating: number
  reviews: number
  specialties: string[]
  hours: string
  lat: number
  lng: number
  color: string
}

const gyms: Gym[] = [
  { id: 1, name: "Tiger Muay Thai Academy", address: "142 Main St, Downtown", distance: "0.8 mi", rating: 4.9, reviews: 312, specialties: ["Muay Thai", "MMA", "BJJ"], hours: "6AM - 10PM", lat: 40.7128, lng: -74.006, color: "#C8102E" },
  { id: 2, name: "Gracie Barra BJJ", address: "89 Oak Avenue, Midtown", distance: "1.2 mi", rating: 4.8, reviews: 245, specialties: ["BJJ", "No-Gi", "Wrestling"], hours: "7AM - 9PM", lat: 40.7138, lng: -74.013, color: "#00B4D8" },
  { id: 3, name: "Jackson Wink MMA", address: "500 Central Blvd, East Side", distance: "2.4 mi", rating: 4.7, reviews: 189, specialties: ["MMA", "Boxing", "Wrestling"], hours: "5AM - 11PM", lat: 40.7188, lng: -74.002, color: "#FFB800" },
  { id: 4, name: "10th Planet Jiu-Jitsu", address: "33 River Road, West End", distance: "3.1 mi", rating: 4.6, reviews: 156, specialties: ["No-Gi BJJ", "Rubber Guard"], hours: "8AM - 9PM", lat: 40.7108, lng: -74.018, color: "#7B2FF7" },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`w-3 h-3 ${i < Math.floor(rating) ? "text-gold fill-gold" : "text-muted-foreground/30"}`}
        />
      ))}
    </div>
  )
}

export function ClubFinder() {
  const [selectedGym, setSelectedGym] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredGyms = gyms.filter(
    (g) =>
      g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.specialties.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <section className="px-4" aria-label="Club Finder">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-gold" />
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Club Finder
          </h2>
        </div>
        <span className="text-[9px] text-muted-foreground">Near you</span>
      </div>

      <div
        className="rounded-xl border bg-card overflow-hidden"
        style={{
          borderColor: "rgba(212,175,55,0.15)",
          boxShadow: "0 0 20px rgba(212,175,55,0.03)",
        }}
      >
        {/* Map placeholder with styled grid */}
        <div className="relative h-44 bg-secondary overflow-hidden">
          {/* Grid overlay */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(rgba(212,175,55,0.06) 1px, transparent 1px),
                linear-gradient(90deg, rgba(212,175,55,0.06) 1px, transparent 1px)
              `,
              backgroundSize: "32px 32px",
            }}
          />
          {/* Radial glow from center */}
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse at 50% 50%, rgba(212,175,55,0.1) 0%, transparent 60%)",
            }}
          />

          {/* Map pin markers */}
          {gyms.map((gym, i) => {
            const positions = [
              { left: "35%", top: "40%" },
              { left: "55%", top: "30%" },
              { left: "70%", top: "55%" },
              { left: "25%", top: "65%" },
            ]
            const pos = positions[i]
            const isSelected = selectedGym === gym.id
            return (
              <button
                key={gym.id}
                onClick={() => setSelectedGym(isSelected ? null : gym.id)}
                className="absolute z-10 transition-transform duration-200"
                style={{
                  left: pos.left,
                  top: pos.top,
                  transform: isSelected ? "scale(1.3)" : "scale(1)",
                }}
                aria-label={gym.name}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center border-2 bg-background"
                  style={{
                    borderColor: gym.color,
                    boxShadow: isSelected ? `0 0 16px ${gym.color}60` : `0 0 8px ${gym.color}30`,
                  }}
                >
                  <span className="text-[10px] font-bold text-foreground">{i + 1}</span>
                </div>
                {isSelected && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: gym.color }} />
                )}
              </button>
            )
          })}

          {/* User location marker */}
          <div className="absolute left-[45%] top-[50%] z-20">
            <div className="relative">
              <div className="w-4 h-4 rounded-full bg-primary border-2 border-background" />
              <div className="absolute inset-0 rounded-full bg-primary/40 animate-ping" />
            </div>
          </div>

          {/* Map label */}
          <div className="absolute bottom-2 left-2 flex items-center gap-1.5 px-2 py-1 rounded-lg bg-background/70 backdrop-blur-sm">
            <Navigation className="w-3 h-3 text-primary" />
            <span className="text-[9px] font-semibold text-foreground">Interactive Map</span>
          </div>
        </div>

        {/* Search bar */}
        <div className="px-3 py-2 border-b border-border/30">
          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-secondary/60 border border-border/30">
            <Search className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
            <input
              type="text"
              placeholder="Search gyms or disciplines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 text-xs bg-transparent text-foreground placeholder:text-muted-foreground outline-none"
              aria-label="Search gyms"
            />
          </div>
        </div>

        {/* Gym list */}
        <div className="max-h-72 overflow-y-auto no-scrollbar">
          {filteredGyms.map((gym) => {
            const isSelected = selectedGym === gym.id
            return (
              <button
                key={gym.id}
                onClick={() => setSelectedGym(isSelected ? null : gym.id)}
                className={`w-full flex items-start gap-3 p-3 border-b border-border/20 text-left transition-all ${
                  isSelected ? "bg-secondary/40" : "hover:bg-secondary/20"
                }`}
              >
                {/* Gym number badge */}
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 border"
                  style={{
                    borderColor: `${gym.color}40`,
                    backgroundColor: `${gym.color}10`,
                  }}
                >
                  <MapPin className="w-4 h-4" style={{ color: gym.color }} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-foreground leading-tight">{gym.name}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{gym.address}</p>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <span className="text-[10px] font-bold text-gold">{gym.distance}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-1.5">
                    <StarRating rating={gym.rating} />
                    <span className="text-[9px] text-muted-foreground">{gym.rating} ({gym.reviews})</span>
                  </div>

                  {/* Specialties tags */}
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {gym.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="text-[9px] font-medium px-1.5 py-0.5 rounded bg-secondary text-muted-foreground"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  {/* Expanded details */}
                  {isSelected && (
                    <div className="mt-2 pt-2 border-t border-border/20 flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-[10px] text-muted-foreground">{gym.hours}</span>
                      </div>
                      <button
                        className="text-[10px] font-bold text-primary hover:text-primary/80 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Get Directions
                      </button>
                    </div>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
