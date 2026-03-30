"use client"

import Link from "next/link"
import { Flame, Users } from "lucide-react"

export function LiveCard() {
  return (
    <section className="px-4 py-6">
      <Link href="/live" className="block group">
        <div 
          className="relative rounded-[2rem] p-6 border border-zinc-800/50 overflow-hidden transition-all duration-300 group-hover:border-red-600/30 group-active:scale-[0.98]"
          style={{
            background: "linear-gradient(145deg, rgba(20,20,20,1) 0%, rgba(10,10,10,1) 100%)",
            boxShadow: "0 20px 40px -20px rgba(0,0,0,0.5)"
          }}
        >
          {/* Background Glow subtil */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 blur-[50px] -z-10" />

          {/* Badge LIVE */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 px-2.5 py-1 bg-red-600 rounded-full animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_white]" />
              <span className="text-[10px] font-black uppercase tracking-tighter text-white">Live Now</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-zinc-500 uppercase tracking-widest">
              <Users size={14} className="text-zinc-600" />
              12.8K
            </div>
          </div>

          {/* Fighters Row */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex-1 text-center">
              <div className="text-lg font-black text-white uppercase italic leading-none tracking-tighter mb-1">Jones</div>
              <div className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">Heavyweight</div>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="text-[10px] font-black text-[#C8102E] italic mb-1">VS</div>
              <div className="h-8 w-[1px] bg-zinc-800" />
            </div>

            <div className="flex-1 text-center">
              <div className="text-lg font-black text-white uppercase italic leading-none tracking-tighter mb-1">Aspinall</div>
              <div className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">Interim Champ</div>
            </div>
          </div>

          {/* Footer Card */}
          <div className="flex items-center justify-between pt-4 border-t border-zinc-800/50">
            <div className="flex items-center gap-2 text-[#FFB800]">
              <Flame size={14} fill="currentColor" />
              <span className="text-[10px] font-black uppercase tracking-widest italic">Main Event</span>
            </div>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] group-hover:text-red-500 transition-colors">
              Join Companion →
            </span>
          </div>
        </div>
      </Link>
    </section>
  )
}
