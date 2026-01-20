import Link from "next/link"
import { Calendar, ArrowRight, AlertCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { obligations, contracts } from "@/lib/mock-data"

export function UpcomingObligations() {
  const upcomingObligations = obligations
    .filter((o) => o.status !== "done")
    .sort((a, b) => {
      if (!a.dueDate) return 1
      if (!b.dueDate) return -1
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
    })
    .slice(0, 5)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          <div>
            <CardTitle>Upcoming Obligations</CardTitle>
            <CardDescription>Deadlines and deliverables to track</CardDescription>
          </div>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/tasks">
            View all
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {upcomingObligations.map((obligation) => {
            const contract = contracts.find((c) => c.id === obligation.contractId)
            return (
              <div key={obligation.id} className="flex items-start justify-between rounded-lg border p-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{obligation.obligationText}</span>
                    {obligation.status === "at-risk" && <AlertCircle className="h-4 w-4 text-destructive" />}
                  </div>
                  <p className="text-xs text-muted-foreground">{contract?.title}</p>
                </div>
                <div className="text-right">
                  {obligation.dueDate && (
                    <Badge variant={obligation.status === "at-risk" ? "destructive" : "outline"} className="text-xs">
                      {new Date(obligation.dueDate).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </Badge>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
