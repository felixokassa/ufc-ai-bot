import { ProfileClient } from "./profile-client"

export const metadata = {
  title: "Profile | MMA Fight Lab",
  description: "Manage your followed fighters, alert preferences and settings.",
}

export default function ProfilePage() {
  return <ProfileClient />
}
