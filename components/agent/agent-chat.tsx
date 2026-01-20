"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import {
  Send,
  Bot,
  User,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Loader2,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  Trash2,
  RotateCcw,
  FileText,
  Scale,
  Shield,
  PenTool,
  ClipboardCheck,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  agentType?: string
  confidence?: number
  toolsUsed?: string[]
  suggestedFollowUps?: string[]
  thinkingSteps?: Array<{
    type: string
    content: string
    toolName?: string
  }>
  timestamp: Date
  feedback?: "positive" | "negative" | null
}

interface AgentChatProps {
  contractId?: string
  contractText?: string
  organizationId?: string
  userId?: string
  className?: string
  title?: string
  placeholder?: string
  suggestedQuestions?: string[]
  showAgentSelector?: boolean
  defaultAgent?: string
}

const AGENT_OPTIONS = [
  { value: "auto", label: "Auto-route", icon: Sparkles, color: "text-primary" },
  { value: "contract-reviewer", label: "Contract Reviewer", icon: FileText, color: "text-blue-600" },
  { value: "negotiation-advisor", label: "Negotiation Advisor", icon: Scale, color: "text-purple-600" },
  { value: "compliance-checker", label: "Compliance Checker", icon: Shield, color: "text-green-600" },
  { value: "clause-drafter", label: "Clause Drafter", icon: PenTool, color: "text-amber-600" },
  { value: "due-diligence", label: "Due Diligence", icon: ClipboardCheck, color: "text-rose-600" },
]

