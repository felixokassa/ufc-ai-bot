"use server"

import { createClient } from "@/lib/supabase/server"

// ELO calculation constants
const K_FACTOR = 32

function calculateEloChange(
  winnerElo: number,
  loserElo: number,
  method: string
): number {
  const expectedScore = 1 / (1 + Math.pow(10, (loserElo - winnerElo) / 400))
  let kMultiplier = 1

  // Bonus for finishes
  if (method === "KO/TKO") kMultiplier = 1.2
  if (method === "Submission") kMultiplier = 1.15

  return Math.round(K_FACTOR * kMultiplier * (1 - expectedScore))
}

export type SubmitResultState = {
  success: boolean
  message: string
  eloChange?: number
  winnerId?: number
} | null

export async function submitFightResult(
  _prevState: SubmitResultState,
  formData: FormData
): Promise<SubmitResultState> {
  const supabase = await createClient()

  const fightId = Number(formData.get("fightId"))
  const winnerId = Number(formData.get("winnerId"))
  const method = formData.get("method") as string
  const roundEnded = Number(formData.get("roundEnded"))

  if (!fightId || !winnerId || !method || !roundEnded) {
    return { success: false, message: "All fields are required." }
  }

  // Fetch the fight with fighter data
  const { data: fight, error: fightError } = await supabase
    .from("fights")
    .select("*")
    .eq("id", fightId)
    .single()

  if (fightError || !fight) {
    return { success: false, message: "Fight not found." }
  }

  if (fight.status === "completed") {
    return { success: false, message: "This fight has already been scored." }
  }

  const loserId =
    winnerId === fight.fighter_a_id ? fight.fighter_b_id : fight.fighter_a_id

  // Fetch both fighters
  const { data: fighters, error: fErr } = await supabase
    .from("fighters")
    .select("*")
    .in("id", [winnerId, loserId])

  if (fErr || !fighters || fighters.length < 2) {
    return { success: false, message: "Could not fetch fighters." }
  }

  const winner = fighters.find((f) => f.id === winnerId)!
  const loser = fighters.find((f) => f.id === loserId)!

  const eloChange = calculateEloChange(winner.elo_rating, loser.elo_rating, method)

  // Update winner ELO and record
  const { error: wErr } = await supabase
    .from("fighters")
    .update({
      elo_rating: winner.elo_rating + eloChange,
      wins: winner.wins + 1,
      updated_at: new Date().toISOString(),
    })
    .eq("id", winnerId)

  if (wErr) {
    return { success: false, message: "Failed to update winner." }
  }

  // Update loser ELO and record
  const { error: lErr } = await supabase
    .from("fighters")
    .update({
      elo_rating: Math.max(1000, loser.elo_rating - eloChange),
      losses: loser.losses + 1,
      updated_at: new Date().toISOString(),
    })
    .eq("id", loserId)

  if (lErr) {
    return { success: false, message: "Failed to update loser." }
  }

  // Mark fight as completed
  const { error: fUpdateErr } = await supabase
    .from("fights")
    .update({
      winner_id: winnerId,
      method,
      round_ended: roundEnded,
      elo_change: eloChange,
      status: "completed",
      updated_at: new Date().toISOString(),
    })
    .eq("id", fightId)

  if (fUpdateErr) {
    return { success: false, message: "Failed to update fight." }
  }

  return {
    success: true,
    message: `Result submitted! ${winner.name} gains +${eloChange} ELO.`,
    eloChange,
    winnerId,
  }
}
