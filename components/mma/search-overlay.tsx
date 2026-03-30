"use client"

import { useState, useEffect, useRef, useMemo, useCallback } from "react"
import Link from "next/link"
import { Search, X, Trophy, Calendar, Swords, TrendingUp } from "lucide-react"
import { fighters, calcGlobalPoints } from "@/lib/rankings-data"
import { useI18n } from "@/lib/i18n"

/* ------------------------------------------------------------------ */
/*  Searchable items — fighters + upcoming events                     */
/* ------------------------------------------------------------------ */

interface SearchItem {
  id: string
  type: "fighter" | "event"
  label: string
  sublabel: string
  href: string
  league: string
  leagueColor: string
}

const upcomingEvents: SearchItem[] = [
  { id: "e1", type: "event", label: "UFC 311", sublabel: "Mar 15, Las Vegas", href: "/", league: "UFC", leagueColor: "#C8102E" },
  { id: "e2", type: "event", label: "ARES FC 22", sublabel: "Mar 22, Paris", href: "/", league: "ARES", leagueColor: "#FFB800" },
  { id: "e3", type: "event", label: "KSW 98", sublabel: "Apr 5, Lodz", href: "/", league: "KSW", leagueColor: "#00B4D8" },
  { id: "e4", type: "event", label: "PFL 3: Regular Season", sublabel: "Apr 12, Arlington", href: "/", league: "PFL", leagueColor: "#7B2FF7" },
  { id: "e5", type: "event", label: "Hexagone MMA 20", sublabel: "Apr 19, Lyon", href: "/", league: "Hexagone", leagueColor: "#FF6B35" },
]

const fighterItems: SearchItem[] = fighters
  .sort((a, b) => calcGlobalPoints(b) - calcGlobalPoints(a))
  .map((f) => ({
    id: `f${f.id}`,
    type: "fighter" as const,
    label: f.name,
    sublabel: `${f.weightClass} | ${f.record.wins}-${f.record.losses}-${f.record.draws} | #${
      fighters
        .sort((a, b) => calcGlobalPoints(b) - calcGlobalPoints(a))
        .findIndex((x) => x.id === f.id) + 1
    } Global`,
    href: `/fighter/${f.id}`,
    league: f.league,
    leagueColor: f.leagueColor,
  }))

const allItems = [...fighterItems, ...upcomingEvents]

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export function SearchOverlay({
  isOpen,
  onClose,
}: {
  isOpen: boolean
  onClose: () => void
}) {
  const { locale } = useI18n()
  const [query, setQuery] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)
  const [selectedIdx, setSelectedIdx] = useState(0)

  const results = useMemo(() => {
    if (!query.trim()) return allItems.slice(0, 8)
    const q = query.toLowerCase()
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.sublabel.toLowerCase().includes(q) ||
        item.league.toLowerCase().includes(q)
    )
  }, [query])

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setQuery("")
      setSelectedIdx(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  // Lock body scroll
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden"
    else document.body.style.overflow = ""
    return () => { document.body.style.overflow = "" }
  }, [isOpen])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      } else if (e.key === "ArrowDown") {
        e.preventDefault()
        setSelectedIdx((i) => Math.min(i + 1, results.length - 1))
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        setSelectedIdx((i) => Math.max(i - 1, 0))
      }
    },
    [onClose, results.length]
  )

  if (!isOpen) return null

  const typeIcon = { fighter: Swords, event: Calendar }

  return (
    <div
      className="fixed inset-0 z-[90] flex flex-col bg-background/95 backdrop-blur-xl animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-label={locale === "fr" ? "Rechercher" : "Search"}
      onKeyDown={handleKeyDown}
    >
      {/* Search input bar */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border/50">
        <Search className="w-5 h-5 text-muted-foreground shrink-0" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setSelectedIdx(0) }}
          placeholder={locale === "fr" ? "Chercher combattants, events..." : "Search fighters, events..."}
          className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          aria-label="Search"
          autoComplete="off"
        />
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close search"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Results */}
      <div className="flex-1 overflow-y-auto px-4 py-2" role="listbox" aria-label="Search results">
        {results.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Search className="w-10 h-10 text-muted-foreground/30 mb-3" />
            <p className="text-sm text-muted-foreground">
              {locale === "fr" ? "Aucun r\u00E9sultat trouv\u00E9" : "No results found"}
            </p>
            <p className="text-[10px] text-muted-foreground/60 mt-1">
              {locale === "fr" ? 'Essayez "Makhachev" ou "UFC"' : 'Try "Makhachev" or "UFC"'}
            </p>
          </div>
        ) : (
          <>
            {!query.trim() && (
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-2 mt-1">
                {locale === "fr" ? "Suggestions" : "Trending"}
              </p>
            )}
            {results.map((item, i) => {
              const Icon = typeIcon[item.type]
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={onClose}
                  role="option"
                  aria-selected={i === selectedIdx}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors mb-0.5 ${
                    i === selectedIdx ? "bg-secondary" : "hover:bg-secondary/50"
                  }`}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: `${item.leagueColor}15`,
                      border: `1px solid ${item.leagueColor}30`,
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: item.leagueColor }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{item.label}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{item.sublabel}</p>
                  </div>
                  <span
                    className="text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded shrink-0"
                    style={{
                      color: item.leagueColor,
                      backgroundColor: `${item.leagueColor}15`,
                    }}
                  >
                    {item.league}
                  </span>
                </Link>
              )
            })}
          </>
        )}
      </div>

      {/* Keyboard hint */}
      <div className="px-4 py-2 border-t border-border/50 flex items-center justify-center gap-4 text-[9px] text-muted-foreground/50">
        <span className="flex items-center gap-1">
          <kbd className="px-1 py-0.5 rounded bg-secondary text-[8px] font-mono">{"\\u2191\\u2193"}</kbd>
          {locale === "fr" ? "Naviguer" : "Navigate"}
        </span>
        <span className="flex items-center gap-1">
          <kbd className="px-1 py-0.5 rounded bg-secondary text-[8px] font-mono">Esc</kbd>
          {locale === "fr" ? "Fermer" : "Close"}
        </span>
      </div>
    </div>
  )
}
