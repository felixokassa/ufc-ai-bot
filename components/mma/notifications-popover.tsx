"use client"

import { useState } from "react"
import { Bell, Trophy, Swords, TrendingUp, Crown, X, Check } from "lucide-react"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { useI18n } from "@/lib/i18n"

export interface Notification {
  id: number
  type: "fight_alert" | "ranking_update" | "result" | "premium"
  title: string
  titleFr: string
  body: string
  bodyFr: string
  time: string
  read: boolean
}

const mockNotifications: Notification[] = [
  {
    id: 1,
    type: "result",
    title: "Fight Alert: Saint-Denis wins!",
    titleFr: "Alerte Combat : Saint-Denis gagne !",
    body: "Your followed fighter Benoit Saint-Denis defeated M. Diallo via Submission (RNC) in Round 2.",
    bodyFr: "Votre combattant suivi Benoit Saint-Denis a battu M. Diallo par Soumission (RNC) au Round 2.",
    time: "2m ago",
    read: false,
  },
  {
    id: 2,
    type: "ranking_update",
    title: "Ranking Update",
    titleFr: "Mise à jour du classement",
    body: "Islam Makhachev moved to #1 Global with 375 points after UFC 311.",
    bodyFr: "Islam Makhachev est passé #1 Mondial avec 375 points après l'UFC 311.",
    time: "1h ago",
    read: false,
  },
  {
    id: 3,
    type: "fight_alert",
    title: "Upcoming: UFC 311 Prelims",
    titleFr: "A venir : UFC 311 Prélims",
    body: "Du Plessis vs Adesanya starts in 2 hours. Open Fight Companion now.",
    bodyFr: "Du Plessis vs Adesanya commence dans 2 heures. Ouvrir le Compagnon de Combat.",
    time: "2h ago",
    read: false,
  },
  {
    id: 4,
    type: "premium",
    title: "Unlock Pro Analytics",
    titleFr: "Débloquer Pro Analytics",
    body: "Get AI fight predictions, odds comparison and ad-free experience.",
    bodyFr: "Obtenez des prédictions IA, la comparaison des cotes et une expérience sans pub.",
    time: "5h ago",
    read: true,
  },
  {
    id: 5,
    type: "result",
    title: "Pereira defends title!",
    titleFr: "Pereira défend son titre !",
    body: "Alex Pereira defeated Khalil Rountree via TKO in Round 4 at UFC 307.",
    bodyFr: "Alex Pereira a battu Khalil Rountree par TKO au Round 4 à l'UFC 307.",
    time: "1d ago",
    read: true,
  },
]

const iconMap = {
  fight_alert: Swords,
  ranking_update: TrendingUp,
  result: Trophy,
  premium: Crown,
}

const iconColorMap = {
  fight_alert: "text-primary",
  ranking_update: "text-gold",
  result: "text-emerald-400",
  premium: "text-gold",
}

export function NotificationsPopover() {
  const { locale, t } = useI18n()
  const [notifications, setNotifications] = useState(mockNotifications)
  const unreadCount = notifications.filter((n) => !n.read).length

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const dismiss = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const markRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className="relative w-9 h-9 flex items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground transition-colors"
          aria-label={t("notif.title")}
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 min-w-[14px] h-[14px] flex items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground px-0.5">
              {unreadCount}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-[340px] p-0 bg-card border-border/60 shadow-xl shadow-background/40 rounded-xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
          <h3 className="text-sm font-bold text-foreground tracking-wide">
            {t("notif.title")}
          </h3>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="flex items-center gap-1 text-[10px] font-semibold text-primary hover:text-primary/80 transition-colors"
              aria-label={t("notif.markAll")}
            >
              <Check className="w-3 h-3" />
              {t("notif.markAll")}
            </button>
          )}
        </div>

        <div className="max-h-80 overflow-y-auto" role="list" aria-label={t("notif.title")}>
          {notifications.length === 0 ? (
            <p className="p-6 text-center text-xs text-muted-foreground">
              {t("notif.empty")}
            </p>
          ) : (
            notifications.map((notif) => {
              const Icon = iconMap[notif.type]
              const iconColor = iconColorMap[notif.type]
              return (
                <div
                  key={notif.id}
                  role="listitem"
                  className={`relative flex gap-3 px-4 py-3 border-b border-border/30 transition-colors hover:bg-secondary/50 ${
                    !notif.read ? "bg-primary/5" : ""
                  }`}
                  onClick={() => markRead(notif.id)}
                  onKeyDown={(e) => e.key === "Enter" && markRead(notif.id)}
                  tabIndex={0}
                  aria-label={locale === "fr" ? notif.titleFr : notif.title}
                >
                  <div className={`mt-0.5 shrink-0 w-7 h-7 rounded-full flex items-center justify-center bg-secondary ${iconColor}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className={`text-xs font-semibold leading-tight ${!notif.read ? "text-foreground" : "text-muted-foreground"}`}>
                        {locale === "fr" ? notif.titleFr : notif.title}
                      </p>
                      <button
                        onClick={(e) => { e.stopPropagation(); dismiss(notif.id) }}
                        className="shrink-0 text-muted-foreground hover:text-foreground"
                        aria-label="Dismiss"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="text-[10px] text-muted-foreground leading-snug mt-0.5 line-clamp-2">
                      {locale === "fr" ? notif.bodyFr : notif.body}
                    </p>
                    <span className="text-[9px] text-muted-foreground/70 mt-1 block">{notif.time}</span>
                  </div>
                  {!notif.read && (
                    <span className="absolute top-3 left-1.5 w-1.5 h-1.5 rounded-full bg-primary" />
                  )}
                </div>
              )
            })
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
