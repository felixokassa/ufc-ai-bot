"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export type Locale = "en" | "fr"

const translations: Record<string, Record<Locale, string>> = {
  // Header
  "header.title": { en: "MMA Fight Lab", fr: "MMA Fight Lab" },
  "header.subtitle": { en: "Live Combat Tracker", fr: "Suivi de Combat en Direct" },
  // Nav
  "nav.home": { en: "Home", fr: "Accueil" },
  "nav.live": { en: "Live", fr: "Direct" },
  "nav.rankings": { en: "Rankings", fr: "Classement" },
  "nav.fighters": { en: "Fighters", fr: "Combattants" },
  "nav.predict": { en: "Predict", fr: "Pronostics" },
  "nav.profile": { en: "Profile", fr: "Profil" },
  // Notifications
  "notif.title": { en: "Notifications", fr: "Notifications" },
  "notif.markAll": { en: "Mark all read", fr: "Tout marquer lu" },
  "notif.empty": { en: "No new notifications", fr: "Aucune notification" },
  // Profile
  "profile.favorites": { en: "Favorites", fr: "Favoris" },
  "profile.settings": { en: "Settings", fr: "Paramètres" },
  "profile.followed": { en: "Followed Fighters", fr: "Combattants Suivis" },
  "profile.events": { en: "Events", fr: "Événements" },
  "profile.results": { en: "Results", fr: "Résultats" },
  "profile.rankChanges": { en: "Rank Changes", fr: "Changements de Rang" },
  "profile.premium": { en: "Unlock Premium", fr: "Débloquer Premium" },
  "profile.noAds": { en: "No Ads", fr: "Sans Publicité" },
  "profile.premiumDesc": { en: "Enjoy an ad-free experience with private leaderboards, exclusive analytics, and more.", fr: "Profitez d'une expérience sans publicité avec des classements privés et des analyses exclusives." },
  // Community
  "community.title": { en: "Community", fr: "Communauté" },
  "community.threads": { en: "Threads", fr: "Discussions" },
  "community.newPost": { en: "New Post", fr: "Nouveau Post" },
  "community.reply": { en: "Reply", fr: "Répondre" },
  "community.replies": { en: "replies", fr: "réponses" },
  "community.postPlaceholder": { en: "Share your thoughts...", fr: "Partagez vos idées..." },
  // Theme
  "theme.dark": { en: "Dark", fr: "Sombre" },
  "theme.light": { en: "Light", fr: "Clair" },
  // General
  "general.follow": { en: "Follow", fr: "Suivre" },
  "general.following": { en: "Following", fr: "Suivi" },
  "general.language": { en: "Language", fr: "Langue" },
  "general.appearance": { en: "Appearance", fr: "Apparence" },
  // Upgrade modal
  "upgrade.title": { en: "Go Pro", fr: "Passer Pro" },
  "upgrade.subtitle": { en: "Unlock the full MMA Fight Lab experience", fr: "D\u00E9bloquez l'exp\u00E9rience compl\u00E8te MMA Fight Lab" },
  "upgrade.aiPredictions": { en: "AI Fight Predictions & Heatmaps", fr: "Pr\u00E9dictions IA & Heatmaps" },
  "upgrade.analytics": { en: "Advanced Fighter Analytics", fr: "Analyses Avanc\u00E9es de Combattants" },
  "upgrade.odds": { en: "Real-time Betting Odds", fr: "Cotes de Paris en Temps R\u00E9el" },
  "upgrade.noAds": { en: "Ad-free Experience", fr: "Exp\u00E9rience Sans Publicit\u00E9" },
  "upgrade.privateLeaderboards": { en: "Private Leaderboards", fr: "Classements Priv\u00E9s" },
  "upgrade.frNews": { en: "FR Local News Feed", fr: "Fil d'Actualit\u00E9s FR" },
  "upgrade.price": { en: "$9.99/month", fr: "9,99\u20AC/mois" },
  "upgrade.cta": { en: "Subscribe with Stripe", fr: "S'abonner via Stripe" },
  "upgrade.trial": { en: "7-day free trial. Cancel anytime.", fr: "Essai gratuit 7 jours. Annulez \u00E0 tout moment." },
  // Analyses
  "analyses.title": { en: "Analyses", fr: "Analyses" },
  "analyses.comparison": { en: "Fighter Comparison", fr: "Comparaison de Combattants" },
  "analyses.trends": { en: "Historical Trends", fr: "Tendances Historiques" },
  "analyses.odds": { en: "Betting Odds", fr: "Cotes de Paris" },
  "analyses.winsOverTime": { en: "Wins Over Time", fr: "Victoires au Fil du Temps" },
  "analyses.selectFighters": { en: "Select two fighters to compare", fr: "S\u00E9lectionnez deux combattants" },
  // News
  "news.title": { en: "FR MMA News", fr: "Actualit\u00E9s MMA France" },
  "news.subtitle": { en: "Hexagone & ARES Events", fr: "\u00C9v\u00E9nements Hexagone & ARES" },
  "news.readMore": { en: "Read More", fr: "Lire la Suite" },
  "news.source": { en: "Source", fr: "Source" },
  // Footer
  "footer.disclaimer": {
    en: "Unofficial fan app \u2014 Data from public APIs like BALLDONTLIE, not affiliated with UFC/PFL/ARES/HEX. Fan-made for the MMA boom in France.",
    fr: "Application non officielle \u2014 Donn\u00E9es issues d'APIs publiques comme BALLDONTLIE, sans affiliation avec UFC/PFL/ARES/HEX. Cr\u00E9\u00E9e par des fans pour le boom du MMA en France."
  },
}

interface I18nContextType {
  locale: Locale
  setLocale: (l: Locale) => void
  t: (key: string) => string
}

const I18nContext = createContext<I18nContextType>({
  locale: "en",
  setLocale: () => {},
  t: (key: string) => key,
})

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en")

  const t = useCallback(
    (key: string) => translations[key]?.[locale] ?? key,
    [locale]
  )

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  return useContext(I18nContext)
}
