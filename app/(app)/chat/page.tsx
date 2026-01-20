"use client"

import { useState, useCallback } from "react"
import { TeamList } from "@/components/chat/team-list"
import { ChatMessages } from "@/components/chat/chat-messages"
import { ChatInput } from "@/components/chat/chat-input"
import { TeamMembersPanel } from "@/components/chat/team-members-panel"
import {
  teams,
  chatMessages,
  contracts,
  users,
  getUserById,
  getTeamById,
  getTeamMembers,
  getChatMessagesByTeamId,
  getContractById,
} from "@/lib/mock-data"
import type { ChatMessage } from "@/lib/types"
import { MessageSquare, Users, PanelRightOpen, PanelRightClose } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function ChatPage() {
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>("team-1")
  const [messages, setMessages] = useState<ChatMessage[]>(chatMessages)
  const [showMembersPanel, setShowMembersPanel] = useState(true)

  const selectedTeam = selectedTeamId ? getTeamById(selectedTeamId) : null
  const teamMessages = selectedTeamId ? messages.filter((m) => m.teamId === selectedTeamId) : []
  const teamMembers = selectedTeamId ? getTeamMembers(selectedTeamId) : []

  const handleSendMessage = useCallback((content: string) => {
    if (!selectedTeamId) return

    const newMessage: ChatMessage = {
      id: `msg-chat-${Date.now()}`,
      teamId: selectedTeamId,
      authorId: "user-1", // Current user (Sarah Chen)
      content,
      timestamp: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, newMessage])
  }, [selectedTeamId])

  // Calculate unread counts (mock data)
  const unreadCounts: Record<string, number> = {
    "team-2": 3,
    "team-4": 1,
  }

  return (
    <div className="flex h-[calc(100vh-3.5rem)] overflow-hidden">
      {/* Team List Sidebar */}
      <div className="w-72 shrink-0 border-r border-border bg-card/50 hidden md:flex flex-col">
        <TeamList
          teams={teams}
          selectedTeamId={selectedTeamId}
          onSelectTeam={setSelectedTeamId}
          getTeamMembers={getTeamMembers}
          unreadCounts={unreadCounts}
        />
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {selectedTeam ? (
          <>
            {/* Chat Header with toggle */}
            <div className="flex items-center justify-end px-4 py-2 border-b border-border bg-card/30 md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMembersPanel(!showMembersPanel)}
                className="gap-2"
              >
                <Users className="h-4 w-4" />
                Members
              </Button>
            </div>

            {/* Messages + Members Layout */}
            <div className="flex-1 flex overflow-hidden">
              {/* Messages Column */}
              <div className="flex-1 flex flex-col min-w-0">
                <ChatMessages
                  messages={teamMessages}
                  team={selectedTeam}
                  getUserById={getUserById}
                  getContractById={getContractById}
                  currentUserId="user-1"
                />
                <ChatInput
                  team={selectedTeam}
                  teamMembers={teamMembers}
                  contracts={contracts}
                  onSendMessage={handleSendMessage}
                />
              </div>

              {/* Members Panel (Desktop) */}
              <div className={cn(
                "w-64 shrink-0 hidden lg:block",
                !showMembersPanel && "lg:hidden"
              )}>
                <TeamMembersPanel
                  team={selectedTeam}
                  members={teamMembers}
                />
              </div>
            </div>

            {/* Toggle Members Panel Button (Desktop) */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-20 right-4 h-8 w-8 hidden lg:flex"
              onClick={() => setShowMembersPanel(!showMembersPanel)}
            >
              {showMembersPanel ? (
                <PanelRightClose className="h-4 w-4" />
              ) : (
                <PanelRightOpen className="h-4 w-4" />
              )}
            </Button>
          </>
        ) : (
          /* Empty State */
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center max-w-md px-6">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 mb-4">
                <MessageSquare className="h-8 w-8 text-primary" />
              </div>
              <h2 className="font-serif text-2xl font-medium mb-2">Team Collaboration</h2>
              <p className="text-muted-foreground">
                Select a team channel to start collaborating with your colleagues on contracts and legal matters.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Team Selector */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-border bg-background p-2 md:hidden">
        <div className="flex gap-2 overflow-x-auto pb-safe">
          {teams.map((team) => (
            <button
              key={team.id}
              onClick={() => setSelectedTeamId(team.id)}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg shrink-0 transition-colors",
                selectedTeamId === team.id
                  ? "bg-primary/10 border border-primary/20"
                  : "bg-card border border-border"
              )}
            >
              <div
                className="h-6 w-6 rounded flex items-center justify-center text-xs font-bold"
                style={{ backgroundColor: `${team.color}20`, color: team.color }}
              >
                #
              </div>
              <span className="text-sm font-medium">{team.name}</span>
              {unreadCounts[team.id] && (
                <span className="h-5 min-w-[20px] px-1.5 rounded-full bg-primary text-primary-foreground text-[10px] font-medium flex items-center justify-center">
                  {unreadCounts[team.id]}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

