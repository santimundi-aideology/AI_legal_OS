"use client"

import { useState } from "react"
import { Check, Send, AtSign, UserCircle, Scale, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { getUserById } from "@/lib/mock-data"
import type { CommentThread } from "@/lib/types"

interface CommentThreadCardProps {
  thread: CommentThread
  onResolve: (threadId: string, withDecision?: boolean) => void
  onAddComment: (threadId: string, text: string) => void
  isDemoHighlighted?: boolean
}

export function CommentThreadCard({ thread, onResolve, onAddComment, isDemoHighlighted }: CommentThreadCardProps) {
  const [newComment, setNewComment] = useState("")
  const [isReplying, setIsReplying] = useState(false)

  const isResolved = thread.status === "resolved"
  const assignee = thread.assignedTo ? getUserById(thread.assignedTo) : null

  const handleSendComment = () => {
    if (newComment.trim()) {
      onAddComment(thread.id, newComment)
      setNewComment("")
      setIsReplying(false)
    }
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    return (
      date.toLocaleDateString("en-US", { month: "short", day: "numeric" }) +
      " at " +
      date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
    )
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  return (
    <Card
      className={cn(
        "overflow-hidden",
        isResolved && "opacity-60",
        isDemoHighlighted && "border-primary/50 bg-primary/5",
      )}
    >
      <CardHeader className="p-3 pb-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            {isDemoHighlighted && <Star className="h-3.5 w-3.5 text-primary fill-primary" />}
            <Badge variant="outline" className="text-xs">
              {thread.clauseId?.replace("section-", "§") || "General"}
            </Badge>
            {isResolved && (
              <Badge
                variant="outline"
                className="text-xs bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/30"
              >
                <Check className="h-3 w-3 mr-1" />
                Resolved
              </Badge>
            )}
          </div>
          {assignee && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <UserCircle className="h-3 w-3" />
              {assignee.name.split(" ")[0]}
            </div>
          )}
        </div>

        {isDemoHighlighted && !isResolved && (
          <p className="text-xs text-primary mt-1 font-medium">Click Resolve with Decision to continue demo</p>
        )}
      </CardHeader>

      <CardContent className="p-3 pt-0 space-y-3">
        {/* Messages */}
        <div className="space-y-2">
          {thread.messages.map((message, index) => {
            const author = getUserById(message.author)
            return (
              <div key={message.id} className={cn("flex gap-2", index > 0 && "pt-2 border-t")}>
                <Avatar className="h-6 w-6 shrink-0">
                  <AvatarFallback className="text-xs bg-primary/10">
                    {author ? getInitials(author.name) : "?"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs font-medium">{author?.name || "Unknown"}</span>
                    <span className="text-xs text-muted-foreground">{formatTimestamp(message.timestamp)}</span>
                  </div>
                  <p className="text-xs mt-0.5 text-muted-foreground leading-relaxed">
                    {message.text.split(/(@\w+\.\w+)/).map((part, i) =>
                      part.startsWith("@") ? (
                        <span key={i} className="text-primary font-medium">
                          {part}
                        </span>
                      ) : (
                        part
                      ),
                    )}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Resolution info */}
        {isResolved && thread.decisionRationale && (
          <div className="rounded-md bg-green-500/10 p-2.5 border border-green-500/20">
            <p className="text-xs text-green-700 dark:text-green-400">
              <span className="font-medium">Resolution: </span>
              {thread.decisionRationale}
            </p>
          </div>
        )}

        {/* Reply input */}
        {!isResolved && isReplying && (
          <div className="space-y-2">
            <Textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment... Use @ to mention"
              className="text-xs min-h-[60px] resize-none"
            />
            <div className="flex gap-2">
              <Button size="sm" className="text-xs h-7" onClick={handleSendComment}>
                <Send className="mr-1 h-3 w-3" />
                Send
              </Button>
              <Button size="sm" variant="ghost" className="text-xs h-7" onClick={() => setIsReplying(false)}>
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Actions */}
        {!isResolved && !isReplying && (
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              className="flex-1 text-xs h-7 bg-transparent"
              onClick={() => setIsReplying(true)}
            >
              <AtSign className="mr-1 h-3 w-3" />
              Reply
            </Button>
            {isDemoHighlighted ? (
              <Button size="sm" className="text-xs h-7" onClick={() => onResolve(thread.id, true)}>
                <Scale className="mr-1 h-3 w-3" />
                Resolve with Decision
              </Button>
            ) : (
              <Button
                size="sm"
                variant="outline"
                className="text-xs h-7 bg-transparent"
                onClick={() => onResolve(thread.id)}
              >
                <Check className="mr-1 h-3 w-3" />
                Resolve
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
