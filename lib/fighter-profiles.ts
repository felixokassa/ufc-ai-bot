import type { Fighter } from "./rankings-data"

export type Stance = "Orthodox" | "Southpaw" | "Switch"

export interface FightHistoryEntry {
  opponent: string
  result: "W" | "L" | "D"
  method: string
  round: number
  event: string
  league: string
  leagueColor: string
  date: string
}

export interface PerformanceStats {
  strikesLandedPerMin: number
  strikesAbsorbedPerMin: number
  takedownAvgPerFight: number
  takedownDefense: number
  avgFightTimeMin: number
  significantStrikeAcc: number
}

export interface FighterProfile extends Fighter {
  stance: Stance
  legReach: string
  flag: string
  beltHolder: boolean
  beltTitle?: string
  hometown: string
  gym: string
  fightHistory: FightHistoryEntry[]
  performance: PerformanceStats
}

const countryFlags: Record<string, string> = {
  RUS: "\u{1F1F7}\u{1F1FA}",
  AUS: "\u{1F1E6}\u{1F1FA}",
  ESP: "\u{1F1EA}\u{1F1F8}",
  USA: "\u{1F1FA}\u{1F1F8}",
  ZAF: "\u{1F1FF}\u{1F1E6}",
  SWE: "\u{1F1F8}\u{1F1EA}",
  POL: "\u{1F1F5}\u{1F1F1}",
  FRA: "\u{1F1EB}\u{1F1F7}",
  GEO: "\u{1F1EC}\u{1F1EA}",
  BRA: "\u{1F1E7}\u{1F1F7}",
  GBR: "\u{1F1EC}\u{1F1E7}",
}

export function getFlag(countryCode: string): string {
  return countryFlags[countryCode] || countryCode
}

