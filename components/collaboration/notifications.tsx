"use client"

import Link from "next/link"

import { useNotifications } from "@/hooks/use-notifications"

interface NotificationsProps {
  userId?: string
}

export function Notifications({ userId }: NotificationsProps) {
  const notifications = useNotifications(userId)

  if (!userId) {
    return null
  }

  return (
    <div className="space-y-2">
      {notifications.length === 0 && <p className="text-xs text-muted-foreground">No notifications</p>}
      {notifications.map((notification) => (
        <Link
          key={notification.id}
          href={notification.href || "#"}
          className="block rounded-md border p-2 text-xs hover:bg-accent"
        >
          <div className="font-medium">{notification.title}</div>
          {notification.body && <div className="text-muted-foreground">{notification.body}</div>}
        </Link>
      ))}
    </div>
  )
}

