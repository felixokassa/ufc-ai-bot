"use client"

import type { UserPrediction, PredictableFight } from "@/lib/predictions-data"

interface ShareButtonsProps {
  predictions: UserPrediction[]
  fights: PredictableFight[]
  points: number
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9a6.33 6.33 0 00-.79-.05A6.34 6.34 0 003.15 15.3a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.72a8.2 8.2 0 004.76 1.52V6.78a4.85 4.85 0 01-1-.09z" />
    </svg>
  )
}

function buildShareText(predictions: UserPrediction[], fights: PredictableFight[], points: number): string {
  const completedCount = predictions.filter((p) => p.winner).length
  const lines = predictions
    .filter((p) => p.winner)
    .map((p) => {
      const fight = fights.find((f) => f.id === p.fightId)
      if (!fight) return ""
      const winner = p.winner === "A" ? fight.fighterA.name : fight.fighterB.name
      return `${winner} by ${p.method ?? "?"} R${p.round ?? "?"}`
    })
    .filter(Boolean)
    .slice(0, 3)

  return `My MMA Fight Lab Predictions (${completedCount}/${fights.length}):\n${lines.join("\n")}\nMax ${points} pts\n\n#MMAFightLab #MMA`
}

export function ShareButtons({ predictions, fights, points }: ShareButtonsProps) {
  const completedCount = predictions.filter((p) => p.winner).length

  const handleShareX = () => {
    const text = buildShareText(predictions, fights, points)
    const url = `https://x.com/intent/tweet?text=${encodeURIComponent(text)}`
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const handleShareTikTok = () => {
    const text = buildShareText(predictions, fights, points)
    navigator.clipboard.writeText(text)
    alert("Prediction copied to clipboard! Paste it into your TikTok caption.")
  }

  if (completedCount === 0) return null

  return (
    <div className="flex items-center gap-2" role="group" aria-label="Share predictions">
      <button
        onClick={handleShareX}
        className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border/50 bg-secondary/80 text-xs font-semibold text-foreground transition-all hover:bg-secondary hover:border-border"
        aria-label="Share predictions on X"
      >
        <XIcon className="w-3.5 h-3.5" />
        Share
      </button>
      <button
        onClick={handleShareTikTok}
        className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border/50 bg-secondary/80 text-xs font-semibold text-foreground transition-all hover:bg-secondary hover:border-border"
        aria-label="Copy predictions for TikTok"
      >
        <TikTokIcon className="w-3.5 h-3.5" />
        TikTok
      </button>
    </div>
  )
}
