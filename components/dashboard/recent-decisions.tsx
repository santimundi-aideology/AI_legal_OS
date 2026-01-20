import type React from "react"
import Link from "next/link"
import { Brain, ArrowRight, CheckCircle2, XCircle, AlertTriangle, ArrowUpCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { decisions, getUserById } from "@/lib/mock-data"
import { formatDistanceToNow } from "@/lib/date-utils"
import type { DecisionOutcome } from "@/lib/types"

const outcomeConfig: Record<
  DecisionOutcome,
  { icon: React.ElementType; variant: "default" | "secondary" | "destructive" | "outline" }
> = {
  accepted: { icon: CheckCircle2, variant: "default" },
  rejected: { icon: XCircle, variant: "destructive" },
  exception: { icon: AlertTriangle, variant: "secondary" },
  "needs-escalation": { icon: ArrowUpCircle, variant: "outline" },
}

export function RecentDecisions() {
  const recentDecisions = [...decisions]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          <div>
            <CardTitle>Recent Decisions</CardTitle>
            <CardDescription>Captured for institutional memory</CardDescription>
          </div>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/decisions">
            View all
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {recentDecisions.map((decision) => {
            const approver = getUserById(decision.approver)
            const config = outcomeConfig[decision.outcome]
            const Icon = config.icon
            return (
              <Link
                key={decision.id}
                href={`/decisions?selected=${decision.id}`}
                className="block rounded-lg border p-3 transition-colors hover:bg-accent"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      <span className="text-sm font-medium">{decision.clauseName}</span>
                    </div>
                    <p className="line-clamp-1 text-xs text-muted-foreground">{decision.rationale}</p>
                  </div>
                  <Badge variant={config.variant} className="text-xs capitalize">
                    {decision.outcome.replace("-", " ")}
                  </Badge>
                </div>
                <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                  {approver && <span>{approver.name}</span>}
                  <span>&bull;</span>
                  <span>{formatDistanceToNow(decision.createdAt)}</span>
                </div>
              </Link>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
