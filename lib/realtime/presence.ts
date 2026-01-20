import type { RealtimeChannel } from "@supabase/supabase-js"

import { getRealtimeClient } from "@/lib/realtime/client"
import type { User } from "@/lib/types"

export async function trackPresence(contractId: string, currentUser: User) {
  const supabase = getRealtimeClient()
  if (!supabase) {
    return null
  }

  const channel: RealtimeChannel = supabase.channel(`presence:${contractId}`)

  await channel.subscribe(async (status) => {
    if (status === "SUBSCRIBED") {
      await channel.track({
        id: currentUser.id,
        name: currentUser.name,
        avatar: currentUser.avatar,
        online_at: new Date().toISOString(),
      })
    }
  })

  return channel
}

