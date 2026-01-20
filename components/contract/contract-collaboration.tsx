"use client"

import { useState } from "react"
import {
  MessageSquare,
  Plus,
  CheckCircle2,
  Circle,
  AtSign,
  Sparkles,
  Send,
  ChevronRight,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"
import { MentionsTextarea } from "@/components/collaboration/mentions-input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getThreadsByContractId, getUserById } from "@/lib/mock-data"
import { formatDistanceToNow } from "@/lib/date-utils"
import type { DecisionOutcome } from "@/lib/types"
import { summarizeThread } from "@/lib/ai-service"

interface ContractCollaborationProps {
  contractId: string
}

export function ContractCollaboration({ contractId }: ContractCollaborationProps) {
  const threads = getThreadsByContractId(contractId)
  const [selectedThread, setSelectedThread] = useState<string | null>(threads[0]?.id || null)
  const [newMessage, setNewMessage] = useState("")
  const [mentionedUserIds, setMentionedUserIds] = useState<string[]>([])
  const [isResolving, setIsResolving] = useState(false)
  const [decisionTag, setDecisionTag] = useState<DecisionOutcome | "">("")
  const [decisionRationale, setDecisionRationale] = useState("")

  const activeThread = threads.find((t) => t.id === selectedThread)
  const openThreads = threads.filter((t) => t.status === "open")
  const resolvedThreads = threads.filter((t) => t.status === "resolved")

  const handleSendMessage = () => {
    if (!newMessage.trim()) return
    // In real app, this would add to the thread
    console.log("Sending message:", newMessage, "mentions:", mentionedUserIds)
    setNewMessage("")
    setMentionedUserIds([])
  }

  const handleSummarize = async () => {
    if (!activeThread) return
    const result = await summarizeThread(activeThread.messages)
    console.log("Thread summary:", result.data)
  }

  return (
    <div className="flex flex-1 min-h-0">
      {/* Thread List */}
      <div className="w-80 border-r flex flex-col min-h-0">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium">Comment Threads</h3>
            <Button size="sm" variant="outline">
              <Plus className="h-4 w-4 mr-1" />
              New
            </Button>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="text-xs">
              {openThreads.length} Open
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {resolvedThreads.length} Resolved
            </Badge>
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            {threads.map((thread) => {
              const lastMessage = thread.messages[thread.messages.length - 1]
              const author = getUserById(lastMessage?.author)
              return (
                <button
                  key={thread.id}
                  onClick={() => setSelectedThread(thread.id)}
                  className={`w-full text-left rounded-lg p-3 transition-colors ${
                    selectedThread === thread.id ? "bg-accent" : "hover:bg-accent/50"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {thread.status === "resolved" ? (
                      <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5" />
                    ) : (
                      <Circle className="h-4 w-4 text-amber-500 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium truncate">
                          {thread.sectionAnchor?.replace(/-/g, " ") || "General"}
                        </span>
                        {thread.decisionTag && (
                          <Badge variant="outline" className="text-xs capitalize">
                            {thread.decisionTag}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground truncate mt-0.5">{lastMessage?.text}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {author?.name} &bull; {formatDistanceToNow(lastMessage?.timestamp || "")}
                      </p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </ScrollArea>
      </div>

      {/* Thread Detail */}
      <div className="flex-1 flex flex-col min-h-0">
        {activeThread ? (
          <>
            <div className="p-4 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium capitalize">{activeThread.sectionAnchor?.replace(/-/g, " ")}</h3>
                  <p className="text-sm text-muted-foreground">
                    {activeThread.messages.length} messages &bull;{" "}
                    {activeThread.assignedTo && `Assigned to ${getUserById(activeThread.assignedTo)?.name}`}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleSummarize}>
                    <Sparkles className="h-4 w-4 mr-1" />
                    Summarize
                  </Button>
                  {activeThread.status === "open" && (
                    <Button size="sm" onClick={() => setIsResolving(true)}>
                      Resolve
                    </Button>
                  )}
                </div>
              </div>
            </div>

            <ScrollArea className="flex-1">
              <div className="p-4 space-y-4">
                {activeThread.messages.map((message) => {
                  const author = getUserById(message.author)
                  return (
                    <div key={message.id} className="flex gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {author?.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{author?.name}</span>
                          <span className="text-xs text-muted-foreground">
                            {formatDistanceToNow(message.timestamp)}
                          </span>
                        </div>
                        <p className="text-sm mt-1">{message.text}</p>
                      </div>
                    </div>
                  )
                })}

                {activeThread.status === "resolved" && activeThread.decisionRationale && (
                  <Card className="bg-green-500/5 border-green-500/20">
                    <CardContent className="p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        <span className="text-sm font-medium">Resolved - {activeThread.decisionTag}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{activeThread.decisionRationale}</p>
                    </CardContent>
                  </Card>
                )}

                {isResolving && (
                  <Card className="border-primary">
                    <CardHeader className="p-3 pb-2">
                      <CardTitle className="text-sm flex items-center gap-2">
                        <AlertCircle className="h-4 w-4" />
                        Resolve Thread
                      </CardTitle>
                      <CardDescription className="text-xs">Decision required when resolving</CardDescription>
                    </CardHeader>
                    <CardContent className="p-3 pt-0 space-y-3">
                      <Select value={decisionTag} onValueChange={(v) => setDecisionTag(v as DecisionOutcome)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select decision..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="accepted">Approved</SelectItem>
                          <SelectItem value="exception">Exception</SelectItem>
                          <SelectItem value="rejected">Rejected</SelectItem>
                          <SelectItem value="needs-escalation">Needs Escalation</SelectItem>
                        </SelectContent>
                      </Select>
                      <Textarea
                        placeholder="Decision rationale (required)..."
                        value={decisionRationale}
                        onChange={(e) => setDecisionRationale(e.target.value)}
                        className="min-h-[80px]"
                      />
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1" disabled={!decisionTag || !decisionRationale}>
                          <ChevronRight className="h-4 w-4 mr-1" />
                          Resolve & Add to Decision Memory
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => setIsResolving(false)}>
                          Cancel
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </ScrollArea>

            {activeThread.status === "open" && !isResolving && (
              <div className="p-4 border-t">
                <div className="flex gap-2">
                  <MentionsTextarea
                    placeholder="Add a comment... Use @ to mention someone"
                    value={newMessage ?? ""}
                    onChange={(value, mentions) => {
                      setNewMessage(value ?? "")
                      setMentionedUserIds(mentions)
                    }}
                  />
                </div>
                <div className="flex items-center justify-between mt-2">
                  <Button variant="ghost" size="sm">
                    <AtSign className="h-4 w-4 mr-1" />
                    Mention
                  </Button>
                  <Button size="sm" onClick={handleSendMessage}>
                    <Send className="h-4 w-4 mr-1" />
                    Send
                  </Button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageSquare className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">Select a thread or create a new one</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
