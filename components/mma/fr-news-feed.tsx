"use client"

import { useState } from "react"
import { useI18n } from "@/lib/i18n"
import { useUpgrade } from "@/components/mma/upgrade-modal"
import {
  Newspaper,
  Calendar,
  ChevronRight,
  ExternalLink,
  Crown,
  Lock,
} from "lucide-react"

interface NewsArticle {
  id: number
  title: string
  titleFr: string
  excerpt: string
  excerptFr: string
  source: string
  league: string
  leagueColor: string
  date: string
  isProOnly: boolean
}

/**
 * Mock news data — in production replace with Hexagone/ARES API
 */
const mockNews: NewsArticle[] = [
  {
    id: 1,
    title: "ARES FC 22 Full Card Announced: Paris Accor Arena, March 22",
    titleFr: "ARES FC 22 Carte Compl\u00E8te Annonc\u00E9e : Accor Arena Paris, 22 Mars",
    excerpt: "The biggest ARES event of 2026 features 12 bouts including a lightweight title fight. Saint-Denis headlines.",
    excerptFr: "Le plus grand \u00E9v\u00E9nement ARES de 2026 avec 12 combats dont un combat pour le titre des poids l\u00E9gers. Saint-Denis en t\u00EAte d'affiche.",
    source: "ARES FC",
    league: "ARES",
    leagueColor: "#FFB800",
    date: "Feb 18, 2026",
    isProOnly: false,
  },
  {
    id: 2,
    title: "Hexagone MMA 20: Lyon LDLC Arena Sells Out in 48 Hours",
    titleFr: "Hexagone MMA 20 : La LDLC Arena de Lyon affiche complet en 48 heures",
    excerpt: "Parnasse vs Silva main event driving record demand. French MMA boom continues.",
    excerptFr: "Le main event Parnasse vs Silva g\u00E9n\u00E8re une demande record. Le boom du MMA fran\u00E7ais continue.",
    source: "Hexagone MMA",
    league: "Hexagone",
    leagueColor: "#FF6B35",
    date: "Feb 15, 2026",
    isProOnly: false,
  },
  {
    id: 3,
    title: "Doumb\u00E9 Signs with PFL Europe: First Fight in Marseille",
    titleFr: "Doumb\u00E9 signe avec PFL Europe : Premier combat \u00E0 Marseille",
    excerpt: "C\u00E9dric Doumb\u00E9 confirms his move to PFL's European division with a welterweight bout in June.",
    excerptFr: "C\u00E9dric Doumb\u00E9 confirme son passage \u00E0 la division europ\u00E9enne du PFL avec un combat en welterweight en juin.",
    source: "PFL Europe",
    league: "PFL",
    leagueColor: "#7B2FF7",
    date: "Feb 12, 2026",
    isProOnly: false,
  },
  {
    id: 4,
    title: "Exclusive: Inside Training Camp with Benoit Saint-Denis",
    titleFr: "Exclusif : Dans le camp d'entra\u00EEnement de Benoit Saint-Denis",
    excerpt: "Our cameras followed BSD's 8-week preparation for ARES FC 22. AI analysis of his evolving striking patterns.",
    excerptFr: "Nos cam\u00E9ras ont suivi la pr\u00E9paration de 8 semaines de BSD pour ARES FC 22. Analyse IA de ses patterns de frappe.",
    source: "MMA Fight Lab",
    league: "ARES",
    leagueColor: "#FFB800",
    date: "Feb 10, 2026",
    isProOnly: true,
  },
  {
    id: 5,
    title: "French MMA Federation Announces National Ranking System",
    titleFr: "La F\u00E9d\u00E9ration Fran\u00E7aise de MMA annonce un syst\u00E8me de classement national",
    excerpt: "Cross-league ranking algorithm will unify fighters from Hexagone, ARES, and PFL Europe into one leaderboard.",
    excerptFr: "L'algorithme de classement cross-ligue unifiera les combattants d'Hexagone, ARES et PFL Europe en un seul classement.",
    source: "FMMAF",
    league: "FR",
    leagueColor: "#3B82F6",
    date: "Feb 8, 2026",
    isProOnly: true,
  },
]

export function FrNewsFeed() {
  const { locale, t } = useI18n()
  const { isPro, openUpgrade } = useUpgrade()
  const [expandedId, setExpandedId] = useState<number | null>(1)

  return (
    <section className="px-4 py-4" aria-label={t("news.title")}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Newspaper className="w-4 h-4 text-primary" />
          <div>
            <h2 className="text-sm font-semibold tracking-wider uppercase text-foreground leading-none">
              {t("news.title")}
            </h2>
            <p className="text-[9px] text-muted-foreground tracking-wider uppercase mt-0.5">
              {t("news.subtitle")}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {mockNews.map((article) => {
          const isLocked = article.isProOnly && !isPro
          const isExpanded = expandedId === article.id
          return (
            <article
              key={article.id}
              className={`rounded-xl bg-card border border-border/50 overflow-hidden transition-colors ${
                isLocked ? "opacity-80" : ""
              }`}
            >
              <button
                onClick={() => {
                  if (isLocked) {
                    openUpgrade(t("news.title"))
                    return
                  }
                  setExpandedId(isExpanded ? null : article.id)
                }}
                className="w-full flex items-start gap-3 p-3 text-left hover:bg-secondary/20 transition-colors"
              >
                {/* League indicator */}
                <div
                  className="w-1 h-full min-h-[40px] rounded-full shrink-0"
                  style={{ backgroundColor: article.leagueColor }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span
                      className="text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded"
                      style={{
                        color: article.leagueColor,
                        backgroundColor: `${article.leagueColor}15`,
                        border: `1px solid ${article.leagueColor}30`,
                      }}
                    >
                      {article.league}
                    </span>
                    {article.isProOnly && (
                      <span className="flex items-center gap-0.5 text-[8px] font-bold text-gold bg-gold/10 border border-gold/20 px-1.5 py-0.5 rounded">
                        <Crown className="w-2 h-2" />
                        PRO
                      </span>
                    )}
                    <span className="flex items-center gap-1 text-[9px] text-muted-foreground ml-auto">
                      <Calendar className="w-2.5 h-2.5" />
                      {article.date}
                    </span>
                  </div>
                  <h3 className="text-xs font-bold text-foreground leading-snug">
                    {isLocked && <Lock className="w-3 h-3 text-gold inline mr-1 -mt-0.5" />}
                    {locale === "fr" ? article.titleFr : article.title}
                  </h3>
                </div>
                <ChevronRight
                  className={`w-4 h-4 text-muted-foreground shrink-0 mt-1 transition-transform ${
                    isExpanded ? "rotate-90" : ""
                  }`}
                />
              </button>

              {isExpanded && !isLocked && (
                <div className="px-3 pb-3 pl-7">
                  <p className="text-[11px] text-muted-foreground leading-relaxed mb-2">
                    {locale === "fr" ? article.excerptFr : article.excerpt}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] text-muted-foreground">
                      {t("news.source")}: <span className="text-foreground font-semibold">{article.source}</span>
                    </span>
                    <ExternalLink className="w-3 h-3 text-muted-foreground" />
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
