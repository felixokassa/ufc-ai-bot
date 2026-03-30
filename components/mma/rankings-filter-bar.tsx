"use client"

import { cn } from "@/lib/utils"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { weightClasses, type WeightClass } from "@/lib/rankings-data"
import { Sparkles, Trophy, Search, X, Filter } from "lucide-react"

const mensDivisions = weightClasses.slice(0, 8)
const womensDivisions = weightClasses.slice(8)

interface RankingsFilterBarProps {
  selectedWeight: WeightClass | "All"
  onWeightChange: (weight: WeightClass | "All") => void
  isGlobalMode: boolean
  onGlobalModeChange: (value: boolean) => void
  searchQuery: string
  onSearchChange: (value: string) => void
  selectedLeague: string
  onLeagueChange: (value: string) => void
}

export function RankingsFilterBar({
  selectedWeight,
  onWeightChange,
  isGlobalMode,
  onGlobalModeChange,
  searchQuery,
  onSearchChange,
  selectedLeague,
  onLeagueChange,
}: RankingsFilterBarProps) {
  return (
    <div className="space-y-3">
      {/* Global / Per League Toggle */}
      <div
        className={cn(
          "flex items-center justify-between px-4 py-3 rounded-xl border transition-all duration-300",
          isGlobalMode
            ? "border-gold/40 bg-gold/5"
            : "border-border/50 bg-card"
        )}
        style={
          isGlobalMode
            ? {
                boxShadow:
                  "0 0 20px var(--gold-glow), inset 0 1px 0 rgba(255,215,0,0.05)",
              }
            : {}
        }
      >
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center transition-all",
              isGlobalMode
                ? "bg-gold/15 text-gold"
                : "bg-primary/10 text-primary"
            )}
          >
            {isGlobalMode ? (
              <Sparkles className="w-4 h-4" />
            ) : (
              <Trophy className="w-4 h-4" />
            )}
          </div>
          <div>
            <p
              className={cn(
                "text-sm font-bold transition-colors",
                isGlobalMode ? "text-gold" : "text-foreground"
              )}
            >
              {isGlobalMode
                ? "Global Cross-Org Ranking"
                : "Per League Rankings"}
            </p>
            <p className="text-[10px] text-muted-foreground">
              {isGlobalMode
                ? "Unified cross-league algorithmic scoring"
                : "Official rankings per organization"}
            </p>
          </div>
        </div>
        <Switch
          checked={isGlobalMode}
          onCheckedChange={onGlobalModeChange}
          className={cn(isGlobalMode && "data-[state=checked]:bg-gold")}
          aria-label="Toggle between global and per-league rankings"
        />
      </div>

      {/* Search + Filters Row */}
      <div className="flex gap-2">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
          <Input
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search fighters..."
            className="pl-8 pr-8 h-9 text-sm bg-card border-border/50 placeholder:text-muted-foreground/60"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Weight Class Dropdown */}
        <Select
          value={selectedWeight}
          onValueChange={(v) => onWeightChange(v as WeightClass | "All")}
        >
          <SelectTrigger
            className={cn(
              "w-auto gap-1.5 h-9 bg-card border-border/50 text-xs font-semibold",
              selectedWeight !== "All" &&
                (isGlobalMode
                  ? "border-gold/40 text-gold"
                  : "border-primary/40 text-primary")
            )}
          >
            <Filter className="w-3 h-3" />
            <SelectValue placeholder="Weight" />
          </SelectTrigger>
          <SelectContent className="bg-card border-border/50">
            <SelectItem value="All" className="text-xs font-semibold">
              All Divisions
            </SelectItem>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>{"Men's Divisions"}</SelectLabel>
              {mensDivisions.map((wc) => (
                <SelectItem key={wc} value={wc} className="text-xs">
                  {wc}
                </SelectItem>
              ))}
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>{"Women's Divisions"}</SelectLabel>
              {womensDivisions.map((wc) => (
                <SelectItem key={wc} value={wc} className="text-xs">
                  {wc}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        {/* League Dropdown (Per-League mode) */}
        {!isGlobalMode && (
          <Select value={selectedLeague} onValueChange={onLeagueChange}>
            <SelectTrigger
              className={cn(
                "w-auto gap-1.5 h-9 bg-card border-border/50 text-xs font-semibold",
                selectedLeague !== "All" && "border-primary/40 text-primary"
              )}
            >
              <SelectValue placeholder="League" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border/50">
              <SelectItem value="All" className="text-xs font-semibold">
                All Leagues
              </SelectItem>
              {["UFC", "PFL", "ARES", "KSW", "Hexagone"].map((l) => (
                <SelectItem key={l} value={l} className="text-xs">
                  {l}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>
    </div>
  )
}
