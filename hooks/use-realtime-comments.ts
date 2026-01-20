"use client"

import { useEffect } from "react"

import { subscribeToContract } from "@/lib/realtime/subscriptions"
import type { CommentMessage, Suggestion, User } from "@/lib/types"

export function useRealtimeComments(
  contractId: string,
  callbacks: {
    onCommentAdded?: (comment: CommentMessage) => void
    onSuggestionUpdated?: (suggestion: Suggestion) => void
    onPresenceSync?: (users: User[]) => void
  },
) {
  useEffect(() => {
    if (!contractId) return
    const channel = subscribeToContract(contractId, callbacks)
    if (!channel) return
    return () => {
      channel.unsubscribe()
    }
  }, [contractId, callbacks])
}

