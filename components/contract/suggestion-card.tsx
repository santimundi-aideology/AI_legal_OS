"use client"

import { useEffect, useRef, useState } from "react"
import { Check, X, Edit3, ChevronDown, ChevronRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"
import type { Suggestion } from "@/lib/types"

interface SuggestionCardProps {
  suggestion: Suggestion
  appliedAt?: Date
  editedText?: string
  onApply: (suggestionId: string, editedText?: string) => void
  onReject: (suggestionId: string) => void
  isDemoHighlighted?: boolean
}

export function SuggestionCard({
  suggestion,
  appliedAt,
  editedText,
  onApply,
  onReject,
  isDemoHighlighted,
}: SuggestionCardProps) {
  const actionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [isExpanded, setIsExpanded] = useState(suggestion.status === "pending")
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(suggestion.afterText)
  const [pendingAction, setPendingAction] = useState<"apply" | "reject" | null>(null)

  const isApplied = suggestion.status === "applied"
  const isRejected = suggestion.status === "rejected"
  const clauseLabel = suggestion.location.clauseId || suggestion.location.sectionAnchor || "General"

  const handleApplyEdited = () => {
    triggerDelayedAction("apply", editValue)
  }

  const triggerDelayedAction = (action: "apply" | "reject", editedText?: string) => {
    if (pendingAction || isApplied || isRejected) return
    setPendingAction(action)
    setIsEditing(false)

    if (actionTimeoutRef.current) {
      clearTimeout(actionTimeoutRef.current)
    }

    actionTimeoutRef.current = setTimeout(() => {
      if (action === "apply") {
        onApply(suggestion.id, editedText)
      } else {
        onReject(suggestion.id)
      }
      setPendingAction(null)
    }, 700)
  }

  useEffect(() => {
    return () => {
      if (actionTimeoutRef.current) {
        clearTimeout(actionTimeoutRef.current)
      }
    }
  }, [])

  const formatTimestamp = (date: Date) => {
    return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
  }

  const riskColors = {
    high: "bg-destructive/15 text-destructive border-destructive/20",
    medium: "bg-primary/15 text-primary border-primary/20",
    low: "bg-muted text-muted-foreground border-border",
  }

  return (
    <Card
      className={cn(
        "overflow-hidden transition-all duration-200",
        isApplied && "border-success/30 bg-success/5",
        isRejected && "opacity-40",
        isDemoHighlighted && "border-primary/50 ring-1 ring-primary/20",
      )}
    >
      <CardHeader
        className={cn(
          "px-4 py-3 border-b",
          isApplied ? "bg-success/10 border-success/20" : "bg-sidebar/50 border-border/50",
        )}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            {isDemoHighlighted && <Star className="h-3.5 w-3.5 text-primary fill-primary" />}
            <Badge variant="outline" className={cn("text-xs font-medium", riskColors[suggestion.riskLevel])}>
              {suggestion.riskLevel} risk
            </Badge>
            <span className="text-xs text-muted-foreground">{clauseLabel.replace(/-/g, " ")}</span>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-muted-foreground hover:text-foreground p-0.5 transition-colors"
          >
            {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </button>
        </div>

        {isApplied && (
          <div className="flex items-center gap-1.5 text-xs text-success mt-2">
            <Check className="h-3 w-3" />
            <span className="font-medium">Applied</span>
            {appliedAt && <span className="text-success/70">at {formatTimestamp(appliedAt)}</span>}
            {editedText && <span className="text-primary">(edited)</span>}
          </div>
        )}

        {isDemoHighlighted && !isApplied && (
          <p className="text-xs text-primary mt-2 font-medium">Click Apply to continue demo</p>
        )}
      </CardHeader>

      {isExpanded && (
        <CardContent className="p-4 space-y-4">
          <div className="space-y-3">
            <div className="rounded-md bg-muted/50 p-3 border border-border/50">
              <p className="text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wide">Current</p>
              <p className="text-sm leading-relaxed line-through text-muted-foreground">{suggestion.beforeText}</p>
            </div>
            <div className="rounded-md bg-success/5 p-3 border border-success/20">
              <p className="text-xs font-medium text-success mb-1.5 uppercase tracking-wide">Suggested</p>
              <p className="text-sm leading-relaxed text-foreground">{editedText || suggestion.afterText}</p>
            </div>
          </div>

          {/* Rationale - muted, authoritative */}
          <div className="rounded-md bg-muted/30 p-3">
            <p className="text-sm leading-relaxed">
              <span className="font-medium text-muted-foreground">Rationale: </span>
              <span className="text-foreground/80">{suggestion.rationale}</span>
            </p>
          </div>

          {/* Inline Editor */}
          {isEditing && (
            <div className="space-y-3 border rounded-md p-4 bg-background">
              <p className="text-sm font-medium">Edit suggested text:</p>
              <Textarea
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                className="text-sm min-h-[100px] resize-none"
              />
              <div className="flex gap-2">
                <Button size="sm" className="flex-1 h-9" onClick={handleApplyEdited} disabled={pendingAction !== null}>
                  {pendingAction === "apply" ? (
                    <>
                      <Spinner className="mr-1.5 h-3.5 w-3.5" />
                      Applying
                    </>
                  ) : (
                    <>
                      <Check className="mr-1.5 h-3.5 w-3.5" />
                      Apply Edited
                    </>
                  )}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-9 bg-transparent"
                  onClick={() => {
                    setIsEditing(false)
                    setEditValue(suggestion.afterText)
                  }}
                  disabled={pendingAction !== null}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {!isApplied && !isRejected && !isEditing && (
            <div className="flex gap-2 pt-1">
              <Button
                size="sm"
                className={cn("flex-1 h-9", isDemoHighlighted && "bg-primary hover:bg-primary/90")}
                onClick={() => triggerDelayedAction("apply")}
                disabled={pendingAction !== null}
              >
                {pendingAction === "apply" ? (
                  <>
                    <Spinner className="mr-1.5 h-3.5 w-3.5" />
                    Applying
                  </>
                ) : (
                  <>
                    <Check className="mr-1.5 h-3.5 w-3.5" />
                    Apply
                  </>
                )}
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="h-9 bg-transparent"
                onClick={() => triggerDelayedAction("reject")}
                disabled={pendingAction !== null}
              >
                {pendingAction === "reject" ? (
                  <>
                    <Spinner className="mr-1.5 h-3.5 w-3.5" />
                    Rejecting
                  </>
                ) : (
                  <>
                    <X className="mr-1.5 h-3.5 w-3.5" />
                    Reject
                  </>
                )}
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="h-9 px-3 bg-transparent"
                onClick={() => setIsEditing(true)}
                disabled={pendingAction !== null}
              >
                <Edit3 className="h-3.5 w-3.5" />
              </Button>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  )
}
