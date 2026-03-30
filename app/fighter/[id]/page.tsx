import { notFound } from "next/navigation"
import { getFighterProfile, fighterProfiles } from "@/lib/fighter-profiles"
import { FighterProfileClient } from "./fighter-profile-client"

export function generateStaticParams() {
  return fighterProfiles.map((f) => ({ id: String(f.id) }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const fighter = getFighterProfile(Number(id))
  if (!fighter) {
    return { title: "Fighter Not Found | MMA Fight Lab" }
  }
  return {
    title: `${fighter.name} - ${fighter.weightClass} | MMA Fight Lab`,
    description: `${fighter.name} "${fighter.nickname}" - ${fighter.record.wins}-${fighter.record.losses}-${fighter.record.draws}. ${fighter.league} ${fighter.weightClass} fighter profile, stats, and fight history.`,
  }
}

export default async function FighterProfilePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const fighter = getFighterProfile(Number(id))

  if (!fighter) {
    notFound()
  }

  return <FighterProfileClient fighter={fighter} />
}
