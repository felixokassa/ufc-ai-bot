"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"
import { I18nProvider } from "@/lib/i18n"
import { UpgradeProvider } from "@/components/mma/upgrade-modal"
import type { ReactNode } from "react"

export function Providers({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      <I18nProvider>
        {/* isPro={false} — swap with real Supabase auth subscription state */}
        <UpgradeProvider isPro={false}>
          {children}
        </UpgradeProvider>
      </I18nProvider>
    </NextThemesProvider>
  )
}
