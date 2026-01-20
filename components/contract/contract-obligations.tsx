"use client"

import { useState } from "react"
import {
  CheckSquare,
  Plus,
  Sparkles,
  Calendar,
  User,
  AlertCircle,
  CheckCircle2,
  Circle,
  Clock,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getObligationsByContractId, getUserById, users } from "@/lib/mock-data"
import { extractObligations, explainRisk } from "@/lib/ai-service"
import type { Obligation, ObligationStatus } from "@/lib/types"

interface ContractObligationsProps {
  contractId: string
}

const statusConfig: Record<ObligationStatus, { icon: typeof Circle; color: string; label: string }> = {
  open: { icon: Circle, color: "text-amber-500", label: "Open" },
  done: { icon: CheckCircle2, color: "text-green-600", label: "Done" },
  "at-risk": { icon: AlertCircle, color: "text-red-600", label: "At Risk" },
}

export function ContractObligations({ contractId }: ContractObligationsProps) {
  const [obligations, setObligations] = useState<Obligation[]>(getObligationsByContractId(contractId))
  const [isExtracting, setIsExtracting] = useState(false)
  const [selectedObligation, setSelectedObligation] = useState<string | null>(null)
  const [explanation, setExplanation] = useState<string | null>(null)

  const handleExtractObligations = async () => {
    setIsExtracting(true)
    try {
      const result = await extractObligations("")
      console.log("Extracted obligations:", result.data)
    } finally {
      setIsExtracting(false)
    }
  }

  const handleExplainObligation = async (obligation: Obligation) => {
    setSelectedObligation(obligation.id)
    const result = await explainRisk(obligation.obligationText, "obligation context")
    setExplanation(result.data)
  }

  const handleStatusChange = (obligationId: string, status: ObligationStatus) => {
    setObligations((prev) => prev.map((o) => (o.id === obligationId ? { ...o, status } : o)))
  }

  const handleOwnerChange = (obligationId: string, owner: string) => {
    setObligations((prev) => prev.map((o) => (o.id === obligationId ? { ...o, owner } : o)))
  }

  return (
    <div className="flex-1 overflow-auto p-6">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <CheckSquare className="h-5 w-5" />
              Contract Obligations
            </h2>
            <p className="text-sm text-muted-foreground">{obligations.length} obligations tracked</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleExtractObligations} disabled={isExtracting}>
              {isExtracting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
              Extract Obligations
            </Button>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Manually
            </Button>
          </div>
        </div>

        {/* Obligations List */}
        <div className="space-y-4">
          {obligations.map((obligation) => {
            const config = statusConfig[obligation.status]
            const Icon = config.icon
            const owner = obligation.owner ? getUserById(obligation.owner) : null

            return (
              <Card key={obligation.id} className={obligation.status === "at-risk" ? "border-destructive/50" : ""}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="mt-1">
                      <Icon className={`h-5 w-5 ${config.color}`} />
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between">
                        <p className="font-medium">{obligation.obligationText}</p>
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
                        <p className="text-sm text-muted-foreground bg-muted/50 p-2 rounded">{obligation.riskNote}</p>
                      )}

                      <div className="flex items-center gap-4 flex-wrap">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <Select
                            value={obligation.owner || ""}
                            onValueChange={(v) => handleOwnerChange(obligation.id, v)}
                          >
                            <SelectTrigger className="h-8 w-40">
                              <SelectValue placeholder="Assign owner" />
                            </SelectTrigger>
                            <SelectContent>
                              {users.map((user) => (
                                <SelectItem key={user.id} value={user.id}>
                                  {user.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        {obligation.dueDate && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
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

                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <Select
                            value={obligation.status}
                            onValueChange={(v) => handleStatusChange(obligation.id, v as ObligationStatus)}
                          >
                            <SelectTrigger className="h-8 w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="open">Open</SelectItem>
                              <SelectItem value="done">Done</SelectItem>
                              <SelectItem value="at-risk">At Risk</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-xs"
                          onClick={() => handleExplainObligation(obligation)}
                        >
                          <Sparkles className="h-3 w-3 mr-1" />
                          Explain Risk
                        </Button>
                        <Button variant="ghost" size="sm" className="text-xs">
                          <Calendar className="h-3 w-3 mr-1" />
                          Add Reminder
                        </Button>
                      </div>

                      {selectedObligation === obligation.id && explanation && (
                        <Card className="bg-primary/5 border-primary/20">
                          <CardContent className="p-3">
                            <div className="flex items-center gap-2 mb-2">
                              <Sparkles className="h-4 w-4 text-primary" />
                              <span className="text-sm font-medium">AI Explanation</span>
                            </div>
                            <p className="text-sm">{explanation}</p>
                          </CardContent>
                        </Card>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
