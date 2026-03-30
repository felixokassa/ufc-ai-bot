// -------------------------------------------------------------------
// Predictions Data Layer — props-ready for Supabase/API integration
// Replace mock data with real fetches; scoring algo kept pure.
// -------------------------------------------------------------------

export interface LeaderboardUser {
  rank: number
  username: string
  avatar: string          // initials fallback
  correctPicks: number
  totalPicks: number
  points: number
  accuracy: number        // 0-100
  streak: number
  isPremium: boolean
}

export interface PredictableFight {
  id: number
  league: string
  leagueColor: string
  event: string
  date: string
  location: string
  weightClass: string
  isTitle: boolean
  fighterA: { name: string; record: string; country: string; koRate: number; subRate: number }
  fighterB: { name: string; record: string; country: string; koRate: number; subRate: number }
  aiHint: { favored: "A" | "B"; confidence: number; method: string; reasoning: string }
  odds: { fighterA: string; fighterB: string; source: string }
}

export interface UserPrediction {
  fightId: number
  winner: "A" | "B" | null
  method: "KO/TKO" | "Submission" | "Decision" | null
  round: number | null
}

/** Scoring: +10 winner, +5 method, +3 round */
export function scorePrediction(
  prediction: UserPrediction,
  result: { winner: "A" | "B"; method: string; round: number }
): number {
  let pts = 0
  if (prediction.winner === result.winner) pts += 10
  if (prediction.method && prediction.method === result.method) pts += 5
  if (prediction.round && prediction.round === result.round) pts += 3
  return pts
}

// -- Mock Leaderboard (Top 10 by accuracy %) -------------------------

export const mockLeaderboard: LeaderboardUser[] = [
  { rank: 1, username: "KhabibFan99", avatar: "KF", correctPicks: 48, totalPicks: 52, points: 624, accuracy: 92, streak: 11, isPremium: true },
  { rank: 2, username: "OctagonOracle", avatar: "OO", correctPicks: 41, totalPicks: 46, points: 578, accuracy: 89, streak: 7, isPremium: true },
  { rank: 3, username: "MMAAnalyst_FR", avatar: "MA", correctPicks: 39, totalPicks: 45, points: 551, accuracy: 87, streak: 5, isPremium: false },
  { rank: 4, username: "BonesJones_DC", avatar: "BJ", correctPicks: 37, totalPicks: 44, points: 502, accuracy: 84, streak: 3, isPremium: false },
  { rank: 5, username: "GrappleKing", avatar: "GK", correctPicks: 35, totalPicks: 42, points: 487, accuracy: 83, streak: 4, isPremium: true },
  { rank: 6, username: "StrikeSensei", avatar: "SS", correctPicks: 34, totalPicks: 42, points: 461, accuracy: 81, streak: 2, isPremium: false },
  { rank: 7, username: "CageSideVIP", avatar: "CV", correctPicks: 32, totalPicks: 40, points: 440, accuracy: 80, streak: 6, isPremium: true },
  { rank: 8, username: "SubmitOrDie", avatar: "SD", correctPicks: 31, totalPicks: 40, points: 418, accuracy: 78, streak: 1, isPremium: false },
  { rank: 9, username: "RoundOneKO", avatar: "RK", correctPicks: 30, totalPicks: 39, points: 405, accuracy: 77, streak: 3, isPremium: false },
  { rank: 10, username: "FightLabPro", avatar: "FL", correctPicks: 29, totalPicks: 38, points: 390, accuracy: 76, streak: 2, isPremium: true },
]

// -- Mock Predictable Fights (Updated with your requested matchups) ---

