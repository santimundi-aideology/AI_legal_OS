"use client"

import { cn } from "@/lib/utils"
import type { Team, User } from "@/lib/types"
import { Hash, Users, ChevronRight } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

interface TeamListProps {
  teams: Team[]
  selectedTeamId: string | null
  onSelectTeam: (teamId: string) => void
  getTeamMembers: (teamId: string) => User[]
  unreadCounts?: Record<string, number>
}

export function TeamList({
  teams,
  selectedTeamId,
  onSelectTeam,
  getTeamMembers,
  unreadCounts = {},
}: TeamListProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-4 border-b border-border">
        <h2 className="font-serif text-lg font-medium tracking-tight">Team Channels</h2>
        <p className="text-xs text-muted-foreground mt-1">Collaborate with your teams</p>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {teams.map((team) => {
            const members = getTeamMembers(team.id)
            const isSelected = selectedTeamId === team.id
            const unreadCount = unreadCounts[team.id] || 0

            return (
              <button
                key={team.id}
                onClick={() => onSelectTeam(team.id)}
                className={cn(
                  "w-full text-left rounded-lg p-3 transition-all duration-200 group",
                  isSelected
                    ? "bg-primary/10 border border-primary/20"
                    : "hover:bg-accent border border-transparent"
                )}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-lg shrink-0"
                    style={{ backgroundColor: `${team.color}20` }}
                  >
                    <Hash className="h-5 w-5" style={{ color: team.color }} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className={cn(
                        "font-medium text-sm truncate",
                        isSelected && "text-primary"
                      )}>
                        {team.name}
                      </span>
                      {unreadCount > 0 && (
                        <Badge 
                          variant="default" 
                          className="h-5 min-w-[20px] px-1.5 text-[10px] shrink-0"
                        >
                          {unreadCount}
                        </Badge>
                      )}
                    </div>
                    
                    <p className="text-xs text-muted-foreground truncate mt-0.5">
                      {team.description}
                    </p>
                    
                    <div className="flex items-center gap-1.5 mt-2">
                      <div className="flex -space-x-1.5">
                        {members.slice(0, 4).map((member) => (
                          <Avatar key={member.id} className="h-5 w-5 border-2 border-background">
                            <AvatarFallback className="text-[8px] bg-muted">
                              {member.name.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      <span className="text-[10px] text-muted-foreground">
                        {members.length} member{members.length !== 1 ? "s" : ""}
                      </span>
                    </div>
                  </div>

                  <ChevronRight className={cn(
                    "h-4 w-4 text-muted-foreground/50 shrink-0 transition-transform",
                    isSelected && "text-primary rotate-90"
                  )} />
                </div>
              </button>
            )
          })}
        </div>
      </ScrollArea>
      
      <div className="p-4 border-t border-border">
        <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors w-full">
          <Users className="h-4 w-4" />
          <span>Browse all teams</span>
        </button>
      </div>
    </div>
  )
}

