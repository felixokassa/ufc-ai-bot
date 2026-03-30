"use client"

import React from "react"
import { Users } from "lucide-react"

export function CommunitySentiment({ fighterAName, fighterBName }: { fighterAName: string, fighterBName: string }) {
  // On fixe les valeurs pour tester l'affichage immédiatement
  const sA = 62
  const sB = 38

  return (
    <section className="px-4 py-4 w-full block" style={{ minHeight: '150px' }}>
      {/* Header section */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
            Community Sentiment
          </h2>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-zinc-500">
          <Users className="w-3 h-3" />
          <span className="font-medium">12,847 votes</span>
        </div>
      </div>

      {/* La Carte / Bande v0 */}
      <div
        className="rounded-xl border border-zinc-800 p-4 bg-zinc-900/40 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(200,16,46,0.08) 0%, rgba(0,0,0,0) 50%, rgba(0,180,216,0.08) 100%)",
        }}
      >
        {/* Noms & Pourcentages */}
        <div className="flex items-center justify-between mb-3 relative z-10">
          <div className="flex items-center gap-2">
            <span className="text-sm font-black text-[#C8102E]">{sA}%</span>
            <span className="text-xs font-bold text-white uppercase truncate max-w-[120px]">
              {fighterAName || "Jon Jones"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-right">
            <span className="text-xs font-bold text-white uppercase truncate max-w-[120px]">
              {fighterBName || "Tom Aspinall"}
            </span>
            <span className="text-sm font-black text-[#00B4D8]">{sB}%</span>
          </div>
        </div>

        {/* Barre de Sentiment style v0 */}
        <div className="flex h-3 rounded-full overflow-hidden bg-black/40 border border-white/5 shadow-inner">
          <div
            className="h-full"
            style={{
              width: `${sA}%`,
              background: "linear-gradient(90deg, #C8102E, #FF3344)",
            }}
          />
          <div
            className="h-full border-l border-black/20"
            style={{
              width: `${sB}%`,
              background: "linear-gradient(90deg, #0090AA, #00B4D8)",
            }}
          />
        </div>

        {/* Labels inférieurs */}
        <div className="flex items-center justify-between mt-2.5">
          <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-black italic">
            Leading
          </span>
          <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-black italic text-right">
            Trailing
          </span>
        </div>
      </div>
    </section>
  )
}