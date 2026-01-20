"use client"

import { useEffect, useState } from "react"

import { createClient } from "@/lib/supabase/client"

export interface NotificationItem {
  id: string
  title: string
  body?: string
  href?: string
  read: boolean
  created_at: string
}

export function useNotifications(userId?: string) {
  const [notifications, setNotifications] = useState<NotificationItem[]>([])

  useEffect(() => {
    if (!userId) return
    const supabase = createClient()
    if (!supabase) {
      setNotifications([])
      return
    }

    const fetchNotifications = async () => {
      const { data } = await supabase
        .from("notifications")
        .select("id, title, body, href, read, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })

      setNotifications(data ?? [])
    }

    fetchNotifications()
  }, [userId])

  return notifications
}

