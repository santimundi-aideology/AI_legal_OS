"use client"

import type { User, Team } from "@/lib/types"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Circle, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface TeamMembersPanelProps {
  team: Team
  members: User[]
  onlineUserIds?: string[]
}

const roleLabels: Record<string, string> = {
  admin: "Admin",
  legal: "Legal",
  "business-reviewer": "Business",
  "read-only": "Viewer",
}

const roleColors: Record<string, string> = {
  admin: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  legal: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  "business-reviewer": "bg-green-500/10 text-green-600 border-green-500/20",
  "read-only": "bg-gray-500/10 text-gray-600 border-gray-500/20",
}

export function TeamMembersPanel({
  team,
  members,
  onlineUserIds = ["user-1", "user-2", "user-3"], // Mock online users
}: TeamMembersPanelProps) {
  const onlineMembers = members.filter((m) => onlineUserIds.includes(m.id))
  const offlineMembers = members.filter((m) => !onlineUserIds.includes(m.id))

  return (
    <div className="flex flex-col h-full border-l border-border bg-card/50">
      {/* Header */}
      <div className="px-4 py-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-sm">Members</h3>
          <Button variant="ghost" size="icon" className="h-7 w-7">
            <Settings className="h-3.5 w-3.5" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">
          {members.length} member{members.length !== 1 ? "s" : ""}
        </p>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-3 space-y-4">
          {/* Online Members */}
          {onlineMembers.length > 0 && (
            <div>
              <div className="flex items-center gap-2 px-2 mb-2">
                <Circle className="h-2 w-2 fill-green-500 text-green-500" />
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Online — {onlineMembers.length}
                </span>
              </div>
              <div className="space-y-1">
                {onlineMembers.map((member) => (
                  <MemberRow key={member.id} member={member} isOnline team={team} />
                ))}
              </div>
            </div>
          )}

          {/* Offline Members */}
          {offlineMembers.length > 0 && (
            <div>
              <div className="flex items-center gap-2 px-2 mb-2">
                <Circle className="h-2 w-2 fill-muted text-muted" />
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Offline — {offlineMembers.length}
                </span>
              </div>
              <div className="space-y-1">
                {offlineMembers.map((member) => (
                  <MemberRow key={member.id} member={member} isOnline={false} team={team} />
                ))}
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Team Info Footer */}
      <div className="p-4 border-t border-border bg-muted/30">
        <div className="flex items-center gap-2 mb-2">
          <div
            className="h-6 w-6 rounded flex items-center justify-center text-xs font-bold"
            style={{ backgroundColor: `${team.color}20`, color: team.color }}
          >
            #
          </div>
          <span className="text-sm font-medium">{team.name}</span>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2">
          {team.description}
        </p>
      </div>
    </div>
  )
}

function MemberRow({ 
  member, 
  isOnline,
  team 
}: { 
  member: User
  isOnline: boolean
  team: Team
}) {
  return (
    <button className="flex items-center gap-2.5 w-full rounded-lg px-2 py-1.5 hover:bg-accent transition-colors group">
      <div className="relative">
        <Avatar className="h-8 w-8">
          <AvatarFallback 
            className="text-xs font-medium"
            style={{ 
              backgroundColor: `${team.color}15`,
              color: team.color,
            }}
          >
            {member.name.split(" ").map((n) => n[0]).join("")}
          </AvatarFallback>
        </Avatar>
        <div className={cn(
          "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card",
          isOnline ? "bg-green-500" : "bg-muted"
        )} />
      </div>
      
      <div className="flex-1 text-left min-w-0">
        <div className="flex items-center gap-1.5">
          <span className={cn(
            "text-sm font-medium truncate",
            !isOnline && "text-muted-foreground"
          )}>
            {member.name}
          </span>
        </div>
        <Badge 
          variant="outline" 
          className={cn(
            "text-[9px] h-4 px-1 border",
            roleColors[member.role]
          )}
        >
          {roleLabels[member.role]}
        </Badge>
      </div>
    </button>
  )
}

