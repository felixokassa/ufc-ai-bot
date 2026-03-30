"use client"

import { useState, useMemo, useEffect } from "react"
import { RankingsHeader } from "@/components/mma/rankings-header"
import { RankingsFilterBar } from "@/components/mma/rankings-filter-bar"
import { RankingsTable } from "@/components/mma/rankings-table"
import { BottomNav } from "@/components/mma/bottom-nav"
import { supabase } from "@/lib/supabase" // TON IMPORT SUPABASE
import { calcGlobalPoints, type WeightClass } from "@/lib/rankings-data"
import { Trophy, Sparkles } from "lucide-react"

export default function RankingsPage() {
  const [dbFighters, setDbFighters] = useState<any[]>([]) // NOUVEL ÉTAT POUR LA DB
  const [selectedWeight, setSelectedWeight] = useState<WeightClass | "All">("All")
  const [isGlobalMode, setIsGlobalMode] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLeague, setSelectedLeague] = useState("All")
  const [isLoading, setIsLoading] = useState(true)
  // --- CHARGEMENT RÉEL DEPUIS SUPABASE ---
  useEffect(() => {
        async function fetchFromSupabase() {
          setIsLoading(true)
          try {
            const { data, error } = await supabase
              .from('fighters') 
              .select('*')
            
            if (error) throw error
    
            if (data) {
              const formatted = data.map((f, index) => ({
                id: f.id || `fighter-${index}`,
                name: f.fighter || "Unknown",
                nickname: "",
                // On ajoute TOUT ce que le composant pourrait chercher
                league: "UFC",
                weightClass: "Lightweight",
                country: "FR",
                image: "",
                record: { wins: 0, losses: 0, draws: 0 },
                winMethod: { ko: 0, sub: 0, dec: 0 },
                streak: 0,
                lastFive: ["W", "W", "W", "W", "W"], // Évite l'erreur sur les pastilles de forme
                points: 0,
                rank: index + 1,
                fighter_url: f.fighter_url || "#"
              }))
              setDbFighters(formatted)
            }
          } catch (err: any) {
            console.error("Erreur de fetch:", err.message)
          } finally {
            setIsLoading(false)
          }
        }
    
        fetchFromSupabase()
      }, [])

  // Ton filtrage useMemo doit maintenant utiliser dbFighters au lieu de allFighters
  const filteredFighters = useMemo(() => {
    let result = [...dbFighters]

    // Recherche par nom
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter((f) => f.name.toLowerCase().includes(q))
    }

    // On désactive temporairement les autres filtres (Poids, Ligue) 
    // car ta base n'a pas encore ces colonnes.
    
    return result
  }, [dbFighters, searchQuery])

  return (
    <div className="min-h-dvh bg-background text-foreground max-w-2xl mx-auto relative">
      <RankingsHeader />
      <main className="pb-24">
        <div className="px-4 pt-4 pb-2">
          <div className="flex items-center gap-2 mb-1">
            <Trophy className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold tracking-wide uppercase">
              Base de Données Fight Lab
            </h2>
          </div>
          <p className="text-xs text-muted-foreground">
            {filteredFighters.length} combattants chargés depuis Supabase
          </p>
        </div>

        <div className="px-4 py-3">
          <RankingsFilterBar
            selectedWeight={selectedWeight}
            onWeightChange={setSelectedWeight}
            isGlobalMode={isGlobalMode}
            onGlobalModeChange={setIsGlobalMode}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedLeague={selectedLeague}
            onLeagueChange={setSelectedLeague}
          />
        </div>

        <div className="px-4 pb-4">
        {isLoading ? (
  <p>Chargement...</p>
) : (
  <div className="space-y-2">
    {filteredFighters.map((f, i) => (
      <div key={i} className="p-2 border mb-1">{f.name}</div>
    ))}
  </div>
)}
        </div>
      </main>
      <BottomNav active="rankings" />
    </div>
  )
}