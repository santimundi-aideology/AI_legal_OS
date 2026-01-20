"use client"

import { useState } from "react"
import { CheckSquare, Calendar, AlertCircle, CheckCircle2, Circle, Filter } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { obligations, contracts, getUserById } from "@/lib/mock-data"
import type { ObligationStatus } from "@/lib/types"

const statusConfig: Record<ObligationStatus, { icon: typeof Circle; color: string; label: string }> = {
  open: { icon: Circle, color: "text-amber-500", label: "Open" },
  done: { icon: CheckCircle2, color: "text-green-600", label: "Done" },
  "at-risk": { icon: AlertCircle, color: "text-red-600", label: "At Risk" },
}

export default function TasksPage() {
  const [statusFilter, setStatusFilter] = useState<ObligationStatus | "all">("all")

  const filteredObligations = obligations.filter((o) => statusFilter === "all" || o.status === statusFilter)

  const openCount = obligations.filter((o) => o.status === "open").length
  const atRiskCount = obligations.filter((o) => o.status === "at-risk").length
  const doneCount = obligations.filter((o) => o.status === "done").length

  const upcomingObligations = filteredObligations
    .filter((o) => o.dueDate && o.status !== "done")
    .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
            <CheckSquare className="h-6 w-6" />
            Tasks & Obligations
          </h1>
          <p className="text-muted-foreground">Track contract obligations and deadlines</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                <Circle className="h-5 w-5 text-amber-500" />
              </div>
              <div>
                <p className="text-2xl font-semibold">{openCount}</p>
                <p className="text-sm text-muted-foreground">Open</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/10">
                <AlertCircle className="h-5 w-5 text-red-500" />
              </div>
              <div>
                <p className="text-2xl font-semibold">{atRiskCount}</p>
                <p className="text-sm text-muted-foreground">At Risk</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-semibold">{doneCount}</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-4">
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as ObligationStatus | "all")}>
          <SelectTrigger className="w-[180px]">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="at-risk">At Risk</SelectItem>
            <SelectItem value="done">Done</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Obligations List */}
      <div className="space-y-4">
        {upcomingObligations.map((obligation) => {
          const config = statusConfig[obligation.status]
          const Icon = config.icon
          const contract = contracts.find((c) => c.id === obligation.contractId)
          const owner = obligation.owner ? getUserById(obligation.owner) : null

          return (
            <Card key={obligation.id} className={obligation.status === "at-risk" ? "border-destructive/50" : ""}>
              <CardContent className="py-4">
                <div className="flex items-start gap-4">
                  <Icon className={`h-5 w-5 mt-0.5 ${config.color}`} />
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium">{obligation.obligationText}</p>
                        <p className="text-sm text-muted-foreground">{contract?.title}</p>
                      </div>
                      <Badge
                        variant={
                          obligation.status === "at-risk"
                            ? "destructive"
                            : obligation.status === "done"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {config.label}
                      </Badge>
                    </div>

                    {obligation.riskNote && (
                      <p className="text-sm text-muted-foreground bg-muted/50 p-2 rounded mt-2">
                        {obligation.riskNote}
                      </p>
                    )}

                    <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                      {obligation.dueDate && (
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>
                            Due:{" "}
                            {new Date(obligation.dueDate).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                        </div>
                      )}
                      {owner && (
                        <div className="flex items-center gap-1">
                          <span>Owner: {owner.name}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
