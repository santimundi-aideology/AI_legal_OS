"use client"

import { Sparkles, MessageSquare, Scale, CheckCircle2, XCircle, Clock } from "lucide-react"

interface ReviewProgressBarProps {
  pendingSuggestions: number
  appliedSuggestions: number
  rejectedSuggestions: number
  openComments: number
  resolvedComments: number
  decisionsCount: number
}

export function ReviewProgressBar({
  pendingSuggestions,
  appliedSuggestions,
  rejectedSuggestions,
  openComments,
  resolvedComments,
  decisionsCount,
}: ReviewProgressBarProps) {
  return (
    <div className="flex items-center justify-between gap-8 bg-sidebar border-b border-sidebar-border px-6 py-3 shrink-0">
      {/* Suggestions */}
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-sidebar-foreground/50" />
          <span className="text-xs font-medium text-sidebar-foreground/70 uppercase tracking-wide">Suggestions</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs text-sidebar-foreground">
              <span className="font-semibold text-primary">{pendingSuggestions}</span>
              <span className="text-sidebar-foreground/50 ml-1">pending</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-success" />
            <span className="text-xs text-sidebar-foreground">
              <span className="font-semibold text-success">{appliedSuggestions}</span>
              <span className="text-sidebar-foreground/50 ml-1">applied</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <XCircle className="h-3.5 w-3.5 text-sidebar-foreground/40" />
            <span className="text-xs text-sidebar-foreground">
              <span className="font-semibold text-sidebar-foreground/60">{rejectedSuggestions}</span>
              <span className="text-sidebar-foreground/50 ml-1">rejected</span>
            </span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-4 w-px bg-sidebar-border" />

      {/* Comments */}
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-sidebar-foreground/50" />
          <span className="text-xs font-medium text-sidebar-foreground/70 uppercase tracking-wide">Comments</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-sidebar-foreground">
            <span className="font-semibold text-sidebar-foreground">{openComments}</span>
            <span className="text-sidebar-foreground/50 ml-1">open</span>
          </span>
          <span className="text-xs text-sidebar-foreground">
            <span className="font-semibold text-success">{resolvedComments}</span>
            <span className="text-sidebar-foreground/50 ml-1">resolved</span>
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="h-4 w-px bg-sidebar-border" />

      {/* Decisions */}
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2">
          <Scale className="h-4 w-4 text-sidebar-foreground/50" />
          <span className="text-xs font-medium text-sidebar-foreground/70 uppercase tracking-wide">Decisions</span>
        </div>
        <span className="text-xs text-sidebar-foreground">
          <span className="font-semibold text-primary">{decisionsCount}</span>
          <span className="text-sidebar-foreground/50 ml-1">captured</span>
        </span>
      </div>
    </div>
  )
}
