"use client"

import { Zap, Lock, ChevronRight } from "lucide-react"

interface SimulatorButtonProps {
  fighterName: string
}

export function SimulatorButton({ fighterName }: SimulatorButtonProps) {
  return (
    <section className="px-4" aria-label="Fight Lab Simulator">
      <button
        className="w-full group relative overflow-hidden rounded-xl border border-primary/30 bg-card p-4 text-left transition-all duration-300 hover:border-primary/50 active:scale-[0.99]"
        onClick={() => {
          // Premium feature placeholder
        }}
      >
        {/* Glow background effect */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: "radial-gradient(ellipse at center, var(--neon-red-glow) 0%, transparent 70%)",
          }}
        />

        <div className="relative flex items-center gap-4">
          {/* Icon container */}
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-primary/10 border border-primary/20"
            style={{ boxShadow: "0 0 20px var(--neon-red-glow)" }}
          >
            <Zap className="w-6 h-6 text-primary" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">
                Fight Lab Simulator
              </h3>
              <span className="flex items-center gap-0.5 text-[8px] font-bold uppercase tracking-wider text-gold bg-gold/10 border border-gold/20 px-1.5 py-0.5 rounded">
                <Lock className="w-2.5 h-2.5" />
                Pro
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Compare <span className="text-foreground font-semibold">{fighterName}</span> with
              any fighter in the database
            </p>
          </div>

          <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
        </div>

        {/* Bottom subtle gradient stripe */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </button>
    </section>
  )
}