export const predictableFights: PredictableFight[] = [
  {
    id: 1,
    league: "KSW",
    leagueColor: "#00B4D8",
    event: "KSW 116",
    date: "2026-03-21T19:00:00Z",
    location: "Warsaw, Poland",
    weightClass: "Welterweight Title",
    isTitle: true,
    fighterA: { name: "A. Bartosinski", record: "15-0-0", country: "POL", koRate: 73, subRate: 13 },
    fighterB: { name: "M. Fleminas", record: "13-5-0", country: "LAT", koRate: 38, subRate: 15 },
    aiHint: { favored: "A", confidence: 82, method: "KO/TKO", reasoning: "Le champion invaincu possède une puissance de frappe trop importante pour Fleminas." },
    odds: { fighterA: "-450", fighterB: "+350", source: "Unibet" },
  },
  {
    id: 2,
    league: "PFL",
    leagueColor: "#7B2FF7",
    event: "PFL Madrid",
    date: "2026-04-10T20:00:00Z",
    location: "Madrid, Spain",
    weightClass: "Middleweight",
    isTitle: false,
    fighterA: { name: "C. Van Steenis", record: "15-3-0", country: "NLD", koRate: 33, subRate: 40 },
    fighterB: { name: "F. Edwards", record: "13-3-0", country: "GBR", koRate: 31, subRate: 8 },
    aiHint: { favored: "B", confidence: 55, method: "Decision", reasoning: "Edwards a l'avantage de la portée et du volume de frappe sur 3 rounds." },
    odds: { fighterA: "+110", fighterB: "-135", source: "PFL Stats" },
  },
  {
    id: 3,
    league: "UFC",
    leagueColor: "#C8102E",
    event: "UFC Vegas 115",
    date: "2026-03-28T22:00:00Z",
    location: "Apex, Las Vegas",
    weightClass: "Lightweight",
    isTitle: false,
    fighterA: { name: "R. Moicano", record: "20-5-1", country: "BRA", koRate: 5, subRate: 55 },
    fighterB: { name: "C. Duncan", record: "12-2-0", country: "SCO", koRate: 67, subRate: 8 },
    aiHint: { favored: "A", confidence: 72, method: "Submission", reasoning: "Moicano 'wants money' et son jiu-jitsu est d'un niveau bien supérieur à celui de Duncan." },
    odds: { fighterA: "-210", fighterB: "+175", source: "DraftKings" },
  },
  {
    id: 4,
    league: "ARES",
    leagueColor: "#FFB800",
    event: "ARES 40",
    date: "2026-03-22T19:00:00Z",
    location: "Paris, France",
    weightClass: "Heavyweight",
    isTitle: false,
    fighterA: { name: "A. Begai", record: "6-0-0", country: "FRA", koRate: 83, subRate: 0 },
    fighterB: { name: "M. Diakhate", record: "5-1-0", country: "FRA", koRate: 60, subRate: 20 },
    aiHint: { favored: "A", confidence: 68, method: "KO/TKO", reasoning: "Duel de puncheurs. L'invincibilité de Begai et son explosivité font la différence." },
    odds: { fighterA: "-155", fighterB: "+125", source: "Betclic" },
  },
  {
    id: 5,
    league: "UFC",
    leagueColor: "#C8102E",
    event: "UFC 327",
    date: "2026-05-16T04:00:00Z",
    location: "Las Vegas, NV",
    weightClass: "Light Heavyweight",
    isTitle: false,
    fighterA: { name: "J. Prochazka", record: "31-5-1", country: "CZE", koRate: 81, subRate: 10 },
    fighterB: { name: "C. Ulberg", record: "11-1-0", country: "NZL", koRate: 64, subRate: 0 },
    aiHint: { favored: "B", confidence: 52, method: "KO/TKO", reasoning: "Ulberg est plus précis techniquement face au style sauvage et risqué de Jiri." },
    odds: { fighterA: "-110", fighterB: "-110", source: "UFC Odds" },
  },
  {
    id: 6,
    league: "KSW",
    leagueColor: "#00B4D8",
    event: "KSW 117",
    date: "2026-05-02T19:00:00Z",
    location: "Gliwice, Poland",
    weightClass: "Middleweight",
    isTitle: false,
    fighterA: { name: "P. Pawlak", record: "23-4-1", country: "POL", koRate: 48, subRate: 13 },
    fighterB: { name: "M. Khalidov", record: "37-8-2", country: "POL", koRate: 46, subRate: 43 },
    aiHint: { favored: "A", confidence: 61, method: "Decision", reasoning: "Pawlak est plus jeune et capable de maintenir un rythme que la légende Khalidov aura du mal à suivre." },
    odds: { fighterA: "-190", fighterB: "+160", source: "Fortuna" },
  },
]