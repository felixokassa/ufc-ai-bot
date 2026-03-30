"use client"

import Link from "next/link"
import {
  Home,
  Radio,
  Trophy,
  Target,
  MessageSquare,
  User,
} from "lucide-react"
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip"

const navItems = [
  { id: "home", label: "Home", icon: Home, href: "/" },
  { id: "live", label: "Live", icon: Radio, href: "/live" },
  { id: "rankings", label: "Rankings", icon: Trophy, href: "/rankings" },
  { id: "community", label: "Community", icon: MessageSquare, href: "/community" },
  { id: "predict", label: "Predict", icon: Target, href: "/predictions" },
  { id: "profile", label: "Profile", icon: User, href: "/profile" },
]

export function BottomNav({ active = "home" }: { active?: string }) {
  return (
    <TooltipProvider delayDuration={300}>
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/50 bg-background/90 backdrop-blur-xl"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-around px-1 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          {navItems.map((item) => {
            const isActive = active === item.id
            const Icon = item.icon
            return (
              <Tooltip key={item.id}>
                <TooltipTrigger asChild>
                  <Link
                    href={item.href}
                    className="flex flex-col items-center gap-0.5 py-1 px-2 sm:px-3 rounded-xl transition-all duration-200 relative group"
                    aria-label={item.label}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {isActive && (
                      <span
                        className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-7 h-0.5 rounded-full bg-primary"
                        style={{
                          boxShadow: "0 0 8px var(--neon-red-glow)",
                        }}
                      />
                    )}
                    <Icon
                      className={`w-[18px] h-[18px] transition-colors ${
                        isActive
                          ? "text-primary"
                          : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    />
                    <span
                      className={`text-[9px] font-semibold tracking-wide transition-colors ${
                        isActive
                          ? "text-primary"
                          : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="top" className="bg-card text-card-foreground border border-border/50">
                  {item.label}
                </TooltipContent>
              </Tooltip>
            )
          })}
        </div>
      </nav>
    </TooltipProvider>
  )
}
