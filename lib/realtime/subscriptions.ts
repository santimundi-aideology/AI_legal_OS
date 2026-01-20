import type { RealtimeChannel } from "@supabase/supabase-js"

import { getRealtimeClient } from "@/lib/realtime/client"
import type { CommentMessage, Suggestion, User } from "@/lib/types"

export function subscribeToContract(
  contractId: string,
  callbacks: {
    onCommentAdded?: (comment: CommentMessage) => void
    onSuggestionUpdated?: (suggestion: Suggestion) => void
    onPresenceSync?: (users: User[]) => void
  },
): RealtimeChannel | null {
  const supabase = getRealtimeClient()
  if (!supabase) {
    return null
  }

  const channel = supabase
    .channel(`contract:${contractId}`)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "comment_messages",
        filter: `thread_id=in.(SELECT id FROM comment_threads WHERE contract_id='${contractId}')`,
      },
      (payload) => callbacks.onCommentAdded?.(payload.new as CommentMessage),
    )
    .on(
      "postgres_changes",
      {
        event: "UPDATE",
        schema: "public",
        table: "suggestions",
        filter: `contract_id=eq.${contractId}`,
      },
      (payload) => callbacks.onSuggestionUpdated?.(payload.new as Suggestion),
    )
    .on("presence", { event: "sync" }, () => {
      const state = channel.presenceState()
      const users = Object.values(state).flat() as User[]
      callbacks.onPresenceSync?.(users)
    })
    .subscribe()

  return channel
}

