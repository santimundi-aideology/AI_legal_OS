"use client"

import { FileText, AlertCircle, MessageSquare } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Suggestion, CommentThread } from "@/lib/types"

interface Clause {
  id: string
  title: string
  level: number
  lineNumber: number
}

interface ClauseOutlinePanelProps {
  clauses: Clause[]
  selectedClauseId: string | null
  onClauseSelect: (clauseId: string | null) => void
  suggestions: Suggestion[]
  threads: CommentThread[]
}

export function ClauseOutlinePanel({
  clauses,
  selectedClauseId,
  onClauseSelect,
  suggestions,
  threads,
}: ClauseOutlinePanelProps) {
  const getSuggestionCount = (clause: Clause) => {
    return suggestions.filter(
      (s) => s.status === "pending" && s.location.lineNumber && Math.abs(s.location.lineNumber - clause.lineNumber) < 8,
    ).length
  }

  const getThreadCount = (clause: Clause) => {
    return threads.filter(
      (t) => t.status === "open" && t.clauseId?.includes(clause.title.split(" ")[0]?.toLowerCase() || ""),
    ).length
  }

  return (
    <div className="w-64 border-r border-sidebar-border bg-sidebar text-sidebar-foreground flex flex-col shrink-0 min-h-0">
      <div className="flex items-center gap-2 px-5 py-4 border-b border-sidebar-border">
        <FileText className="h-4 w-4 text-sidebar-foreground/60" />
        <h3 className="text-sm font-medium tracking-tight">Document Outline</h3>
      </div>

      <div className="flex-1 overflow-auto">
        <nav className="p-3 space-y-0.5">
          {clauses.map((clause) => {
            const suggestionCount = getSuggestionCount(clause)
            const threadCount = getThreadCount(clause)
            const isSelected = selectedClauseId === clause.id

            return (
              <button
                key={clause.id}
                onClick={() => onClauseSelect(isSelected ? null : clause.id)}
                className={cn(
                  "flex w-full min-w-0 items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors duration-200",
                  "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  isSelected && "bg-sidebar-accent text-sidebar-accent-foreground",
                  !isSelected && "text-sidebar-foreground/70",
                  clause.level === 0 && "font-medium",
                  clause.level === 1 && "pl-5",
                  clause.level === 2 && "pl-7 text-xs",
                )}
              >
                <span className="truncate min-w-0 flex-1">{clause.title}</span>
                <div className="flex items-center gap-1.5 shrink-0">
                  {suggestionCount > 0 && (
                    <span className="flex items-center gap-0.5 text-primary">
                      <AlertCircle className="h-3 w-3" />
                      <span className="text-xs font-medium">{suggestionCount}</span>
                    </span>
                  )}
                  {threadCount > 0 && (
                    <span className="flex items-center gap-0.5 text-sidebar-foreground/50">
                      <MessageSquare className="h-3 w-3" />
                      <span className="text-xs">{threadCount}</span>
                    </span>
                  )}
                </div>
              </button>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
