"use client" 
import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase" 

import { Header } from "@/components/mma/header"
import { LeagueBar } from "@/components/mma/league-bar"
import { LiveCard } from "@/components/mma/live-card"
import { NextFights } from "@/components/mma/next-fights"
import { FrNewsFeed } from "@/components/mma/fr-news-feed"
import { FooterDisclaimer } from "@/components/mma/footer-disclaimer"
import { BottomNav } from "@/components/mma/bottom-nav"

export default function Page() {
  const [fighters, setFighters] = useState<any[]>([])
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadFighters() {
      try {
        setLoading(true)
        // Correction de la requête : On demande les colonnes exactes
        const { data, error } = await supabase
          .from('fighters') 
          .select('fighter, fighter_url, wins, losses, draws, weight_class')
          // On trie par wins, mais on gère le cas où wins est null
          .order('wins', { ascending: false, nullsFirst: false }) 
          .limit(10)
        
        if (error) {
          setErrorMsg(error.message)
          console.error("Erreur Supabase detail:", error)
        } else {
          setFighters(data || [])
        }
      } catch (err: any) {
        setErrorMsg("Problème de connexion au serveur")
      } finally {
        setLoading(false)
      }
    }
    loadFighters()
  }, [])

  return (
    <div className="min-h-dvh bg-background text-foreground max-w-md mx-auto relative">
      <Header />
      <main className="pb-24">
        <LeagueBar />
        <LiveCard />

        {/* --- SECTION DES FIGHTERS (RANKING) --- */}
        <div className="px-4 py-2 border-y bg-muted/10 my-4">
          <p className="text-[10px] font-bold text-orange-500 uppercase tracking-wider mb-2">
            Classement Provisoire (Live Stats) :
          </p>
          
          {errorMsg && (
            <div className="text-xs text-red-500 p-2 bg-red-500/10 rounded mt-1">
              ⚠️ Erreur : {errorMsg}
            </div>
          )}

          {loading ? (
            <p className="text-xs text-muted-foreground animate-pulse italic">
              Synchronisation avec la base de données...
            </p>
          ) : fighters.length === 0 ? (
            <p className="text-xs text-muted-foreground italic">
              Aucun combattant trouvé dans la base.
            </p>
          ) : (
            <div className="mt-2 space-y-2">
              {fighters.map((f, i) => (
                <div key={i} className="text-xs py-2 px-3 bg-card border rounded-lg flex justify-between items-center shadow-sm hover:bg-muted/20 transition-colors">
                  <div className="flex flex-col">
                    <span className="font-bold text-foreground">
                      {i + 1}. {f.fighter || "Inconnu"}
                    </span>
                    <span className="text-[9px] text-muted-foreground uppercase">
                      {f.weight_class || 'Catégorie non définie'}
                    </span>
                  </div>
                  <div className="text-right flex items-center gap-2">
                    <div className="flex flex-col items-end">
                      <span className="font-mono font-bold text-green-500">
                        {f.wins ?? 0}W
                      </span>
                      <span className="font-mono text-[9px] text-red-500">
                        {f.losses ?? 0}L
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <NextFights />
        <FrNewsFeed />
        <FooterDisclaimer />
      </main>
      <BottomNav active="home" />
    </div>
  )
}