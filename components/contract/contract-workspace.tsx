"use client"

import { useState, useMemo, useRef, useEffect, useCallback } from "react"
import { ClauseOutlinePanel } from "./clause-outline-panel"
import { DocumentViewer } from "./document-viewer"
import { RightPanel } from "./right-panel"
import { ReviewProgressBar } from "./review-progress-bar"
import { DemoSummaryOverlay } from "@/components/demo/demo-summary-overlay"
import { DemoRedlineOverlay } from "@/components/demo/demo-redline-overlay"
import { getSuggestionsByContractId, getThreadsByContractId, getDecisionsByContractId } from "@/lib/mock-data"
import { useDemo, DEMO_SUGGESTION_IDS, DEMO_THREAD_ID } from "@/lib/demo-context"
import type { Contract, ContractVersion, Suggestion, CommentThread, Decision, SuggestionStatus } from "@/lib/types"

interface ContractWorkspaceProps {
  contract: Contract
  version?: ContractVersion
  selectedClauseId: string | null
  onClauseSelect: (clauseId: string | null) => void
}

export function ContractWorkspace({ contract, version, selectedClauseId, onClauseSelect }: ContractWorkspaceProps) {
  const [viewMode, setViewMode] = useState<"original" | "redlined" | "diff">("redlined")
  const [suggestions, setSuggestions] = useState<Suggestion[]>(() => getSuggestionsByContractId(contract.id))
  const [threads, setThreads] = useState<CommentThread[]>(() => getThreadsByContractId(contract.id))
  const [decisions, setDecisions] = useState<Decision[]>(() => getDecisionsByContractId(contract.id))
  const [documentContent, setDocumentContent] = useState<string>(version?.content || "")
  const documentRef = useRef<HTMLDivElement>(null)

  const { state: demoState, markSuggestionApplied, markThreadResolved, nextStep } = useDemo()

  // Track applied changes with timestamps
  const [appliedChanges, setAppliedChanges] = useState<Map<string, { timestamp: Date; editedText?: string }>>(new Map())

  // Compute stats for progress bar
  const stats = useMemo(() => {
    const pending = suggestions.filter((s) => s.status === "pending").length
    const applied = suggestions.filter((s) => s.status === "applied").length
    const rejected = suggestions.filter((s) => s.status === "rejected").length
    const openThreads = threads.filter((t) => t.status === "open").length
    const resolvedThreads = threads.filter((t) => t.status === "resolved").length
    const decisionsCount = decisions.length

    return { pending, applied, rejected, openThreads, resolvedThreads, decisionsCount }
  }, [suggestions, threads, decisions])

  // Parse clauses from content
  const clauses = useMemo(() => {
    if (!version?.content) return []
    const lines = version.content.split("\n")
    const parsed: { id: string; title: string; level: number; lineNumber: number }[] = []

    lines.forEach((line, index) => {
      const trimmed = line.trim()
      const numberedMatch = trimmed.match(/^(\d+(?:\.\d+)?)\.\s+(.+)/)
      if (numberedMatch) {
        const [, number, title] = numberedMatch
        const level = number.includes(".") ? 2 : 1
        parsed.push({
          id: `clause-line-${index}`,
          title: `${number}. ${title.split(/[.!?]/)[0]}`,
          level,
          lineNumber: index,
        })
      } else if (
        trimmed === trimmed.toUpperCase() &&
        trimmed.length > 5 &&
        trimmed.length < 50 &&
        /[A-Z]/.test(trimmed)
      ) {
        parsed.push({
          id: `clause-line-${index}`,
          title: trimmed,
          level: 0,
          lineNumber: index,
        })
      }
    })

    return parsed
  }, [version?.content])

  useEffect(() => {
    if (demoState.isActive && demoState.currentStep === "apply-suggestions") {
      const allDemoSuggestionsApplied = DEMO_SUGGESTION_IDS.every((id) => demoState.appliedSuggestionIds.includes(id))
      if (allDemoSuggestionsApplied) {
        nextStep()
      }
    }
  }, [demoState.isActive, demoState.currentStep, demoState.appliedSuggestionIds, nextStep])

  useEffect(() => {
    if (demoState.isActive && demoState.currentStep === "resolve-comment" && demoState.resolvedThreadId) {
      nextStep()
    }
  }, [demoState.isActive, demoState.currentStep, demoState.resolvedThreadId, nextStep])

  // Handle applying a suggestion
  const handleApplySuggestion = useCallback(
    (suggestionId: string, editedText?: string) => {
      const suggestion = suggestions.find((s) => s.id === suggestionId)
      if (!suggestion) return

      // Update suggestion status
      setSuggestions((prev) =>
        prev.map((s) => (s.id === suggestionId ? { ...s, status: "applied" as SuggestionStatus } : s)),
      )

      // Track applied change with timestamp
      setAppliedChanges((prev) => {
        const newMap = new Map(prev)
        newMap.set(suggestionId, { timestamp: new Date(), editedText })
        return newMap
      })

      // Update document content
      const textToApply = editedText || suggestion.afterText
      setDocumentContent((prev) => prev.replace(suggestion.beforeText, textToApply))

      if (demoState.isActive && DEMO_SUGGESTION_IDS.includes(suggestionId)) {
        markSuggestionApplied(suggestionId)
      }
    },
    [suggestions, demoState.isActive, markSuggestionApplied],
  )

  // Handle rejecting a suggestion
  const handleRejectSuggestion = useCallback((suggestionId: string) => {
    setSuggestions((prev) =>
      prev.map((s) => (s.id === suggestionId ? { ...s, status: "rejected" as SuggestionStatus } : s)),
    )
  }, [])

  // Handle resolving a thread
  const handleResolveThread = useCallback(
    (threadId: string, withDecision?: boolean) => {
      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId
            ? { ...t, status: "resolved" as const, decisionRationale: "Exception granted with conditions." }
            : t,
        ),
      )

      if (demoState.isActive && threadId === DEMO_THREAD_ID) {
        markThreadResolved(threadId)

        // Add decision to the list if resolving with decision
        if (withDecision) {
          const newDecision: Decision = {
            id: "demo-decision-1",
            contractId: contract.id,
            clauseId: "section-liability",
            type: "exception",
            outcome: "Exception granted with conditions",
            rationale:
              "Strategic partnership value justifies accepting lower cap with additional insurance requirement.",
            createdBy: "user-1",
            createdAt: new Date().toISOString(),
            aiInsight: "Similar exceptions have been granted 3 times in the past year for strategic partnerships.",
          }
          setDecisions((prev) => [newDecision, ...prev])
        }
      }
    },
    [demoState.isActive, markThreadResolved, contract.id],
  )

  // Handle adding a comment
  const handleAddComment = useCallback((threadId: string, text: string) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  author: "user-2",
                  text,
                  timestamp: new Date().toISOString(),
                },
              ],
            }
          : t,
      ),
    )
  }, [])

  // Scroll to clause when selected
  useEffect(() => {
    if (selectedClauseId && documentRef.current) {
      const element = documentRef.current.querySelector(`[data-clause-id="${selectedClauseId}"]`)
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" })
      }
    }
  }, [selectedClauseId])

  return (
    <div className="flex flex-1 flex-col overflow-hidden relative min-h-0">
      <DemoSummaryOverlay />
      <DemoRedlineOverlay />

      {/* Sticky Review Progress Bar */}
      <ReviewProgressBar
        pendingSuggestions={stats.pending}
        appliedSuggestions={stats.applied}
        rejectedSuggestions={stats.rejected}
        openComments={stats.openThreads}
        resolvedComments={stats.resolvedThreads}
        decisionsCount={stats.decisionsCount}
      />

      {/* 3-Panel Layout */}
      <div className="flex flex-1 overflow-hidden min-h-0">
        {/* Left Panel - Clause Outline */}
        <ClauseOutlinePanel
          clauses={clauses}
          selectedClauseId={selectedClauseId}
          onClauseSelect={onClauseSelect}
          suggestions={suggestions}
          threads={threads}
        />

        {/* Center Panel - Document Viewer */}
        <DocumentViewer
          ref={documentRef}
          content={documentContent}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          suggestions={suggestions}
          appliedChanges={appliedChanges}
          selectedClauseId={selectedClauseId}
          clauses={clauses}
        />

        {/* Right Panel - AI Suggestions, Comments, Decisions, AI Chat */}
        <RightPanel
          suggestions={suggestions}
          threads={threads}
          decisions={decisions}
          appliedChanges={appliedChanges}
          onApplySuggestion={handleApplySuggestion}
          onRejectSuggestion={handleRejectSuggestion}
          onResolveThread={handleResolveThread}
          onAddComment={handleAddComment}
          contractId={contract.id}
          contractText={documentContent}
        />
      </div>
    </div>
  )
}
