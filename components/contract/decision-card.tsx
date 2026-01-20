"use client"

import { CheckCircle2, XCircle, AlertTriangle, ArrowUpCircle, ExternalLink, User } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getUserById } from "@/lib/mock-data"
import type { Decision } from "@/lib/types"

interface DecisionCardProps {
  decision: Decision
}

const outcomeConfig = {
  accepted: {
    icon: CheckCircle2,
    label: "Accepted",
    headerBg: "bg-success/10",
    iconColor: "text-success",
    badgeBg: "bg-success/10 text-success border-success/20",
  },
  rejected: {
    icon: XCircle,
    label: "Rejected",
    headerBg: "bg-destructive/10",
    iconColor: "text-destructive",
    badgeBg: "bg-destructive/10 text-destructive border-destructive/20",
  },
  exception: {
    icon: AlertTriangle,
    label: "Exception",
    headerBg: "bg-primary/10",
    iconColor: "text-primary",
    badgeBg: "bg-primary/10 text-primary border-primary/20",
  },
  "needs-escalation": {
    icon: ArrowUpCircle,
    label: "Needs Escalation",
    headerBg: "bg-muted",
    iconColor: "text-muted-foreground",
    badgeBg: "bg-muted text-muted-foreground border-border",
  },
}

export function DecisionCard({ decision }: DecisionCardProps) {
  const config = outcomeConfig[decision.outcome]
  const Icon = config.icon
  const approver = getUserById(decision.approver)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    })
  }

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    })
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className={cn("px-4 py-3 border-b", config.headerBg)}>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <Icon className={cn("h-4 w-4", config.iconColor)} />
            <span className="text-sm font-medium">{decision.clauseName}</span>
          </div>
          <Badge variant="outline" className={cn("text-xs font-medium", config.badgeBg)}>
            {config.label}
          </Badge>
        </div>

        <div className="flex items-center gap-3 text-xs text-muted-foreground mt-2">
          <div className="flex items-center gap-1.5">
            <User className="h-3 w-3" />
            <span className="font-medium">{approver?.name || "Unknown"}</span>
          </div>
          <span className="text-muted-foreground/50">|</span>
          <span>{formatDate(decision.createdAt)}</span>
          <span className="text-muted-foreground/50">at</span>
          <span>{formatTime(decision.createdAt)}</span>
        </div>
      </CardHeader>

      <CardContent className="p-4 space-y-3">
        {/* Rationale - the main content */}
        <div className="rounded-md bg-muted/30 p-3">
          <p className="text-sm leading-relaxed">{decision.rationale}</p>
        </div>

        {decision.changesFromStandard && (
          <div className="text-sm border-l-2 border-primary/30 pl-3">
            <span className="font-medium text-muted-foreground">Deviation from standard: </span>
            <span className="text-foreground/80">{decision.changesFromStandard}</span>
          </div>
        )}

        {decision.aiRecommendedStance && (
          <div className="rounded-md bg-sidebar/30 border border-sidebar-border/50 p-3">
            <p className="text-sm">
              <span className="font-medium text-primary">AI Insight: </span>
              <span className="text-foreground/80">{decision.aiRecommendedStance}</span>
            </p>
          </div>
        )}

        {decision.precedentLinks.length > 0 && (
          <Button variant="ghost" size="sm" className="text-sm h-8 p-0 text-primary hover:text-primary/80">
            <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
            View related precedents ({decision.precedentLinks.length})
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
