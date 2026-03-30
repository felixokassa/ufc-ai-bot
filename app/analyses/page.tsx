import type { Metadata } from "next"
import { AnalysesClient } from "./analyses-client"

export const metadata: Metadata = {
  title: "Analyses - MMA Fight Lab",
  description: "Premium fighter comparisons, historical trends, and betting odds integration",
}

export default function AnalysesPage() {
  return <AnalysesClient />
}