export const fighterProfiles: FighterProfile[] = [
  {
    id: 1,
    name: "Islam Makhachev",
    nickname: "The Eagle's Student",
    country: "RUS",
    record: { wins: 29, losses: 1, draws: 0 },
    form: ["W", "W", "W", "W", "W"],
    weightClass: "Lightweight",
    league: "UFC",
    leagueColor: "#C8102E",
    stats: { striking: 88, grappling: 97, defense: 92, cardio: 94, power: 82, speed: 85 },
    age: 33,
    height: "5'10\"",
    reach: "70.5\"",
    winMethod: { ko: 13, sub: 11, dec: 5 },
    stance: "Southpaw",
    legReach: "40\"",
    flag: "RUS",
    beltHolder: true,
    beltTitle: "UFC Lightweight Champion",
    hometown: "Makhachkala, Dagestan",
    gym: "American Kickboxing Academy",
    performance: { strikesLandedPerMin: 4.62, strikesAbsorbedPerMin: 2.01, takedownAvgPerFight: 3.9, takedownDefense: 88, avgFightTimeMin: 12.4, significantStrikeAcc: 58 },
    fightHistory: [
      { opponent: "Dustin Poirier", result: "W", method: "Submission (D'Arce Choke)", round: 3, event: "UFC 302", league: "UFC", leagueColor: "#C8102E", date: "Jun 2024" },
      { opponent: "Alexander Volkanovski", result: "W", method: "Decision (Unanimous)", round: 5, event: "UFC 294", league: "UFC", leagueColor: "#C8102E", date: "Oct 2023" },
      { opponent: "Alexander Volkanovski", result: "W", method: "KO/TKO (Head Kick)", round: 1, event: "UFC 284", league: "UFC", leagueColor: "#C8102E", date: "Feb 2023" },
      { opponent: "Charles Oliveira", result: "W", method: "Submission (Arm Triangle)", round: 2, event: "UFC 280", league: "UFC", leagueColor: "#C8102E", date: "Oct 2022" },
      { opponent: "Bobby Green", result: "W", method: "TKO (Punches)", round: 1, event: "UFC Vegas 49", league: "UFC", leagueColor: "#C8102E", date: "Feb 2022" },
      { opponent: "Dan Hooker", result: "W", method: "Submission (Kimura)", round: 1, event: "UFC 267", league: "UFC", leagueColor: "#C8102E", date: "Oct 2021" },
      { opponent: "Thiago Moises", result: "W", method: "Submission (D'Arce)", round: 4, event: "UFC Vegas 31", league: "UFC", leagueColor: "#C8102E", date: "Jul 2021" },
      { opponent: "Drew Dober", result: "W", method: "KO/TKO (Punches)", round: 3, event: "UFC 259", league: "UFC", leagueColor: "#C8102E", date: "Mar 2021" },
      { opponent: "Davi Ramos", result: "W", method: "Decision (Unanimous)", round: 3, event: "UFC 263", league: "UFC", leagueColor: "#C8102E", date: "Sep 2019" },
      { opponent: "Arman Tsarukyan", result: "W", method: "Decision (Unanimous)", round: 3, event: "UFC Fight Night", league: "UFC", leagueColor: "#C8102E", date: "Apr 2019" },
    ],
  },
  {
    id: 2,
    name: "Alexander Volkanovski",
    nickname: "The Great",
    country: "AUS",
    record: { wins: 26, losses: 4, draws: 0 },
    form: ["W", "L", "L", "W", "W"],
    weightClass: "Featherweight",
    league: "UFC",
    leagueColor: "#C8102E",
    stats: { striking: 94, grappling: 85, defense: 90, cardio: 96, power: 78, speed: 90 },
    age: 36,
    height: "5'6\"",
    reach: "71.5\"",
    winMethod: { ko: 12, sub: 3, dec: 11 },
    stance: "Orthodox",
    legReach: "37\"",
    flag: "AUS",
    beltHolder: false,
    hometown: "Wollongong, Australia",
    gym: "City Kickboxing",
    performance: { strikesLandedPerMin: 6.22, strikesAbsorbedPerMin: 3.56, takedownAvgPerFight: 1.8, takedownDefense: 76, avgFightTimeMin: 18.1, significantStrikeAcc: 53 },
    fightHistory: [
      { opponent: "Ilia Topuria", result: "L", method: "KO/TKO (Punches)", round: 2, event: "UFC 298", league: "UFC", leagueColor: "#C8102E", date: "Feb 2024" },
      { opponent: "Islam Makhachev", result: "L", method: "Decision (Unanimous)", round: 5, event: "UFC 294", league: "UFC", leagueColor: "#C8102E", date: "Oct 2023" },
      { opponent: "Islam Makhachev", result: "L", method: "KO/TKO (Head Kick)", round: 1, event: "UFC 284", league: "UFC", leagueColor: "#C8102E", date: "Feb 2023" },
      { opponent: "Yair Rodriguez", result: "W", method: "Decision (Unanimous)", round: 5, event: "UFC 290", league: "UFC", leagueColor: "#C8102E", date: "Jul 2023" },
      { opponent: "Max Holloway", result: "W", method: "Decision (Unanimous)", round: 5, event: "UFC 276", league: "UFC", leagueColor: "#C8102E", date: "Jul 2022" },
    ],
  },
  {
    id: 3,
    name: "Ilia Topuria",
    nickname: "El Matador",
    country: "ESP",
    record: { wins: 16, losses: 0, draws: 0 },
    form: ["W", "W", "W", "W", "W"],
    weightClass: "Featherweight",
    league: "UFC",
    leagueColor: "#C8102E",
    stats: { striking: 93, grappling: 88, defense: 87, cardio: 88, power: 95, speed: 91 },
    age: 28,
    height: "5'7\"",
    reach: "69\"",
    winMethod: { ko: 8, sub: 4, dec: 4 },
    stance: "Orthodox",
    legReach: "38\"",
    flag: "ESP",
    beltHolder: true,
    beltTitle: "UFC Featherweight Champion",
    hometown: "Alicante, Spain",
    gym: "Team Topuria",
    performance: { strikesLandedPerMin: 5.84, strikesAbsorbedPerMin: 2.89, takedownAvgPerFight: 2.3, takedownDefense: 82, avgFightTimeMin: 10.8, significantStrikeAcc: 60 },
    fightHistory: [
      { opponent: "Max Holloway", result: "W", method: "Decision (Unanimous)", round: 5, event: "UFC 308", league: "UFC", leagueColor: "#C8102E", date: "Oct 2024" },
      { opponent: "Alexander Volkanovski", result: "W", method: "KO/TKO (Punches)", round: 2, event: "UFC 298", league: "UFC", leagueColor: "#C8102E", date: "Feb 2024" },
      { opponent: "Josh Emmett", result: "W", method: "Decision (Unanimous)", round: 3, event: "UFC 295", league: "UFC", leagueColor: "#C8102E", date: "Nov 2023" },
      { opponent: "Bryce Mitchell", result: "W", method: "Submission (Guillotine)", round: 2, event: "UFC 282", league: "UFC", leagueColor: "#C8102E", date: "Dec 2022" },
      { opponent: "Jai Herbert", result: "W", method: "KO/TKO (Punches)", round: 2, event: "UFC London", league: "UFC", leagueColor: "#C8102E", date: "Mar 2022" },
    ],
  },
  {
    id: 4,
    name: "Jon Jones",
    nickname: "Bones",
    country: "USA",
    record: { wins: 27, losses: 1, draws: 0 },
    form: ["W", "W", "W", "W", "W"],
    weightClass: "Heavyweight",
    league: "UFC",
    leagueColor: "#C8102E",
    stats: { striking: 92, grappling: 95, defense: 93, cardio: 88, power: 90, speed: 84 },
    age: 37,
    height: "6'4\"",
    reach: "84.5\"",
    winMethod: { ko: 10, sub: 7, dec: 10 },
    stance: "Orthodox",
    legReach: "45\"",
    flag: "USA",
    beltHolder: true,
    beltTitle: "UFC Heavyweight Champion",
    hometown: "Rochester, New York",
    gym: "Jackson Wink MMA",
    performance: { strikesLandedPerMin: 4.35, strikesAbsorbedPerMin: 1.98, takedownAvgPerFight: 1.9, takedownDefense: 94, avgFightTimeMin: 14.5, significantStrikeAcc: 57 },
    fightHistory: [
      { opponent: "Stipe Miocic", result: "W", method: "TKO (Spinning Back Kick)", round: 3, event: "UFC 309", league: "UFC", leagueColor: "#C8102E", date: "Nov 2024" },
      { opponent: "Ciryl Gane", result: "W", method: "Submission (Guillotine)", round: 1, event: "UFC 285", league: "UFC", leagueColor: "#C8102E", date: "Mar 2023" },
      { opponent: "Dominick Reyes", result: "W", method: "Decision (Unanimous)", round: 5, event: "UFC 247", league: "UFC", leagueColor: "#C8102E", date: "Feb 2020" },
      { opponent: "Thiago Santos", result: "W", method: "Decision (Split)", round: 5, event: "UFC 239", league: "UFC", leagueColor: "#C8102E", date: "Jul 2019" },
      { opponent: "Anthony Smith", result: "W", method: "Decision (Unanimous)", round: 5, event: "UFC 235", league: "UFC", leagueColor: "#C8102E", date: "Mar 2019" },
    ],
  },
  {
    id: 15,
    name: "Alex Pereira",
    nickname: "Poatan",
    country: "BRA",
    record: { wins: 12, losses: 2, draws: 0 },
    form: ["W", "W", "W", "W", "W"],
    weightClass: "Light Heavyweight",
    league: "UFC",
    leagueColor: "#C8102E",
    stats: { striking: 96, grappling: 62, defense: 79, cardio: 80, power: 98, speed: 88 },
    age: 37,
    height: "6'4\"",
    reach: "79\"",
    winMethod: { ko: 10, sub: 0, dec: 2 },
    stance: "Southpaw",
    legReach: "43\"",
    flag: "BRA",
    beltHolder: true,
    beltTitle: "UFC Light Heavyweight Champion",
    hometown: "Sao Paulo, Brazil",
    gym: "Glover Teixeira MMA",
    performance: { strikesLandedPerMin: 5.68, strikesAbsorbedPerMin: 4.12, takedownAvgPerFight: 0.3, takedownDefense: 68, avgFightTimeMin: 9.2, significantStrikeAcc: 56 },
    fightHistory: [
      { opponent: "Khalil Rountree", result: "W", method: "TKO (Punches)", round: 4, event: "UFC 307", league: "UFC", leagueColor: "#C8102E", date: "Oct 2024" },
      { opponent: "Jiri Prochazka", result: "W", method: "KO (Head Kick)", round: 2, event: "UFC 303", league: "UFC", leagueColor: "#C8102E", date: "Jun 2024" },
      { opponent: "Jamahal Hill", result: "W", method: "KO (Punches)", round: 1, event: "UFC 300", league: "UFC", leagueColor: "#C8102E", date: "Apr 2024" },
      { opponent: "Jiri Prochazka", result: "W", method: "TKO (Punches)", round: 2, event: "UFC 295", league: "UFC", leagueColor: "#C8102E", date: "Nov 2023" },
      { opponent: "Israel Adesanya", result: "W", method: "KO (Pereira Left Hook)", round: 2, event: "UFC 287", league: "UFC", leagueColor: "#C8102E", date: "Apr 2023" },
    ],
  },
  {
    id: 14,
    name: "Tom Aspinall",
    nickname: "The Honey Badger",
    country: "GBR",
    record: { wins: 15, losses: 3, draws: 0 },
    form: ["W", "W", "W", "W", "W"],
    weightClass: "Heavyweight",
    league: "UFC",
    leagueColor: "#C8102E",
    stats: { striking: 91, grappling: 83, defense: 82, cardio: 84, power: 96, speed: 92 },
    age: 31,
    height: "6'5\"",
    reach: "78\"",
    winMethod: { ko: 10, sub: 2, dec: 3 },
    stance: "Orthodox",
    legReach: "44\"",
    flag: "GBR",
    beltHolder: false,
    hometown: "Salford, England",
    gym: "Team Kaobon",
    performance: { strikesLandedPerMin: 5.92, strikesAbsorbedPerMin: 2.45, takedownAvgPerFight: 0.8, takedownDefense: 71, avgFightTimeMin: 6.5, significantStrikeAcc: 61 },
    fightHistory: [
      { opponent: "Curtis Blaydes", result: "W", method: "KO (Punches)", round: 1, event: "UFC 304", league: "UFC", leagueColor: "#C8102E", date: "Jul 2024" },
      { opponent: "Sergei Pavlovich", result: "W", method: "KO (Punches)", round: 1, event: "UFC 295", league: "UFC", leagueColor: "#C8102E", date: "Nov 2023" },
      { opponent: "Marcin Tybura", result: "W", method: "TKO (Punches)", round: 1, event: "UFC London", league: "UFC", leagueColor: "#C8102E", date: "Mar 2023" },
      { opponent: "Curtis Blaydes", result: "L", method: "TKO (Knee Injury)", round: 1, event: "UFC London", league: "UFC", leagueColor: "#C8102E", date: "Jul 2022" },
      { opponent: "Alexander Volkov", result: "W", method: "Submission (Arm Triangle)", round: 2, event: "UFC London", league: "UFC", leagueColor: "#C8102E", date: "Mar 2022" },
    ],
  },
  {
    id: 9,
    name: "Salahdine Parnasse",
    nickname: "The Moroccan Devil",
    country: "FRA",
    record: { wins: 19, losses: 1, draws: 1 },
    form: ["W", "W", "D", "W", "W"],
    weightClass: "Featherweight",
    league: "Hexagone",
    leagueColor: "#FF6B35",
    stats: { striking: 87, grappling: 84, defense: 83, cardio: 92, power: 81, speed: 88 },
    age: 28,
    height: "5'9\"",
    reach: "71\"",
    winMethod: { ko: 7, sub: 5, dec: 7 },
    stance: "Orthodox",
    legReach: "39\"",
    flag: "FRA",
    beltHolder: true,
    beltTitle: "Hexagone Featherweight Champion",
    hometown: "Paris, France",
    gym: "MMA Factory Paris",
    performance: { strikesLandedPerMin: 5.10, strikesAbsorbedPerMin: 3.20, takedownAvgPerFight: 2.5, takedownDefense: 79, avgFightTimeMin: 11.0, significantStrikeAcc: 51 },
    fightHistory: [
      { opponent: "Thibaut Gouti", result: "W", method: "Decision (Unanimous)", round: 3, event: "Hexagone MMA 15", league: "Hexagone", leagueColor: "#FF6B35", date: "Dec 2024" },
      { opponent: "Damien Lapilus", result: "W", method: "KO (Punches)", round: 2, event: "Hexagone MMA 12", league: "Hexagone", leagueColor: "#FF6B35", date: "Sep 2024" },
      { opponent: "Kevin Petshi", result: "D", method: "Draw (Split)", round: 3, event: "ARES FC 19", league: "ARES", leagueColor: "#FFB800", date: "Jun 2024" },
      { opponent: "Nathan Greyson", result: "W", method: "Submission (RNC)", round: 2, event: "Hexagone MMA 9", league: "Hexagone", leagueColor: "#FF6B35", date: "Mar 2024" },
      { opponent: "Mochamed Machaev", result: "W", method: "Decision (Unanimous)", round: 3, event: "ARES FC 15", league: "ARES", leagueColor: "#FFB800", date: "Dec 2023" },
    ],
  },
  {
    id: 7,
    name: "Mateusz Gamrot",
    nickname: "Gamer",
    country: "POL",
    record: { wins: 23, losses: 2, draws: 0 },
    form: ["W", "W", "W", "W", "L"],
    weightClass: "Lightweight",
    league: "KSW",
    leagueColor: "#00B4D8",
    stats: { striking: 85, grappling: 91, defense: 86, cardio: 90, power: 76, speed: 87 },
    age: 34,
    height: "5'9\"",
    reach: "70\"",
    winMethod: { ko: 5, sub: 12, dec: 6 },
    stance: "Switch",
    legReach: "39\"",
    flag: "POL",
    beltHolder: false,
    hometown: "Warsaw, Poland",
    gym: "Ankos MMA",
    performance: { strikesLandedPerMin: 4.80, strikesAbsorbedPerMin: 3.10, takedownAvgPerFight: 3.2, takedownDefense: 85, avgFightTimeMin: 13.6, significantStrikeAcc: 49 },
    fightHistory: [
      { opponent: "Justin Gaethje", result: "W", method: "Decision (Unanimous)", round: 3, event: "UFC 299", league: "UFC", leagueColor: "#C8102E", date: "Mar 2024" },
      { opponent: "Rafael Fiziev", result: "W", method: "Decision (Unanimous)", round: 3, event: "UFC Fight Night", league: "UFC", leagueColor: "#C8102E", date: "Dec 2023" },
      { opponent: "Jalin Turner", result: "W", method: "Submission (Guillotine)", round: 2, event: "UFC 285", league: "UFC", leagueColor: "#C8102E", date: "Mar 2023" },
      { opponent: "Arman Tsarukyan", result: "L", method: "Decision (Unanimous)", round: 3, event: "UFC Vegas 57", league: "UFC", leagueColor: "#C8102E", date: "Jun 2022" },
      { opponent: "Norman Parke", result: "W", method: "KO (Punches)", round: 2, event: "KSW 56", league: "KSW", leagueColor: "#00B4D8", date: "Dec 2020" },
    ],
  },
]

export function getFighterProfile(id: number): FighterProfile | undefined {
  return fighterProfiles.find((f) => f.id === id)
}
