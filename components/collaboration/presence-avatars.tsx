"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import type { User } from "@/lib/types"

interface PresenceAvatarsProps {
  users: User[]
}

export function PresenceAvatars({ users }: PresenceAvatarsProps) {
  if (users.length === 0) return null

  return (
    <div className="flex -space-x-2">
      {users.slice(0, 5).map((user) => (
        <Avatar key={user.id} className="h-7 w-7 border">
          <AvatarFallback className="text-xs">
            {user.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
      ))}
    </div>
  )
}

