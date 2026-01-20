"use client"

import { useEffect, useState } from "react"

import { trackPresence } from "@/lib/realtime/presence"
import type { User } from "@/lib/types"

export function usePresence(contractId: string, currentUser: User) {
  const [activeUsers, setActiveUsers] = useState<User[]>([])

  useEffect(() => {
    if (!contractId) return

    let channel: Awaited<ReturnType<typeof trackPresence>> | null = null

    trackPresence(contractId, currentUser).then((realtimeChannel) => {
      if (!realtimeChannel) return
      channel = realtimeChannel
      realtimeChannel.on("presence", { event: "sync" }, () => {
        const state = realtimeChannel.presenceState()
        const users = Object.values(state).flat() as User[]
        setActiveUsers(users.filter((user) => user.id !== currentUser.id))
      })
    })

    return () => {
      channel?.unsubscribe()
    }
  }, [contractId, currentUser])

  return activeUsers
}

