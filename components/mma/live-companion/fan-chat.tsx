"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import { MessageCircle, Send } from "lucide-react"

interface ChatMessage {
  id: number
  user: string
  initials: string
  color: string
  message: string
  isReaction: boolean
}

const userPool = [
  { user: "MMAFanatic99", initials: "MF", color: "#C8102E" },
  { user: "OctagonKing", initials: "OK", color: "#00B4D8" },
  { user: "GrappleGod", initials: "GG", color: "#7B2FF7" },
  { user: "SubmitOrQuit", initials: "SQ", color: "#FFB800" },
  { user: "KnockoutArtist", initials: "KA", color: "#FF6B35" },
  { user: "CageSide", initials: "CS", color: "#10B981" },
  { user: "FightNerd_EU", initials: "FN", color: "#E879F9" },
  { user: "StrikeForce", initials: "SF", color: "#F472B6" },
]

const messagePool = [
  "That takedown defense was insane!",
  "He's gassing out... Round 4 will be crucial",
  "10-9 Fighter A, clearly won that round",
  "The pressure is relentless right now",
  "Clean jab, he's setting up the cross",
  "What a scramble off the cage!",
  "Body shots are adding up",
  "Clinch control is winning this fight",
  "That leg kick looked painful",
  "Judges might have it close after R2",
  "Championship rounds coming up!",
  "Beautiful counter right hand",
  "Ground and pound from half guard",
  "He needs a finish to win this",
  "That was a 10-8 round for sure",
]

const reactions = [
  { emoji: "fire", label: "Fire" },
  { emoji: "fist", label: "KO" },
  { emoji: "100", label: "100" },
  { emoji: "eyes", label: "Eyes" },
  { emoji: "skull", label: "KO'd" },
]

const emojiMap: Record<string, string> = {
  fire: "\uD83D\uDD25",
  fist: "\uD83E\uDD1C",
  "100": "\uD83D\uDCAF",
  eyes: "\uD83D\uDC40",
  skull: "\uD83D\uDC80",
}

export function FanChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, user: "MMAFanatic99", initials: "MF", color: "#C8102E", message: "This fight is incredible! Both guys are bringing it", isReaction: false },
    { id: 2, user: "OctagonKing", initials: "OK", color: "#00B4D8", message: "10-9 Fighter A, better cage control", isReaction: false },
    { id: 3, user: "GrappleGod", initials: "GG", color: "#7B2FF7", message: "\uD83D\uDD25\uD83D\uDD25\uD83D\uDD25", isReaction: true },
  ])
  const [liveViewers] = useState(2431)
  const scrollRef = useRef<HTMLDivElement>(null)
  const idRef = useRef(4)

  const addMessage = useCallback(() => {
    const randomUser = userPool[Math.floor(Math.random() * userPool.length)]
    const isReaction = Math.random() < 0.25
    const msg: ChatMessage = {
      id: idRef.current++,
      ...randomUser,
      message: isReaction
        ? Array.from(
            { length: Math.floor(Math.random() * 3) + 1 },
            () => {
              const keys = Object.keys(emojiMap)
              return emojiMap[keys[Math.floor(Math.random() * keys.length)]]
            }
          ).join("")
        : messagePool[Math.floor(Math.random() * messagePool.length)],
      isReaction,
    }
    setMessages((prev) => [...prev.slice(-15), msg])
  }, [])

  useEffect(() => {
    const interval = setInterval(addMessage, 3000 + Math.random() * 2000)
    return () => clearInterval(interval)
  }, [addMessage])

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    })
  }, [messages])

  const handleReaction = (emoji: string) => {
    const msg: ChatMessage = {
      id: idRef.current++,
      user: "You",
      initials: "YO",
      color: "#C8102E",
      message: emojiMap[emoji],
      isReaction: true,
    }
    setMessages((prev) => [...prev.slice(-15), msg])
  }

  return (
    <section className="px-4 pt-3 pb-2" aria-label="Fan chat">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-3.5 h-3.5 text-primary" />
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Fan Chat
          </h2>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] text-muted-foreground font-medium tabular-nums">
            {liveViewers.toLocaleString()} watching
          </span>
        </div>
      </div>

      <div
        className="rounded-xl border border-border/50 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, var(--card) 0%, rgba(13,10,10,0.98) 100%)",
        }}
      >
        {/* Messages area */}
        <div
          ref={scrollRef}
          className="h-40 overflow-y-auto no-scrollbar p-3 space-y-2.5"
        >
          {messages.map((msg) => (
            <div key={msg.id} className="flex items-start gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
              {/* Avatar */}
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-[8px] font-bold flex-shrink-0 text-foreground"
                style={{
                  backgroundColor: `${msg.color}20`,
                  border: `1.5px solid ${msg.color}60`,
                }}
              >
                {msg.initials}
              </div>
              {/* Message */}
              <div className="flex-1 min-w-0">
                <span
                  className="text-[10px] font-bold mr-1.5"
                  style={{ color: msg.color }}
                >
                  {msg.user}
                </span>
                <span
                  className={`text-xs ${
                    msg.isReaction ? "text-lg leading-none" : "text-secondary-foreground"
                  }`}
                >
                  {msg.message}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Quick reactions bar */}
        <div className="flex items-center gap-1 px-3 py-2 border-t border-border/40">
          {reactions.map((r) => (
            <button
              key={r.emoji}
              onClick={() => handleReaction(r.emoji)}
              className="flex items-center justify-center w-9 h-8 rounded-lg bg-secondary/80 hover:bg-secondary active:scale-90 transition-all text-sm"
              aria-label={r.label}
            >
              {emojiMap[r.emoji]}
            </button>
          ))}
          <div className="flex-1" />
          <button
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/15 border border-primary/30 text-primary hover:bg-primary/20 transition-colors"
            aria-label="Send message"
          >
            <Send className="w-3 h-3" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Chat</span>
          </button>
        </div>
      </div>
    </section>
  )
}
