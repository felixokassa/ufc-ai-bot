import { PredictionsClient } from "./predictions-client"

export const metadata = {
  title: "Predictions | MMA Fight Lab",
  description: "Predict fight outcomes, compete on the leaderboard, and earn points for correct picks.",
}

export default function PredictionsPage() {
  return <PredictionsClient />
}
