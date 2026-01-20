"use client"

import { useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
import type { ChatMessage, User, Contract, Clause, Decision, Team } from "@/lib/types"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { FileText, BookOpen, Brain, Reply, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"

interface ChatMessagesProps {
  messages: ChatMessage[]
  team: Team
  getUserById: (id: string) => User | undefined
  getContractById: (id: string) => Contract | undefined
  currentUserId?: string
}

function formatTime(timestamp: string): string {
  const date = new Date(timestamp)
  const now = new Date()
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) {
    return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
  } else if (diffDays === 1) {
    return `Yesterday at ${date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`
  } else if (diffDays < 7) {
    return date.toLocaleDateString("en-US", { weekday: "short", hour: "numeric", minute: "2-digit" })
  }
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })
}

function ReferenceTag({ reference }: { reference: ChatMessage["references"][0] }) {
  const icons = {
    contract: FileText,
    clause: BookOpen,
    decision: Brain,
    user: null,
  }
  
  const colors = {
    contract: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    clause: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    decision: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    user: "bg-primary/10 text-primary border-primary/20",
  }

  const Icon = icons[reference.type]
  
  if (reference.type === "user") {
    return (
      <span className={cn(
        "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium border",
        colors[reference.type]
      )}>
        @{reference.label}
      </span>
    )
  }

  const href = reference.type === "contract" 
    ? `/contracts/${reference.id}`
    : reference.type === "clause"
    ? `/clauses`
    : `/decisions`

  return (
    <Link href={href}>
      <span className={cn(
        "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium border cursor-pointer hover:opacity-80 transition-opacity",
        colors[reference.type]
      )}>
        {Icon && <Icon className="h-3 w-3" />}
        {reference.label}
      </span>
    </Link>
  )
}

export function ChatMessages({
  messages,
  team,
  getUserById,
  currentUserId = "user-1",
}: ChatMessagesProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  // Group messages by date
  const groupedMessages = messages.reduce((groups, message) => {
    const date = new Date(message.timestamp).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    })
    if (!groups[date]) {
      groups[date] = []
    }
    groups[date].push(message)
    return groups
  }, {} as Record<string, ChatMessage[]>)

  return (
    <div className="flex flex-col h-full">
      {/* Team Header */}
      <div 
        className="px-6 py-4 border-b border-border"
        style={{ 
          background: `linear-gradient(135deg, ${team.color}08 0%, transparent 100%)` 
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-lg"
            style={{ backgroundColor: `${team.color}20` }}
          >
            <span className="text-lg font-bold" style={{ color: team.color }}>#</span>
          </div>
          <div>
            <h2 className="font-serif text-xl font-medium tracking-tight">{team.name}</h2>
            <p className="text-sm text-muted-foreground">{team.description}</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 px-4" ref={scrollRef}>
        <div className="py-4 space-y-6">
          {Object.entries(groupedMessages).map(([date, dateMessages]) => (
            <div key={date}>
              {/* Date Divider */}
              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 h-px bg-border" />
                <span className="text-xs font-medium text-muted-foreground px-2">{date}</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              {/* Messages for this date */}
              <div className="space-y-4">
                {dateMessages.map((message, idx) => {
                  const author = getUserById(message.authorId)
                  const isCurrentUser = message.authorId === currentUserId
                  const prevMessage = dateMessages[idx - 1]
                  const isSameAuthor = prevMessage?.authorId === message.authorId
                  const timeDiff = prevMessage 
                    ? (new Date(message.timestamp).getTime() - new Date(prevMessage.timestamp).getTime()) / 1000 / 60
                    : Infinity
                  const isGrouped = isSameAuthor && timeDiff < 5

                  return (
                    <div
                      key={message.id}
                      className={cn(
                        "group flex gap-3",
                        isGrouped && "mt-1"
                      )}
                    >
                      {/* Avatar */}
                      {!isGrouped ? (
                        <Avatar className="h-9 w-9 shrink-0">
                          <AvatarFallback 
                            className="text-xs font-medium"
                            style={{ 
                              backgroundColor: `${team.color}20`,
                              color: team.color 
                            }}
                          >
                            {author?.name.split(" ").map((n) => n[0]).join("") || "?"}
                          </AvatarFallback>
                        </Avatar>
                      ) : (
                        <div className="w-9 shrink-0" />
                      )}

                      {/* Message Content */}
                      <div className="flex-1 min-w-0">
                        {!isGrouped && (
                          <div className="flex items-baseline gap-2 mb-1">
                            <span className={cn(
                              "font-semibold text-sm",
                              isCurrentUser && "text-primary"
                            )}>
                              {author?.name || "Unknown User"}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {formatTime(message.timestamp)}
                            </span>
                            {author?.role && (
                              <Badge variant="outline" className="text-[10px] h-4 px-1.5">
                                {author.role}
                              </Badge>
                            )}
                          </div>
                        )}

                        {/* Reply indicator */}
                        {message.replyToId && (
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                            <Reply className="h-3 w-3" />
                            <span>Replying to a message</span>
                          </div>
                        )}

                        {/* Message text */}
                        <p className="text-sm text-foreground/90 leading-relaxed">
                          {message.content}
                        </p>

                        {/* References */}
                        {message.references && message.references.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {message.references.map((ref, i) => (
                              <ReferenceTag key={i} reference={ref} />
                            ))}
                          </div>
                        )}

                        {/* Reactions */}
                        {message.reactions && message.reactions.length > 0 && (
                          <div className="flex gap-1 mt-2">
                            {message.reactions.map((reaction, i) => (
                              <button
                                key={i}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent text-xs hover:bg-accent/80 transition-colors"
                              >
                                <span>{reaction.emoji}</span>
                                <span className="text-muted-foreground">{reaction.userIds.length}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-7 w-7">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Reply</DropdownMenuItem>
                            <DropdownMenuItem>React</DropdownMenuItem>
                            <DropdownMenuItem>Copy link</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}

