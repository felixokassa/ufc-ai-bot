"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { CompanionHeader } from "@/components/mma/live-companion/companion-header";
import { FightClock } from "@/components/mma/live-companion/fight-clock";
import { ScoringButtons, type RoundScore } from "@/components/mma/live-companion/scoring-buttons";
import { RoundHistory } from "@/components/mma/live-companion/round-history";
import { CommunitySentiment } from "@/components/mma/live-companion/community-sentiment";
import { FanChat } from "@/components/mma/live-companion/fan-chat";

const supabase = createClient();

// --- 1. METS CETTE FONCTION ICI (EN DEHORS DE LA PAGE) ---
function AdminControls({ fight }: any) {
  const updateDB = async (updates: any) => {
    const { createClient } = await import("@/lib/supabase/client");
    const supabase = createClient();
    await supabase.from("fights").update(updates).eq("id", fight.id);
  };

  return (
    <div className="w-full px-4 mt-6 flex flex-col gap-3">
      <button
        onClick={() => updateDB({ 
          current_round: (fight.current_round % 5) + 1, 
          time_remaining: 300, 
          is_paused: true 
        })}
        className="w-full py-3 rounded-xl border border-zinc-800 bg-zinc-900/50 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] text-zinc-500"
      >
        Advance to Round {fight.current_round < 5 ? fight.current_round + 1 : 1}
      </button>
      {/* ... reste de tes boutons de contrôle */}
    </div>
  );
}

export default function LiveCompanionPage() {
  const [fight, setFight] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [roundScores, setRoundScores] = useState<RoundScore[]>([]);

  // 1. Récupération initiale + Real-time
  useEffect(() => {
    const fetchFight = async () => {
      const { data, error } = await supabase
        .from("fights")
        .select("*")
        .limit(1)
        .maybeSingle();

      if (data) {
        setFight(data);
        // Initialisation des scores (vide par défaut)
        setRoundScores(Array.from({ length: 5 }, (_, i) => ({
          round: i + 1,
          fighter: null,
          score: null,
        })));
      }
      setLoading(false);
    };

    fetchFight();

    // Ecoute des changements (Start/Pause/Chrono) depuis Supabase
    const channel = supabase
      .channel("live-fights")
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "fights" },
        (payload) => {
          setFight((prev: any) => ({ ...prev, ...payload.new }));
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // 2. Logique locale du Chrono pour la fluidité visuelle
  useEffect(() => {
    let interval: any;
    if (fight && !fight.is_paused && fight.time_remaining > 0) {
      interval = setInterval(() => {
        setFight((prev: any) => ({
          ...prev,
          time_remaining: Math.max(0, prev.time_remaining - 1),
        }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [fight?.is_paused, fight?.time_remaining]);

  // 3. Gestion du score utilisateur (Local)
  const handleScore = useCallback(
    (fighter: "A" | "B", score: "10-9" | "10-8") => {
      if (!fight) return;
      setRoundScores((prev) =>
        prev.map((rs) => {
          if (rs.round !== fight.current_round) return rs;
          if (rs.fighter === fighter && rs.score === score) {
            return { ...rs, fighter: null, score: null };
          }
          return { ...rs, fighter, score };
        })
      );
    },
    [fight?.current_round]
  );

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Connexion live...</div>;
  if (!fight) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Aucun combat actif.</div>;

  return (
    <div className="min-h-dvh bg-background text-foreground max-w-md mx-auto relative border-x border-border/10">
      {/* Header avec données dynamiques */}
      <CompanionHeader
        event="UFC LIVE"
        league="UFC"
        leagueColor="#C8102E"
        weightClass="Main Event"
      />

      <main className="pb-8">
        {/* Horloge reliée à Supabase */}
        <FightClock
  seconds={Number(fight.time_remaining) || 0} 
  isPaused={fight.is_paused}
/>


        <div className="px-4">
          <div className="h-px bg-border/40" />
        </div>

        {/* Boutons de Score avec les vrais noms */}
        <ScoringButtons
          fighterA={{ name: fight.fighter_a, country: "USA" }}
          fighterB={{ name: fight.fighter_b, country: "UK" }}
          currentRound={fight.current_round}
          roundScores={roundScores}
          onScore={handleScore}
        />
{/* LE BOUTON QUI MANQUE POUR LE DESIGN v0 */}
        {fight.current_round < 5 && (
          <div className="px-4 pb-2">
            <button
              onClick={async () => {
                await supabase
                  .from("fights")
                  .update({ 
                    current_round: fight.current_round + 1,
                    time_remaining: 300 
                  })
                  .eq("id", fight.id);
              }}
              className="w-full py-2 rounded-lg border border-border/60 bg-secondary/60 text-xs font-bold text-muted-foreground uppercase tracking-wider hover:bg-secondary hover:text-foreground transition-all"
            >
              Advance to Round {fight.current_round + 1}
            </button>
          </div>
        )}
        <div className="px-4 py-1">
          <div className="h-px bg-border/40" />
        </div>

        {/* Historique des rounds */}
        <RoundHistory
          roundScores={roundScores}
          currentRound={fight.current_round}
          fighterAName={fight.fighter_a}
          fighterBName={fight.fighter_b}
        />

        <div className="px-4 py-1">
          <div className="h-px bg-border/40" />
        </div>

        {/* Sentiment de la communauté */}
        

        {/* Chat en direct */}
        <FanChat />
      </main>

      {/* Mini Panneau Admin flottant (Optionnel pour toi seul) */}
      <div className="fixed bottom-4 right-4 opacity-20 hover:opacity-100 transition-opacity">
         <button 
           onClick={async () => {
             await supabase.from("fights").update({ is_paused: !fight.is_paused }).eq("id", fight.id)
           }}
           className="bg-zinc-800 p-2 rounded-full text-[10px]"
         >
           {fight.is_paused ? "PLAY" : "PAUSE"}
         </button>
      </div>
    </div>
  );
}