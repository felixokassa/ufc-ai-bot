import { createClient } from "@/lib/supabase/server"
import { AdminHeader } from "@/components/mma/admin/admin-header"
import { AdminPanel } from "@/components/mma/admin/admin-panel"
import { RecentActivity } from "@/components/mma/admin/recent-activity"

export const metadata = {
  title: "Admin - MMA Fight Lab",
  description: "Control center for managing fight results and ELO rankings",
}

export const dynamic = "force-dynamic"

export default async function AdminPage() {
  const supabase = await createClient()

  const { data: fighters } = await supabase
    .from("fighters")
    .select("*")
    .order("elo_rating", { ascending: false })

  const { data: fights } = await supabase
    .from("fights")
    .select("*")
    .order("fight_date", { ascending: true })

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AdminHeader />

      {/* Status bar */}
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-border/30 bg-secondary/20">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
            System Online
          </span>
        </div>
        <div className="w-px h-3 bg-border/40" />
        <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
          {fighters?.length ?? 0} Fighters
        </span>
        <div className="w-px h-3 bg-border/40" />
        <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
          {fights?.filter((f) => f.status === "scheduled").length ?? 0} Pending
        </span>
      </div>

      {/* Main content */}
      <main className="flex-1 pt-4">
        <AdminPanel
          fights={fights ?? []}
          fighters={fighters ?? []}
        />
        <RecentActivity
          fights={fights ?? []}
          fighters={fighters ?? []}
        />
      </main>
    </div>
  )
}
