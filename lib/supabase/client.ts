"use client"

import { createBrowserClient } from "@supabase/ssr"
import type { SupabaseClient } from "@supabase/supabase-js"

import type { Database } from "./types"

let hasWarned = false

export function createClient(): SupabaseClient<Database> | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !anonKey) {
    if (!hasWarned && typeof window !== "undefined") {
      hasWarned = true
      console.warn("Missing Supabase env vars: NEXT_PUBLIC_SUPABASE_URL/ANON_KEY")
    }
    return null
  }

  return createBrowserClient<Database>(url, anonKey)
}

