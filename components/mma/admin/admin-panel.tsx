"use client"

import { useState, useActionState, useEffect, useRef } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import {
  Trophy,
  Swords,
  Zap,
  Target,
  Gavel,
  Send,
  ChevronUp,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { submitFightResult, type SubmitResultState } from "@/app/admin/actions"

type Fighter = {
  id: number
  name: string
  nickname: string | null
  country: string
  weight_class: string
  league: string
  league_color: string
  elo_rating: number
  wins: number
  losses: number
  draws: number
}

type Fight = {
  id: number
  event_name: string
  fighter_a_name: string // Avant c'était fighter_a_id
  fighter_b_name: string // Avant c'était fighter_b_id
  weight_class: string
  status: string
  date: string           // Avant c'était fight_date
  scheduled_rounds: number
  winner_id: string | null // "A" ou "B"

  method: string | null
  round_ended: number | null
  elo_change: number | null
  status: string
  fight_date: string
}

const methods = [
  { value: "KO/TKO", label: "KO / TKO", icon: Zap },
  { value: "Submission", label: "Submission", icon: Target },
  { value: "Decision", label: "Decision", icon: Gavel },
]

const countryFlags: Record<string, string> = {
  RUS: "\u{1F1F7}\u{1F1FA}",
  BRA: "\u{1F1E7}\u{1F1F7}",
  CZE: "\u{1F1E8}\u{1F1FF}",
  USA: "\u{1F1FA}\u{1F1F8}",
  ESP: "\u{1F1EA}\u{1F1F8}",
  ZAF: "\u{1F1FF}\u{1F1E6}",
  SWE: "\u{1F1F8}\u{1F1EA}",
  CMR: "\u{1F1E8}\u{1F1F2}",
  CRO: "\u{1F1ED}\u{1F1F7}",
  FRA: "\u{1F1EB}\u{1F1F7}",
}

export function AdminPanel({
  fights,
  fighters,
}: {
  fights: Fight[]
  fighters: Fighter[]
}) {
  const [selectedFightId, setSelectedFightId] = useState<string>("")
  const [winnerId, setWinnerId] = useState<number | null>(null)
  const [method, setMethod] = useState<string>("")
  const [roundEnded, setRoundEnded] = useState<number[]>([3])
  const [showSuccess, setShowSuccess] = useState(false)
  const [animatingElo, setAnimatingElo] = useState<{
    fighterId: number
    change: number
  } | null>(null)

  const formRef = useRef<HTMLFormElement>(null)
  const [state, formAction, isPending] = useActionState<SubmitResultState, FormData>(
    submitFightResult,
    null
  )

  const selectedFight = fights.find((f) => f.id === Number(selectedFightId))
  const fighterA = selectedFight
  ? {
      id: 1, // On simule un ID pour tes fonctions de clic
      name: selectedFight.fighter_a_name,
      nickname: "The Great",
      country: "FRA",
      wins: 0, losses: 0, draws: 0, elo_rating: 1200,
      league: "UFC", league_color: "#C8102E"
    }
  : null

const fighterB = selectedFight
  ? {
      id: 2,
      name: selectedFight.fighter_b_name,
      nickname: "The King",
      country: "USA",
      wins: 0, losses: 0, draws: 0, elo_rating: 1150,
      league: "UFC", league_color: "#C8102E"
    }
  : null

  // On accepte les deux au cas où
// On autorise 'upcoming' pour que ton combat s'affiche
const scheduledFights = fights.filter((f) => 
  f.status === "scheduled" || f.status === "upcoming"
);
  const completedFights = fights.filter((f) => f.status === "completed")

  useEffect(() => {
    if (state?.success && state.eloChange && state.winnerId) {
      setAnimatingElo({
        fighterId: state.winnerId,
        change: state.eloChange,
      })
      setShowSuccess(true)

      const timer = setTimeout(() => {
        setShowSuccess(false)
        setAnimatingElo(null)
      }, 3500)

      return () => clearTimeout(timer)
    }
  }, [state])

  const handleReset = () => {
    setSelectedFightId("")
    setWinnerId(null)
    setMethod("")
    setRoundEnded([3])
  }

  const isReady =
    selectedFightId && winnerId && method && !selectedFight?.winner_id

  return (
    <div className="flex flex-col gap-5 px-4 pb-6">
      {/* Fight Selector */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Swords className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
              Fight Selector
            </h2>
          </div>
          {selectedFightId && (
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1 text-[10px] font-semibold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          )}
        </div>
        <Select value={selectedFightId} onValueChange={(v) => {
          setSelectedFightId(v)
          setWinnerId(null)
          setMethod("")
          setRoundEnded([3])
        }}>
          <SelectTrigger className="w-full h-12 bg-secondary border-border/60 text-foreground text-sm font-semibold">
            <SelectValue placeholder="Select a scheduled fight..." />
          </SelectTrigger>
          <SelectContent className="bg-card border-border">
            {scheduledFights.length > 0 && (
              <>
                {scheduledFights.map((fight) => {
                  const fA = fighters.find((f) => f.id === fight.fighter_a_id)
                  const fB = fighters.find((f) => f.id === fight.fighter_b_id)
                  return (
                    <SelectItem
                      key={fight.id}
                      value={String(fight.id)}
                      className="py-2.5"
                    >
                      <span className="font-bold">{fA?.name}</span>
                      <span className="text-muted-foreground mx-1.5">vs</span>
                      <span className="font-bold">{fB?.name}</span>
                      <span className="text-muted-foreground text-xs ml-2">
                        {"("}{fight.weight_class}{")"}
                      </span>
                    </SelectItem>
                  )
                })}
              </>
            )}
            {scheduledFights.length === 0 && (
              <SelectItem value="none" disabled>
                No scheduled fights available
              </SelectItem>
            )}
          </SelectContent>
        </Select>

        {/* Completed fights count */}
        {completedFights.length > 0 && (
          <div className="mt-2 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/5 border border-primary/10">
            <CheckCircle2 className="w-3 h-3 text-primary" />
            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
              {completedFights.length} fight{completedFights.length > 1 ? "s" : ""} already scored
            </span>
          </div>
        )}
      </section>

      {/* Fighter Cards */}
      {selectedFight && fighterA && fighterB && (
        <>
          <section className="flex flex-col gap-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Set Winner
            </h2>

            <div className="grid grid-cols-2 gap-3">
              {/* Fighter A Card */}
              <FighterCard
                fighter={fighterA}
                label="Fighter A"
                isWinner={winnerId === fighterA.id}
                isLoser={winnerId !== null && winnerId !== fighterA.id}
                onSelect={() => setWinnerId(fighterA.id)}
                eloAnimation={
                  animatingElo?.fighterId === fighterA.id
                    ? animatingElo.change
                    : animatingElo && animatingElo.fighterId !== fighterA.id
                      ? -animatingElo.change
                      : null
                }
                isCompleted={selectedFight.status === "completed"}
              />
              {/* Fighter B Card */}
              <FighterCard
                fighter={fighterB}
                label="Fighter B"
                isWinner={winnerId === fighterB.id}
                isLoser={winnerId !== null && winnerId !== fighterB.id}
                onSelect={() => setWinnerId(fighterB.id)}
                eloAnimation={
                  animatingElo?.fighterId === fighterB.id
                    ? animatingElo.change
                    : animatingElo && animatingElo.fighterId !== fighterB.id
                      ? -animatingElo.change
                      : null
                }
                isCompleted={selectedFight.status === "completed"}
              />
            </div>

            {/* VS Divider */}
            <div className="flex items-center justify-center -my-1">
              <span className="text-[10px] font-bold text-muted-foreground/60 tracking-widest uppercase">
                {selectedFight.event_name}
              </span>
            </div>
          </section>

          {/* Method of Victory */}
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
              Method of Victory
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {methods.map((m) => {
                const Icon = m.icon
                const isActive = method === m.value
                return (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() => setMethod(m.value)}
                    className={cn(
                      "flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border transition-all duration-200",
                      isActive
                        ? "bg-primary/15 border-primary/50 text-primary"
                        : "bg-secondary/60 border-border/40 text-muted-foreground hover:border-border"
                    )}
                    style={
                      isActive
                        ? { boxShadow: "0 0 16px var(--neon-red-glow)" }
                        : undefined
                    }
                  >
                    <Icon className={cn("w-5 h-5", isActive && "text-primary")} />
                    <span className="text-[10px] font-bold uppercase tracking-wider">
                      {m.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          {/* Round Ended Slider */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Round Ended
              </h2>
              <span className="text-lg font-bold text-foreground tabular-nums">
                R{roundEnded[0]}
              </span>
            </div>
            <div className="relative px-1">
              <Slider
                value={roundEnded}
                onValueChange={setRoundEnded}
                min={1}
                max={selectedFight.scheduled_rounds}
                step={1}
              />
              <div className="flex items-center justify-between mt-2 px-0.5">
                {Array.from(
                  { length: selectedFight.scheduled_rounds },
                  (_, i) => (
                    <button
                      key={i + 1}
                      type="button"
                      onClick={() => setRoundEnded([i + 1])}
                      className={cn(
                        "w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center transition-all",
                        roundEnded[0] === i + 1
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {i + 1}
                    </button>
                  )
                )}
              </div>
            </div>
          </section>

          {/* Submit Button */}
          <section>
            <form
              ref={formRef}
              action={formAction}
            >
              <input type="hidden" name="fightId" value={selectedFightId} />
              <input type="hidden" name="winnerId" value={winnerId ?? ""} />
              <input type="hidden" name="method" value={method} />
              <input type="hidden" name="roundEnded" value={roundEnded[0]} />

              <button
                type="submit"
                disabled={!isReady || isPending}
                className={cn(
                  "w-full relative overflow-hidden flex items-center justify-center gap-3 py-4 rounded-xl font-bold text-sm uppercase tracking-widest transition-all duration-300 border",
                  isReady && !isPending
                    ? "bg-primary/15 border-primary/50 text-primary hover:bg-primary/25"
                    : "bg-secondary/40 border-border/30 text-muted-foreground/50 cursor-not-allowed"
                )}
                style={
                  isReady && !isPending
                    ? { boxShadow: "0 0 30px var(--neon-red-glow), inset 0 0 20px var(--neon-red-glow)" }
                    : undefined
                }
              >
                {isPending ? (
                  <>
                    <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Result & Update Rankings
                  </>
                )}
                {isReady && !isPending && (
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      background: "linear-gradient(90deg, transparent, var(--neon-red), transparent)",
                      animation: "shimmer 2.5s infinite",
                    }}
                  />
                )}
              </button>
            </form>

            {/* Result feedback */}
            {state && !isPending && (
              <div
                className={cn(
                  "mt-3 flex items-center gap-2 px-4 py-3 rounded-xl border transition-all duration-500",
                  state.success
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                    : "bg-red-500/10 border-red-500/30 text-red-400"
                )}
                style={
                  showSuccess
                    ? { animation: "slide-score 0.4s ease-out" }
                    : undefined
                }
              >
                {state.success ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span className="text-xs font-semibold">{state.message}</span>
              </div>
            )}
          </section>
        </>
      )}

      {/* Empty state */}
      {!selectedFightId && (
        <div className="flex flex-col items-center justify-center py-16 gap-4">
          <div className="w-16 h-16 rounded-2xl bg-secondary/60 border border-border/40 flex items-center justify-center">
            <Swords className="w-7 h-7 text-muted-foreground/50" />
          </div>
          <div className="text-center">
            <p className="text-sm font-bold text-muted-foreground">
              Select a Fight
            </p>
            <p className="text-xs text-muted-foreground/60 mt-1 max-w-[240px]">
              Choose a scheduled fight from the selector above to begin scoring
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Fighter Card ─────────────────────────────────────────
function FighterCard({
  fighter,
  label,
  isWinner,
  isLoser,
  onSelect,
  eloAnimation,
  isCompleted,
}: {
  fighter: Fighter
  label: string
  isWinner: boolean
  isLoser: boolean
  onSelect: () => void
  eloAnimation: number | null
  isCompleted: boolean
}) {
  const initials = fighter.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)

  const flag = countryFlags[fighter.country] ?? ""

  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={isCompleted}
      className={cn(
        "relative flex flex-col items-center gap-2.5 p-4 rounded-2xl border-2 transition-all duration-300 text-center",
        isWinner
          ? "bg-primary/10 border-primary/60"
          : isLoser
            ? "bg-secondary/30 border-border/20 opacity-50"
            : "bg-secondary/60 border-border/40 hover:border-border",
        isCompleted && "cursor-not-allowed"
      )}
      style={
        isWinner
          ? { boxShadow: "0 0 24px var(--neon-red-glow)" }
          : undefined
      }
    >
      {/* Winner badge */}
      {isWinner && (
        <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground text-[9px] font-bold uppercase tracking-wider">
          <Trophy className="w-3 h-3" />
          Winner
        </div>
      )}

      {/* Label */}
      <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground/70">
        {label}
      </span>

      {/* Avatar */}
      <div
        className={cn(
          "w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold border transition-all",
          isWinner
            ? "bg-primary/20 border-primary/40 text-primary"
            : "bg-muted border-border text-muted-foreground"
        )}
      >
        {initials}
      </div>

      {/* Fighter info */}
      <div>
        <div className="flex items-center justify-center gap-1.5">
          <span className="text-sm">{flag}</span>
          <h3 className="text-sm font-bold text-foreground leading-tight">
            {fighter.name}
          </h3>
        </div>
        {fighter.nickname && (
          <p className="text-[10px] font-medium text-muted-foreground mt-0.5">
            {'"'}{fighter.nickname}{'"'}
          </p>
        )}
      </div>

      {/* Record */}
      <div className="flex items-center gap-1 text-[10px] font-bold">
        <span className="text-emerald-400">{fighter.wins}W</span>
        <span className="text-muted-foreground/40">-</span>
        <span className="text-red-400">{fighter.losses}L</span>
        <span className="text-muted-foreground/40">-</span>
        <span className="text-muted-foreground">{fighter.draws}D</span>
      </div>

      {/* ELO Display */}
      <div className="relative">
        <div
          className={cn(
            "flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold tabular-nums",
            isWinner
              ? "bg-primary/15 text-primary"
              : "bg-muted text-muted-foreground"
          )}
          style={
            isWinner
              ? {
                  border: "1px solid var(--neon-red-glow)",
                }
              : undefined
          }
        >
          <span className="text-[9px] font-semibold opacity-60 mr-0.5">ELO</span>
          {fighter.elo_rating}
        </div>

        {/* ELO change animation */}
        {eloAnimation !== null && (
          <div
            className={cn(
              "absolute -top-6 left-1/2 -translate-x-1/2 flex items-center gap-0.5 text-xs font-bold whitespace-nowrap",
              eloAnimation > 0 ? "text-emerald-400" : "text-red-400"
            )}
            style={{
              animation: "slide-score 0.5s ease-out",
            }}
          >
            {eloAnimation > 0 ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
            {eloAnimation > 0 ? "+" : ""}
            {eloAnimation}
          </div>
        )}
      </div>

      {/* League tag */}
      <span
        className="text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
        style={{
          backgroundColor: `${fighter.league_color}15`,
          color: fighter.league_color,
          border: `1px solid ${fighter.league_color}30`,
        }}
      >
        {fighter.league}
      </span>
    </button>
  )
}
