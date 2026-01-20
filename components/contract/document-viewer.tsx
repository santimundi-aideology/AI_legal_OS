"use client"

import { forwardRef, useMemo } from "react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import type { Suggestion } from "@/lib/types"

interface Clause {
  id: string
  title: string
  level: number
  lineNumber: number
}

interface DocumentViewerProps {
  content: string
  viewMode: "original" | "redlined" | "diff"
  onViewModeChange: (mode: "original" | "redlined" | "diff") => void
  suggestions: Suggestion[]
  appliedChanges: Map<string, { timestamp: Date; editedText?: string }>
  selectedClauseId: string | null
  clauses: Clause[]
}

export const DocumentViewer = forwardRef<HTMLDivElement, DocumentViewerProps>(
  ({ content, viewMode, onViewModeChange, suggestions, appliedChanges, selectedClauseId, clauses }, ref) => {
    const pendingSuggestions = suggestions.filter((s) => s.status === "pending")
    const appliedSuggestions = suggestions.filter((s) => s.status === "applied")

    const lineStates = useMemo(() => {
      const states = new Map<number, { type: "pending" | "applied" | "rejected"; suggestion: Suggestion }>()
      suggestions.forEach((s) => {
        if (s.location.lineNumber !== undefined) {
          states.set(s.location.lineNumber, { type: s.status as "pending" | "applied" | "rejected", suggestion: s })
        }
      })
      return states
    }, [suggestions])

    const getClauseForLine = (lineNumber: number) => {
      for (let i = clauses.length - 1; i >= 0; i--) {
        if (clauses[i].lineNumber <= lineNumber) {
          return clauses[i]
        }
      }
      return null
    }

    const lines = content.split("\n")

    return (
      <div className="flex-1 flex flex-col border-r border-border min-w-0 bg-card min-h-0">
        {/* Toolbar */}
        <div className="flex items-center justify-between border-b border-border px-5 py-3 shrink-0 bg-card">
          <Tabs value={viewMode} onValueChange={(v) => onViewModeChange(v as typeof viewMode)}>
            <TabsList className="h-9 bg-muted/50">
              <TabsTrigger value="original" className="text-xs px-4 h-7">
                Original
              </TabsTrigger>
              <TabsTrigger value="redlined" className="text-xs px-4 h-7">
                Redlined
              </TabsTrigger>
              <TabsTrigger value="diff" className="text-xs px-4 h-7">
                Diff View
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex items-center gap-3 text-xs">
            <span className="text-success font-medium">{appliedSuggestions.length} applied</span>
            <span className="text-muted-foreground">|</span>
            <span className="text-primary font-medium">{pendingSuggestions.length} pending</span>
          </div>
        </div>

        {/* Document Content - light background, serif feel */}
        <div className="flex-1 overflow-auto">
          <div ref={ref} className="p-8 max-w-3xl mx-auto">
            <div className="space-y-0">
              {lines.map((line, index) => {
                const lineState = lineStates.get(index)
                const clause = getClauseForLine(index)
                const isClauseStart = clauses.some((c) => c.lineNumber === index)
                const isSelectedClause = clause?.id === selectedClauseId

                if (!line.trim()) {
                  return <div key={index} className="h-5" />
                }

                let highlight = ""
                let showDiff = false

                if (viewMode !== "original" && lineState) {
                  if (lineState.type === "pending") {
                    highlight = "bg-primary/5 border-l-2 border-primary/50"
                  } else if (lineState.type === "applied") {
                    highlight = "bg-success/5 border-l-2 border-success/50"
                  }
                  if (viewMode === "diff" && lineState.type !== "rejected") {
                    showDiff = true
                  }
                }

                return (
                  <div
                    key={index}
                    id={isClauseStart ? clause?.id : undefined}
                    data-clause-id={clause?.id}
                    className={cn(
                      "rounded px-4 py-1.5 transition-all duration-200",
                      highlight,
                      isSelectedClause && "ring-1 ring-primary/20 bg-primary/5",
                    )}
                  >
                    {showDiff && lineState?.suggestion ? (
                      <div className="space-y-2 my-1">
                        <div className="line-through text-muted-foreground/70 bg-muted/50 px-3 py-2 rounded text-sm">
                          {lineState.suggestion.beforeText}
                        </div>
                        <div className="bg-success/10 px-3 py-2 rounded text-sm text-foreground border border-success/20">
                          {appliedChanges.get(lineState.suggestion.id)?.editedText || lineState.suggestion.afterText}
                        </div>
                      </div>
                    ) : (
                      <p className="my-0 text-sm leading-7 text-foreground/90">{line}</p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  },
)

DocumentViewer.displayName = "DocumentViewer"
