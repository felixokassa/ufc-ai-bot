import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function FighterNotFound() {
  return (
    <div className="min-h-dvh bg-background text-foreground flex flex-col items-center justify-center px-6 max-w-md mx-auto">
      <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
        <span className="text-2xl font-bold text-primary">?</span>
      </div>
      <h1 className="text-xl font-bold uppercase tracking-wider text-foreground mb-2">
        Fighter Not Found
      </h1>
      <p className="text-sm text-muted-foreground text-center mb-6">
        This fighter profile does not exist or has been removed from the database.
      </p>
      <Link
        href="/rankings"
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Rankings
      </Link>
    </div>
  )
}
