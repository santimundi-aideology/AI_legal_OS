"use client"

import { useState } from "react"
import {
  Brain,
  Plus,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowUpCircle,
  ExternalLink,
  Sparkles,
  BookmarkPlus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { getDecisionsByContractId, getUserById } from "@/lib/mock-data"
import { formatDate } from "@/lib/date-utils"
import type { DecisionOutcome } from "@/lib/types"
import type React from "react"

interface ContractDecisionLogProps {
  contractId: string
}

const outcomeConfig: Record<
  DecisionOutcome,
  { icon: React.ElementType; color: string; variant: "default" | "secondary" | "destructive" | "outline" }
> = {
  accepted: { icon: CheckCircle2, color: "text-green-600", variant: "default" },
  rejected: { icon: XCircle, color: "text-red-600", variant: "destructive" },
  exception: { icon: AlertTriangle, color: "text-amber-600", variant: "secondary" },
  "needs-escalation": { icon: ArrowUpCircle, color: "text-blue-600", variant: "outline" },
}

export function ContractDecisionLog({ contractId }: ContractDecisionLogProps) {
  const decisions = getDecisionsByContractId(contractId)
  const [selectedDecision, setSelectedDecision] = useState<string | null>(decisions[0]?.id || null)

  const activeDecision = decisions.find((d) => d.id === selectedDecision)

  return (
    <div className="flex flex-1">
      {/* Decision List */}
      <div className="w-80 border-r flex flex-col">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium flex items-center gap-2">
              <Brain className="h-4 w-4" />
              Decision Log
            </h3>
            <Button size="sm" variant="outline">
              <Plus className="h-4 w-4 mr-1" />
              Add
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">{decisions.length} decisions captured</p>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            {decisions.map((decision) => {
              const config = outcomeConfig[decision.outcome]
              const Icon = config.icon
              const approver = getUserById(decision.approver)
              return (
                <button
                  key={decision.id}
                  onClick={() => setSelectedDecision(decision.id)}
                  className={`w-full text-left rounded-lg p-3 transition-colors ${
                    selectedDecision === decision.id ? "bg-accent" : "hover:bg-accent/50"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <Icon className={`h-4 w-4 mt-0.5 ${config.color}`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium truncate">{decision.clauseName}</span>
                      </div>
                      <Badge variant={config.variant} className="text-xs capitalize mt-1">
                        {decision.outcome.replace("-", " ")}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">
                        {approver?.name} &bull; {formatDate(decision.createdAt)}
                      </p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </ScrollArea>
      </div>

      {/* Decision Detail */}
      <div className="flex-1 flex flex-col">
        {activeDecision ? (
          <ScrollArea className="flex-1">
            <div className="p-6 space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-semibold">{activeDecision.clauseName}</h2>
                  <p className="text-muted-foreground">
                    {formatDate(activeDecision.createdAt)} &bull; {getUserById(activeDecision.approver)?.name}
                  </p>
                </div>
                <Badge variant={outcomeConfig[activeDecision.outcome].variant} className="capitalize text-sm px-3 py-1">
                  {activeDecision.outcome.replace("-", " ")}
                </Badge>
              </div>

              {/* Add to Decision Memory Toggle */}
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <BookmarkPlus className="h-5 w-5 text-primary" />
                    <div>
                      <Label htmlFor="add-to-memory" className="font-medium">
                        Add to Decision Memory
                      </Label>
                      <p className="text-xs text-muted-foreground">Save this decision for future reference and reuse</p>
                    </div>
                  </div>
                  <Switch id="add-to-memory" defaultChecked />
                </CardContent>
              </Card>

              {/* Clause Text at Decision */}
              {activeDecision.clauseTextAtDecision && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Clause Text at Decision</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm bg-muted/50 p-3 rounded-lg">{activeDecision.clauseTextAtDecision}</p>
                  </CardContent>
                </Card>
              )}

              {/* Changes from Standard */}
              {activeDecision.changesFromStandard && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Changes from Standard</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{activeDecision.changesFromStandard}</p>
                  </CardContent>
                </Card>
              )}

              {/* Rationale */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Rationale</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed">{activeDecision.rationale}</p>
                </CardContent>
              </Card>

              {/* AI Recommended Stance */}
              {activeDecision.aiRecommendedStance && (
                <Card className="border-primary/20">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-primary" />
                      AI Recommended Future Stance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{activeDecision.aiRecommendedStance}</p>
                  </CardContent>
                </Card>
              )}

              {/* Precedent Links */}
              {activeDecision.precedentLinks.length > 0 && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Linked Precedents</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {activeDecision.precedentLinks.map((link) => (
                        <Button key={link} variant="ghost" className="w-full justify-start text-sm">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          {link}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </ScrollArea>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Brain className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">No decisions recorded yet</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
