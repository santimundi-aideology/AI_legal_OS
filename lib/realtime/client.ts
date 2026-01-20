import { createClient } from "@/lib/supabase/client"

export function getRealtimeClient() {
  return createClient()
}

