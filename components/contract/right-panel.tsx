"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SuggestionCard } from "./suggestion-card"
import { CommentThreadCard } from "./comment-thread-card"
import { DecisionCard } from "./decision-card"
import { AgentChat } from "@/components/agent"
import { Sparkles, MessageSquare, Scale, Bot } from "lucide-react"
import { useDemo, DEMO_SUGGESTION_IDS, DEMO_THREAD_ID } from "@/lib/demo-context"
import { DemoHighlight } from "@/components/demo/demo-highlight"
import type { Suggestion, CommentThread, Decision } from "@/lib/types"

interface RightPanelProps {
  suggestions: Suggestion[]
  threads: CommentThread[]
  decisions: Decision[]
  appliedChanges: Map<string, { timestamp: Date; editedText?: string }>
  onApplySuggestion: (suggestionId: string, editedText?: string) => void
  onRejectSuggestion: (suggestionId: string) => void
  onResolveThread: (threadId: string, withDecision?: boolean) => void
  onAddComment: (threadId: string, text: string) => void
  contractId?: string
  contractText?: string
}

export function RightPanel({
  suggestions,
  threads,
  decisions,
  appliedChanges,
  onApplySuggestion,
  onRejectSuggestion,
  onResolveThread,
  onAddComment,
  contractId,
  contractText,
}: RightPanelProps) {
  const [activeTab, setActiveTab] = useState("suggestions")
  const { state: demoState } = useDemo()

  const pendingSuggestions = suggestions.filter((s) => s.status === "pending")
  const appliedSuggestions = suggestions.filter((s) => s.status === "applied")
  const openThreads = threads.filter((t) => t.status === "open")
  const resolvedThreads = threads.filter((t) => t.status === "resolved")

  const effectiveTab = demoState.isActive && demoState.currentStep === "resolve-comment" ? "comments" : activeTab

  return (
    <div className="w-96 flex flex-col shrink-0 bg-muted/30 border-l border-border min-h-0">
      <Tabs value={effectiveTab} onValueChange={setActiveTab} className="flex-1 flex flex-col min-h-0">
        <div className="border-b border-border px-1 shrink-0 bg-muted/20">
          <TabsList className="h-12 w-full bg-transparent p-0 gap-0">
            <DemoHighlight activeOnSteps={["apply-suggestions"]} pulseColor="amber">
              <TabsTrigger
                value="suggestions"
                className="flex-1 min-w-0 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent gap-1 px-2 transition-colors"
              >
                <Sparkles className="h-4 w-4 shrink-0" />
                <span className="text-xs font-medium truncate">AI Suggestions</span>
                {pendingSuggestions.length > 0 && (
                  <span className="ml-1 text-xs bg-primary/15 text-primary px-2 py-0.5 rounded-full font-medium shrink-0">
                    {pendingSuggestions.length}
                  </span>
                )}
              </TabsTrigger>
            </DemoHighlight>
            <DemoHighlight activeOnSteps={["resolve-comment"]} pulseColor="primary">
              <TabsTrigger
                value="comments"
                className="flex-1 min-w-0 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent gap-1 px-2 transition-colors"
              >
                <MessageSquare className="h-4 w-4 shrink-0" />
                <span className="text-xs font-medium truncate">Comments</span>
                {openThreads.length > 0 && (
                  <span className="ml-1 text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full font-medium shrink-0">
                    {openThreads.length}
                  </span>
                )}
              </TabsTrigger>
            </DemoHighlight>
            <TabsTrigger
              value="decisions"
              className="flex-1 min-w-0 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent gap-1 px-2 transition-colors"
            >
              <Scale className="h-4 w-4 shrink-0" />
              <span className="text-xs font-medium truncate">Decisions</span>
              <span className="ml-1 text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full font-medium shrink-0">
                {decisions.length}
              </span>
            </TabsTrigger>
            <TabsTrigger
              value="ai-chat"
              className="flex-1 min-w-0 h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent gap-1 px-2 transition-colors"
            >
              <Bot className="h-4 w-4 shrink-0" />
              <span className="text-xs font-medium truncate">AI Chat</span>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* AI Suggestions Tab */}
        <TabsContent value="suggestions" className="flex-1 m-0 overflow-auto min-h-0">
            <div className="p-4 space-y-4">
              {pendingSuggestions.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide px-1">
                    Pending Review
                  </h4>
                  {pendingSuggestions.map((suggestion) => {
                    const isDemoSuggestion =
                      demoState.isActive &&
                      demoState.currentStep === "apply-suggestions" &&
                      DEMO_SUGGESTION_IDS.includes(suggestion.id)
                    return (
                      <DemoHighlight
                        key={suggestion.id}
                        activeOnSteps={isDemoSuggestion ? ["apply-suggestions"] : []}
                        pulseColor="amber"
                      >
                        <SuggestionCard
                          suggestion={suggestion}
                          onApply={onApplySuggestion}
                          onReject={onRejectSuggestion}
                          isDemoHighlighted={isDemoSuggestion}
                        />
                      </DemoHighlight>
                    )
                  })}
                </div>
              )}

              {appliedSuggestions.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide px-1">Applied</h4>
                  {appliedSuggestions.map((suggestion) => (
                    <SuggestionCard
                      key={suggestion.id}
                      suggestion={suggestion}
                      appliedAt={appliedChanges.get(suggestion.id)?.timestamp}
                      editedText={appliedChanges.get(suggestion.id)?.editedText}
                      onApply={onApplySuggestion}
                      onReject={onRejectSuggestion}
                    />
                  ))}
                </div>
              )}

              {pendingSuggestions.length === 0 && appliedSuggestions.length === 0 && (
                <div className="text-center py-12">
                  <Sparkles className="h-10 w-10 mx-auto text-muted-foreground/30 mb-3" />
                  <p className="text-sm text-muted-foreground">No suggestions available</p>
                </div>
              )}
            </div>
        </TabsContent>

        {/* Comments Tab */}
        <TabsContent value="comments" className="flex-1 m-0 overflow-auto min-h-0">
            <div className="p-4 space-y-4">
              {openThreads.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide px-1">
                    Open Threads
                  </h4>
                  {openThreads.map((thread) => {
                    const isDemoThread =
                      demoState.isActive && demoState.currentStep === "resolve-comment" && thread.id === DEMO_THREAD_ID
                    return (
                      <DemoHighlight
                        key={thread.id}
                        activeOnSteps={isDemoThread ? ["resolve-comment"] : []}
                        pulseColor="primary"
                      >
                        <CommentThreadCard
                          thread={thread}
                          onResolve={onResolveThread}
                          onAddComment={onAddComment}
                          isDemoHighlighted={isDemoThread}
                        />
                      </DemoHighlight>
                    )
                  })}
                </div>
              )}

              {resolvedThreads.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide px-1">Resolved</h4>
                  {resolvedThreads.map((thread) => (
                    <CommentThreadCard
                      key={thread.id}
                      thread={thread}
                      onResolve={onResolveThread}
                      onAddComment={onAddComment}
                    />
                  ))}
                </div>
              )}

              {threads.length === 0 && (
                <div className="text-center py-12">
                  <MessageSquare className="h-10 w-10 mx-auto text-muted-foreground/30 mb-3" />
                  <p className="text-sm text-muted-foreground">No comments yet</p>
                </div>
              )}
            </div>
        </TabsContent>

        {/* Decisions Tab */}
        <TabsContent value="decisions" className="flex-1 m-0 overflow-auto min-h-0">
            <div className="p-4 space-y-4">
              {decisions.map((decision) => (
                <DecisionCard key={decision.id} decision={decision} />
              ))}

              {decisions.length === 0 && (
                <div className="text-center py-12">
                  <Scale className="h-10 w-10 mx-auto text-muted-foreground/30 mb-3" />
                  <p className="text-sm text-muted-foreground">No decisions recorded</p>
                </div>
              )}
            </div>
        </TabsContent>

        {/* AI Chat Tab */}
        <TabsContent value="ai-chat" className="flex-1 m-0 overflow-hidden min-h-0">
          <AgentChat
            contractId={contractId}
            contractText={contractText}
            className="h-full border-0 rounded-none"
            title=""
            suggestedQuestions={[
              "What are the main risks?",
              "Is the liability cap acceptable?",
              "Suggest improvements for indemnification",
              "Extract all our obligations",
            ]}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}
