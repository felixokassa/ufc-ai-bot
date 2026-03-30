"use client"

import { useI18n } from "@/lib/i18n"

export function FooterDisclaimer() {
  const { t } = useI18n()

  return (
    <footer className="px-4 pb-28 pt-6" role="contentinfo">
      <div className="border-t border-border/30 pt-4">
        <p className="text-[10px] text-muted-foreground/70 leading-relaxed text-center text-balance">
          {t("footer.disclaimer")}
        </p>
        <div className="flex items-center justify-center gap-3 mt-2">
          {["BALLDONTLIE", "UFC", "PFL", "ARES", "Hexagone"].map((tag) => (
            <span
              key={tag}
              className="text-[8px] font-semibold uppercase tracking-wider text-muted-foreground/50"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </footer>
  )
}
