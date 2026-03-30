"use client"

import { useState, useEffect } from "react"
import { Sun, Moon, Globe } from "lucide-react"
import { useTheme } from "next-themes"
import { useI18n } from "@/lib/i18n"
import { NotificationsPopover } from "./notifications-popover"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function Header() {
  const { theme, setTheme } = useTheme()
  const { locale, setLocale, t } = useI18n()
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  return (
    <header
      className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-background/80 backdrop-blur-xl border-b border-border/50"
      role="banner"
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-primary/15 border border-primary/30">
          <svg
            viewBox="0 0 32 32"
            className="w-5 h-5 text-primary"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M16 4 L6 12 L6 24 L16 28 L26 24 L26 12 Z" />
            <path d="M11 18 L16 13 L21 18" />
            <circle cx="16" cy="20" r="1.5" fill="currentColor" stroke="none" />
          </svg>
          <div className="absolute inset-0 rounded-lg shadow-[0_0_12px_var(--neon-red-glow)] opacity-60" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-wider uppercase text-foreground leading-none">
            {t("header.title")}
          </h1>
          <p className="text-[10px] font-medium tracking-[0.3em] uppercase text-muted-foreground leading-tight">
            {t("header.subtitle")}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1.5">
        {/* Language toggle */}
        <Popover>
          <PopoverTrigger asChild>
            <button
              className="relative w-9 h-9 flex items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              aria-label={t("general.language")}
            >
              <Globe className="w-4 h-4" />
              <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 text-[8px] font-bold text-primary uppercase leading-none">
                {locale}
              </span>
            </button>
          </PopoverTrigger>
          <PopoverContent align="end" sideOffset={8} className="w-40 p-1 bg-card border-border/60 rounded-lg">
            <button
              onClick={() => setLocale("en")}
              className={`flex items-center gap-2 w-full px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                locale === "en" ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
              aria-current={locale === "en" ? "true" : undefined}
            >
              <span className="text-sm">EN</span>
              <span>English</span>
            </button>
            <button
              onClick={() => setLocale("fr")}
              className={`flex items-center gap-2 w-full px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                locale === "fr" ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
              aria-current={locale === "fr" ? "true" : undefined}
            >
              <span className="text-sm">FR</span>
              <span>{"Fran\u00E7ais"}</span>
            </button>
          </PopoverContent>
        </Popover>

        {/* Theme toggle -- both icons rendered, CSS toggles visibility to avoid hydration mismatch */}
        <button
          className="relative w-9 h-9 flex items-center justify-center rounded-full bg-secondary text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label={mounted && theme === "light" ? t("theme.dark") : t("theme.light")}
          suppressHydrationWarning
        >
          <Sun
            className="w-4 h-4 absolute transition-all duration-300"
            style={{
              opacity: mounted && theme === "dark" ? 1 : 0,
              transform: mounted && theme === "dark" ? "rotate(0deg) scale(1)" : "rotate(90deg) scale(0)",
            }}
          />
          <Moon
            className="w-4 h-4 absolute transition-all duration-300"
            style={{
              opacity: mounted && theme === "light" ? 1 : 0,
              transform: mounted && theme === "light" ? "rotate(0deg) scale(1)" : "rotate(-90deg) scale(0)",
            }}
          />
        </button>

        {/* Notifications */}
        <NotificationsPopover />
      </div>
    </header>
  )
}