export function AgentChat({
  contractId,
  contractText,
  organizationId,
  userId,
  className,
  title = "AI Legal Assistant",
  placeholder = "Ask about risks, suggest redlines, analyze clauses...",
  suggestedQuestions = [
    "What are the main risks in this contract?",
    "Suggest redlines for the liability clause",
    "Is the indemnification clause acceptable?",
    "What obligations do we have under this contract?",
  ],
  showAgentSelector = false,
  defaultAgent = "auto",
}: AgentChatProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [conversationId, setConversationId] = useState<string | null>(null)
  const [showThinking, setShowThinking] = useState<Record<string, boolean>>({})
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [selectedAgent, setSelectedAgent] = useState(defaultAgent)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: content.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/ai/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: content.trim(),
          conversationId,
          contractId,
          contractText,
          organizationId,
          userId,
          agentType: selectedAgent === "auto" ? undefined : selectedAgent,
          useConversationMemory: true,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to get response")
      }

      const data = await response.json()

      if (data.conversationId) {
        setConversationId(data.conversationId)
      }

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.answer,
        agentType: data.agentType,
        confidence: data.confidence,
        toolsUsed: data.toolsUsed,
        suggestedFollowUps: data.suggestedFollowUps,
        thinkingSteps: data.thinkingSteps,
        timestamp: new Date(),
        feedback: null,
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Chat error:", error)
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "I encountered an error processing your request. Please try again.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
      inputRef.current?.focus()
    }
  }, [isLoading, conversationId, contractId, contractText, organizationId, userId, selectedAgent])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  const toggleThinking = (messageId: string) => {
    setShowThinking((prev) => ({ ...prev, [messageId]: !prev[messageId] }))
  }

  const copyToClipboard = async (text: string, messageId: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(messageId)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  const handleFeedback = async (messageId: string, feedback: "positive" | "negative") => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId ? { ...msg, feedback } : msg
      )
    )

    // TODO: Send feedback to backend
    try {
      await fetch("/api/ai/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messageId,
          conversationId,
          feedback,
        }),
      }).catch(() => {
        // Silently fail - feedback is non-critical
      })
    } catch {
      // Ignore errors
    }
  }

  const clearConversation = () => {
    setMessages([])
    setConversationId(null)
  }

  const regenerateLastResponse = () => {
    if (messages.length >= 2) {
      const lastUserMessage = [...messages].reverse().find((m) => m.role === "user")
      if (lastUserMessage) {
        // Remove last assistant message
        setMessages((prev) => prev.slice(0, -1))
        sendMessage(lastUserMessage.content)
      }
    }
  }

  const getAgentBadgeColor = (agentType?: string) => {
    switch (agentType) {
      case "contract-reviewer":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20"
      case "negotiation-advisor":
        return "bg-purple-500/10 text-purple-600 border-purple-500/20"
      case "compliance-checker":
        return "bg-green-500/10 text-green-600 border-green-500/20"
      case "clause-drafter":
        return "bg-amber-500/10 text-amber-600 border-amber-500/20"
      case "due-diligence":
        return "bg-rose-500/10 text-rose-600 border-rose-500/20"
      default:
        return "bg-gray-500/10 text-gray-600 border-gray-500/20"
    }
  }

  const formatAgentName = (agentType?: string) => {
    switch (agentType) {
      case "contract-reviewer":
        return "Contract Reviewer"
      case "negotiation-advisor":
        return "Negotiation Advisor"
      case "compliance-checker":
        return "Compliance Checker"
      case "clause-drafter":
        return "Clause Drafter"
      case "due-diligence":
        return "Due Diligence"
      default:
        return "Assistant"
    }
  }

  const getAgentIcon = (agentType?: string) => {
    switch (agentType) {
      case "contract-reviewer":
        return FileText
      case "negotiation-advisor":
        return Scale
      case "compliance-checker":
        return Shield
      case "clause-drafter":
        return PenTool
      case "due-diligence":
        return ClipboardCheck
      default:
        return Bot
    }
  }

  return (
    <TooltipProvider>
      <Card className={cn("flex flex-col h-full", className)}>
        <CardHeader className="border-b px-4 py-3">
          <CardTitle className="flex items-center gap-2 text-base font-medium">
            <Bot className="h-5 w-5 text-primary" />
            {title}
            <div className="ml-auto flex items-center gap-2">
              {messages.length > 0 && (
                <>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={regenerateLastResponse}
                        disabled={isLoading}
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Regenerate last response</TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={clearConversation}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Clear conversation</TooltipContent>
                  </Tooltip>
                </>
              )}
              <Badge variant="secondary" className="text-xs">
                <Sparkles className="h-3 w-3 mr-1" />
                AI
              </Badge>
            </div>
          </CardTitle>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
          {/* Messages */}
          <ScrollArea ref={scrollRef} className="flex-1 p-4">
            {messages.length === 0 ? (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground text-center py-4">
                  Ask me anything about this contract. I can analyze risks, suggest redlines, and help with negotiations.
                </p>
                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground">Suggested questions:</p>
                  {suggestedQuestions.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => sendMessage(q)}
                      className="block w-full text-left text-sm p-2 rounded-md bg-muted/50 hover:bg-muted transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((message) => {
                  const AgentIcon = message.role === "assistant" ? getAgentIcon(message.agentType) : User
                  return (
                    <div
                      key={message.id}
                      className={cn(
                        "flex gap-3 group",
                        message.role === "user" ? "justify-end" : "justify-start"
                      )}
                    >
                      {message.role === "assistant" && (
                        <div className={cn(
                          "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
                          getAgentBadgeColor(message.agentType)
                        )}>
                          <AgentIcon className="h-4 w-4" />
                        </div>
                      )}

                      <div
                        className={cn(
                          "max-w-[85%] rounded-lg p-3 relative",
                          message.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        )}
                      >
                        {message.role === "assistant" && message.agentType && (
                          <div className="flex items-center gap-2 mb-2">
                            <Badge
                              variant="outline"
                              className={cn("text-xs", getAgentBadgeColor(message.agentType))}
                            >
                              {formatAgentName(message.agentType)}
                            </Badge>
                            {message.confidence && (
                              <span className="text-xs text-muted-foreground">
                                {Math.round(message.confidence * 100)}% confident
                              </span>
                            )}
                          </div>
                        )}

                        <div className="text-sm whitespace-pre-wrap">{message.content}</div>

                        {/* Action buttons for assistant messages */}
                        {message.role === "assistant" && (
                          <div className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-6 w-6"
                                  onClick={() => copyToClipboard(message.content, message.id)}
                                >
                                  {copiedId === message.id ? (
                                    <Check className="h-3 w-3 text-green-600" />
                                  ) : (
                                    <Copy className="h-3 w-3" />
                                  )}
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>Copy response</TooltipContent>
                            </Tooltip>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className={cn(
                                    "h-6 w-6",
                                    message.feedback === "positive" && "bg-green-100 text-green-600"
                                  )}
                                  onClick={() => handleFeedback(message.id, "positive")}
                                >
                                  <ThumbsUp className="h-3 w-3" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>Helpful</TooltipContent>
                            </Tooltip>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className={cn(
                                    "h-6 w-6",
                                    message.feedback === "negative" && "bg-red-100 text-red-600"
                                  )}
                                  onClick={() => handleFeedback(message.id, "negative")}
                                >
                                  <ThumbsDown className="h-3 w-3" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>Not helpful</TooltipContent>
                            </Tooltip>
                          </div>
                        )}

                        {/* Tools used */}
                        {message.toolsUsed && message.toolsUsed.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1">
                            {message.toolsUsed.map((tool, i) => (
                              <Badge key={i} variant="secondary" className="text-xs">
                                {tool.replace(/_/g, " ")}
                              </Badge>
                            ))}
                          </div>
                        )}

                        {/* Thinking steps (collapsible) */}
                        {message.thinkingSteps && message.thinkingSteps.length > 0 && (
                          <Collapsible className="mt-2">
                            <CollapsibleTrigger
                              onClick={() => toggleThinking(message.id)}
                              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                            >
                              {showThinking[message.id] ? (
                                <ChevronUp className="h-3 w-3" />
                              ) : (
                                <ChevronDown className="h-3 w-3" />
                              )}
                              View reasoning ({message.thinkingSteps.length} steps)
                            </CollapsibleTrigger>
                            <CollapsibleContent className="mt-2 space-y-1">
                              {message.thinkingSteps.map((step, i) => (
                                <div
                                  key={i}
                                  className="text-xs p-2 rounded bg-background/50 border"
                                >
                                  <span className="font-medium capitalize">{step.type}:</span>{" "}
                                  {step.toolName && (
                                    <Badge variant="outline" className="text-xs mx-1">
                                      {step.toolName}
                                    </Badge>
                                  )}
                                  <span className="text-muted-foreground">
                                    {step.content.slice(0, 200)}
                                    {step.content.length > 200 && "..."}
                                  </span>
                                </div>
                              ))}
                            </CollapsibleContent>
                          </Collapsible>
                        )}

                        {/* Suggested follow-ups */}
                        {message.suggestedFollowUps && message.suggestedFollowUps.length > 0 && (
                          <div className="mt-3 space-y-1">
                            <p className="text-xs text-muted-foreground">Follow-up questions:</p>
                            {message.suggestedFollowUps.map((q, i) => (
                              <button
                                key={i}
                                onClick={() => sendMessage(q)}
                                className="block w-full text-left text-xs p-1.5 rounded bg-background/50 hover:bg-background transition-colors"
                              >
                                → {q}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {message.role === "user" && (
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                          <User className="h-4 w-4 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                  )
                })}

                {isLoading && (
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Bot className="h-4 w-4 text-primary animate-pulse" />
                    </div>
                    <div className="bg-muted rounded-lg p-3">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span className="animate-pulse">Analyzing contract...</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </ScrollArea>

          {/* Input */}
          <div className="p-4 border-t space-y-3">
            {showAgentSelector && (
              <Select value={selectedAgent} onValueChange={setSelectedAgent}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select agent" />
                </SelectTrigger>
                <SelectContent>
                  {AGENT_OPTIONS.map((agent) => {
                    const Icon = agent.icon
                    return (
                      <SelectItem key={agent.value} value={agent.value}>
                        <div className="flex items-center gap-2">
                          <Icon className={cn("h-4 w-4", agent.color)} />
                          {agent.label}
                        </div>
                      </SelectItem>
                    )
                  })}
                </SelectContent>
              </Select>
            )}
            <div className="flex gap-2">
              <Textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                className="min-h-[44px] max-h-[120px] resize-none"
                disabled={isLoading}
              />
              <Button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || isLoading}
                size="icon"
                className="h-[44px] w-[44px]"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </TooltipProvider>
  )
}
