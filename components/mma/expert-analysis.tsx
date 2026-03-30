"use client"

import { useMemo } from "react"
import { Brain, Target, Shield, Zap, AlertTriangle } from "lucide-react"
import type { FighterProfile } from "@/lib/fighter-profiles"

interface ExpertAnalysisProps {
  fighter: FighterProfile
}

interface AnalysisSection {
  icon: typeof Brain
  title: string
  content: string
}

/**
 * Generates AI-style expert analysis based on fighter data.
 * In production this would come from a real analysis API or AI model.
 */
function generateAnalysis(fighter: FighterProfile): AnalysisSection[] {
  const { stats, record, winMethod, performance, fightHistory } = fighter
  const totalWins = record.wins
  const koRate = totalWins > 0 ? Math.round((winMethod.ko / totalWins) * 100) : 0
  const subRate = totalWins > 0 ? Math.round((winMethod.sub / totalWins) * 100) : 0
  const decRate = totalWins > 0 ? Math.round((winMethod.dec / totalWins) * 100) : 0

  let streak = 0
  for (const r of fighter.form) {
    if (r === "W") streak++
    else break
  }

  // Determine primary style
  let primaryStyle = "well-rounded"
  if (stats.striking >= 90 && stats.grappling < 75) primaryStyle = "elite striker"
  else if (stats.grappling >= 90 && stats.striking < 80) primaryStyle = "dominant grappler"
  else if (stats.striking >= 88 && stats.grappling >= 88) primaryStyle = "complete martial artist"
  else if (stats.power >= 93) primaryStyle = "devastating knockout artist"

  // Offensive summary
  const offenseSummary = `${fighter.name} is a ${primaryStyle} with ${record.wins}-${record.losses}-${record.draws} professional record. ${
    koRate > 50
      ? `With ${koRate}% of wins by KO/TKO, the striking power is the primary weapon. Landing ${performance.strikesLandedPerMin.toFixed(1)} significant strikes per minute at ${performance.significantStrikeAcc}% accuracy shows elite-level precision.`
      : subRate > 40
        ? `A submission specialist with ${subRate}% of victories coming on the ground. The grappling pressure averaging ${performance.takedownAvgPerFight.toFixed(1)} takedowns per fight makes this fighter a constant threat in the clinch and on the mat.`
        : `A versatile fighter with a balanced approach: ${koRate}% KO, ${subRate}% submission, and ${decRate}% decision wins. This unpredictability makes game-planning extremely difficult for opponents.`
  }`

  // Defensive read
  const defenseRead = `${
    performance.takedownDefense >= 85
      ? `Takedown defense sits at an elite ${performance.takedownDefense}%, making it nearly impossible to force the fight to the ground.`
      : performance.takedownDefense >= 70
        ? `Takedown defense at ${performance.takedownDefense}% is solid, though high-level wrestlers may find opportunities.`
        : `Takedown defense of ${performance.takedownDefense}% represents a potential vulnerability against elite grapplers.`
  } ${
    performance.strikesAbsorbedPerMin < 2.5
      ? `Absorbing only ${performance.strikesAbsorbedPerMin.toFixed(1)} strikes per minute demonstrates exceptional head movement and distance management.`
      : performance.strikesAbsorbedPerMin < 4.0
        ? `At ${performance.strikesAbsorbedPerMin.toFixed(1)} strikes absorbed per minute, the defensive awareness is adequate but not elite.`
        : `Absorbing ${performance.strikesAbsorbedPerMin.toFixed(1)} strikes per minute suggests a willingness to trade, which carries inherent risk at the highest level.`
  }`

  // Momentum
  const recentResults = fightHistory.slice(0, 5)
  const recentWins = recentResults.filter((f) => f.result === "W").length
  const momentumText =
    streak >= 5
      ? `Currently on a dominant ${streak}-fight winning streak, ${fighter.name} is arguably at peak form. The recent victories include finishes and championship-level performances that signal a fighter operating at the highest possible level.`
      : streak >= 3
        ? `Riding a ${streak}-fight win streak, the trajectory is clearly upward. Recent opponents have included high-caliber competition, and the consistency of performance suggests championship-level readiness.`
        : recentWins >= 4
          ? `With ${recentWins} wins in the last 5 outings, the overall form is strong despite occasional setbacks. The quality of opposition faced adds context to the occasional loss.`
          : `Recent form shows ${recentWins} wins in 5 fights. While the talent ceiling is evident from the overall body of work, consistency at the elite level remains an area to watch.`

  // Vulnerability
  const weakestStat = Object.entries(stats).reduce((a, b) =>
    a[1] < b[1] ? a : b
  )
  const vulnerabilityText = `The primary area to exploit is ${weakestStat[0]} (rated ${weakestStat[1]}/100). ${
    weakestStat[0] === "grappling"
      ? "A relentless wrestler with chain takedowns could neutralize the striking advantage and force uncomfortable scrambles."
      : weakestStat[0] === "cardio"
        ? "Late-round pressure could prove decisive. Opponents who can survive early fireworks may find significant advantages in championship rounds."
        : weakestStat[0] === "defense"
          ? "Defensively there are gaps that sharp counter-strikers or opportunistic grapplers can exploit with proper timing."
          : weakestStat[0] === "striking"
            ? "Standing at range against a high-volume striker could expose limitations in boxing technique and footwork."
            : `Improving ${weakestStat[0]} would round out an already impressive skillset and close the remaining competitive gaps.`
  }`

  return [
    { icon: Target, title: "Offensive Profile", content: offenseSummary },
    { icon: Shield, title: "Defensive Assessment", content: defenseRead },
    { icon: Zap, title: "Momentum Read", content: momentumText },
    { icon: AlertTriangle, title: "Key Vulnerability", content: vulnerabilityText },
  ]
}

export function ExpertAnalysis({ fighter }: ExpertAnalysisProps) {
  const sections = useMemo(() => generateAnalysis(fighter), [fighter])

  return (
    <section className="px-4" aria-label="Expert analysis">
      <div className="flex items-center gap-2 mb-3">
        <Brain className="w-4 h-4 text-primary" />
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Expert Analysis
        </h2>
      </div>
      <div className="space-y-3">
        {sections.map(({ icon: Icon, title, content }) => (
          <div
            key={title}
            className="rounded-xl border border-border/50 bg-card p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <Icon className="w-3.5 h-3.5 text-primary" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                {title}
              </h3>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {content}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
