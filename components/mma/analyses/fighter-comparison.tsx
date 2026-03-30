"use client"

import type { Fighter } from "@/lib/rankings-data"

const statKeys: { key: keyof Fighter["stats"]; label: string }[] = [
  { key: "striking", label: "Striking" },
  { key: "grappling", label: "Grappling" },
  { key: "defense", label: "Defense" },
  { key: "cardio", label: "Cardio" },
  { key: "power", label: "Power" },
  { key: "speed", label: "Speed" },
]

interface Props {
  fighterA: Fighter
  fighterB: Fighter
}

export function FighterComparison({ fighterA, fighterB }: Props) {
  const totalA = Object.values(fighterA.stats).reduce((s, v) => s + v, 0)
  const totalB = Object.values(fighterB.stats).reduce((s, v) => s + v, 0)

  return (
    <div className="flex flex-col gap-3">
      {/* Side-by-side cards */}
      <div className="flex gap-2">
        <FighterCard fighter={fighterA} color="#C8102E" />
        <FighterCard fighter={fighterB} color="#00B4D8" />
      </div>

      {/* Stat bars comparison */}
      <div
        className="rounded-xl bg-card border border-border/50 p-4 overflow-hidden"
        style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)" }}
      >
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-3">
          Stat Comparison
        </h3>
        <div className="flex flex-col gap-3">
          {statKeys.map(({ key, label }) => {
            const valA = fighterA.stats[key]
            const valB = fighterB.stats[key]
            const maxVal = Math.max(valA, valB)
            return (
              <div key={key} className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-bold ${valA >= valB ? "text-[#C8102E]" : "text-muted-foreground"}`}
                  >
                    {valA}
                  </span>
                  <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                    {label}
                  </span>
                  <span
                    className={`text-xs font-bold ${valB >= valA ? "text-[#00B4D8]" : "text-muted-foreground"}`}
                  >
                    {valB}
                  </span>
                </div>
                <div className="flex gap-1 h-2">
                  <div className="flex-1 flex justify-end">
                    <div
                      className="h-full rounded-l transition-all duration-500"
                      style={{
                        width: `${(valA / 100) * 100}%`,
                        backgroundColor: valA === maxVal ? "#C8102E" : "rgba(200,16,46,0.3)",
                      }}
                    />
                  </div>
                  <div className="flex-1">
                    <div
                      className="h-full rounded-r transition-all duration-500"
                      style={{
                        width: `${(valB / 100) * 100}%`,
                        backgroundColor: valB === maxVal ? "#00B4D8" : "rgba(0,180,216,0.3)",
                      }}
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Total rating */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/30">
          <div className="text-center flex-1">
            <p className="text-lg font-bold text-[#C8102E]">{totalA}</p>
            <p className="text-[9px] text-muted-foreground uppercase tracking-wider">Total</p>
          </div>
          <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
            Overall
          </div>
          <div className="text-center flex-1">
            <p className="text-lg font-bold text-[#00B4D8]">{totalB}</p>
            <p className="text-[9px] text-muted-foreground uppercase tracking-wider">Total</p>
          </div>
        </div>
      </div>

      {/* Win method breakdown */}
      <div className="rounded-xl bg-card border border-border/50 p-4">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-3">
          Win Methods
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <MethodBar label="KO/TKO" valA={fighterA.winMethod.ko} valB={fighterB.winMethod.ko} />
          <MethodBar label="Submission" valA={fighterA.winMethod.sub} valB={fighterB.winMethod.sub} />
          <MethodBar label="Decision" valA={fighterA.winMethod.dec} valB={fighterB.winMethod.dec} />
          <MethodBar label="Win Rate" valA={fighterA.record.wins} valB={fighterB.record.wins} />
        </div>
      </div>
    </div>
  )
}

function FighterCard({ fighter, color }: { fighter: Fighter; color: string }) {
  return (
    <div
      className="flex-1 rounded-xl bg-card border border-border/50 p-3 text-center"
      style={{ borderTopColor: color, borderTopWidth: 2 }}
    >
      <div
        className="w-12 h-12 mx-auto rounded-full flex items-center justify-center border-2 mb-2"
        style={{ borderColor: color, backgroundColor: `${color}10` }}
      >
        <span className="text-base font-bold text-foreground">{fighter.name.charAt(0)}</span>
      </div>
      <p className="text-xs font-bold text-foreground leading-tight">{fighter.name}</p>
      <p className="text-[10px] text-muted-foreground mt-0.5">{fighter.nickname}</p>
      <div className="flex items-center justify-center gap-1.5 mt-1">
        <span
          className="text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded"
          style={{ color, backgroundColor: `${color}15`, border: `1px solid ${color}30` }}
        >
          {fighter.league}
        </span>
      </div>
      <p className="text-[10px] text-muted-foreground mt-1">
        {fighter.record.wins}-{fighter.record.losses}-{fighter.record.draws}
      </p>
    </div>
  )
}

function MethodBar({ label, valA, valB }: { label: string; valA: number; valB: number }) {
  return (
    <div>
      <p className="text-[9px] text-muted-foreground uppercase tracking-wider mb-1">{label}</p>
      <div className="flex items-center gap-2">
        <span className="text-xs font-bold text-[#C8102E] w-5 text-right">{valA}</span>
        <div className="flex-1 h-1.5 rounded bg-secondary overflow-hidden flex">
          <div
            className="h-full bg-[#C8102E] transition-all"
            style={{ width: `${valA + valB > 0 ? (valA / (valA + valB)) * 100 : 50}%` }}
          />
          <div
            className="h-full bg-[#00B4D8] transition-all"
            style={{ width: `${valA + valB > 0 ? (valB / (valA + valB)) * 100 : 50}%` }}
          />
        </div>
        <span className="text-xs font-bold text-[#00B4D8] w-5">{valB}</span>
      </div>
    </div>
  )
}
