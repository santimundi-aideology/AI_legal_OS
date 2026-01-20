"use client"

import { useState } from "react"
import {
  Search,
  Brain,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowUpCircle,
  ExternalLink,
  Sparkles,
  Copy,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { decisions, contracts, getUserById } from "@/lib/mock-data"
import { formatDate } from "@/lib/date-utils"
import type { Decision, DecisionOutcome } from "@/lib/types"
import type React from "react"

const outcomeConfig: Record<
  DecisionOutcome,
  { icon: React.ElementType; color: string; variant: "default" | "secondary" | "destructive" | "outline" }
> = {
  accepted: { icon: CheckCircle2, color: "text-green-600", variant: "default" },
  rejected: { icon: XCircle, color: "text-red-600", variant: "destructive" },
  exception: { icon: AlertTriangle, color: "text-amber-600", variant: "secondary" },
  "needs-escalation": { icon: ArrowUpCircle, color: "text-blue-600", variant: "outline" },
}

export default function DecisionMemoryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [outcomeFilter, setOutcomeFilter] = useState<DecisionOutcome | "all">("all")
  const [clauseTypeFilter, setClauseTypeFilter] = useState<string>("all")
  const [selectedDecision, setSelectedDecision] = useState<Decision | null>(null)

  const clauseTypes = [...new Set(decisions.map((d) => d.clauseName))]

  const filteredDecisions = decisions.filter((decision) => {
    const matchesSearch =
      decision.clauseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      decision.rationale.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesOutcome = outcomeFilter === "all" || decision.outcome === outcomeFilter
    const matchesClauseType = clauseTypeFilter === "all" || decision.clauseName === clauseTypeFilter
    return matchesSearch && matchesOutcome && matchesClauseType
  })

  const getContractTitle = (contractId: string) => {
    return contracts.find((c) => c.id === contractId)?.title || "Unknown Contract"
  }

  const getLinkedContractIds = (decision: Decision) => {
    const matches = decisions.filter((candidate) => {
      if (candidate.id === decision.id) {
        return false
      }
      if (decision.clauseId) {
        return candidate.clauseId === decision.clauseId
      }
      return candidate.clauseName === decision.clauseName
    })

    return Array.from(new Set([decision.contractId, ...matches.map((match) => match.contractId)]))
  }

  return (
    <div className="flex h-[calc(100vh-3.5rem)]">
      {/* Left Panel - Search & List */}
      <div className="w-[400px] border-r flex flex-col">
        <div className="p-4 border-b space-y-4">
          <div>
            <h1 className="text-xl font-semibold flex items-center gap-2">
              <Brain className="h-5 w-5" />
              Decision Memory
            </h1>
            <p className="text-sm text-muted-foreground">Your organization&apos;s legal brain</p>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder='Search decisions... e.g. "indemnity exceptions fintech"'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Filters */}
          <div className="flex gap-2">
            <Select value={outcomeFilter} onValueChange={(v) => setOutcomeFilter(v as DecisionOutcome | "all")}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Outcome" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Outcomes</SelectItem>
                <SelectItem value="accepted">Accepted</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="exception">Exception</SelectItem>
                <SelectItem value="needs-escalation">Escalated</SelectItem>
              </SelectContent>
            </Select>

            <Select value={clauseTypeFilter} onValueChange={setClauseTypeFilter}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Clause Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Clauses</SelectItem>
                {clauseTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results */}
        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            <p className="px-2 py-1 text-xs text-muted-foreground">{filteredDecisions.length} decisions found</p>
            {filteredDecisions.map((decision) => {
              const config = outcomeConfig[decision.outcome]
              const Icon = config.icon
              const approver = getUserById(decision.approver)
              const contract = contracts.find((c) => c.id === decision.contractId)

              return (
                <button
                  key={decision.id}
                  onClick={() => setSelectedDecision(decision)}
                  className={`w-full text-left rounded-lg p-3 transition-colors ${
                    selectedDecision?.id === decision.id ? "bg-accent" : "hover:bg-accent/50"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Icon className={`h-4 w-4 mt-0.5 ${config.color}`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">{decision.clauseName}</span>
                        <Badge variant={config.variant} className="text-xs capitalize">
                          {decision.outcome.replace("-", " ")}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{contract?.counterparty}</p>
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{decision.rationale}</p>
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

      {/* Right Panel - Detail View */}
      <div className="flex-1 overflow-auto">
        {selectedDecision ? (
          <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3">
                  {(() => {
                    const config = outcomeConfig[selectedDecision.outcome]
                    const Icon = config.icon
                    return <Icon className={`h-6 w-6 ${config.color}`} />
                  })()}
                  <h2 className="text-2xl font-semibold">{selectedDecision.clauseName}</h2>
                </div>
                <p className="text-muted-foreground mt-1">{getContractTitle(selectedDecision.contractId)}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Copy className="h-4 w-4 mr-2" />
                  Reuse Decision
                </Button>
                <Button>
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View Contract
                </Button>
              </div>
            </div>

            {/* Outcome Badge */}
            <Badge variant={outcomeConfig[selectedDecision.outcome].variant} className="text-sm px-3 py-1 capitalize">
              {selectedDecision.outcome.replace("-", " ")}
            </Badge>

            {/* Clause Text at Decision */}
            {selectedDecision.clauseTextAtDecision && (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Clause Text at Decision</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg bg-muted/50 p-4">
                    <p className="text-sm font-mono">{selectedDecision.clauseTextAtDecision}</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* What Changed */}
            {selectedDecision.changesFromStandard && (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-500" />
                    Changes from Standard
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{selectedDecision.changesFromStandard}</p>
                </CardContent>
              </Card>
            )}

            {/* Full Rationale */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Decision Rationale</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{selectedDecision.rationale}</p>
              </CardContent>
            </Card>

            {/* Approver & Date */}
            <Card>
              <CardContent className="py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Approved by</p>
                    <p className="font-medium">{getUserById(selectedDecision.approver)?.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Decision Date</p>
                    <p className="font-medium">{formatDate(selectedDecision.createdAt)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Recommended Stance */}
            {selectedDecision.aiRecommendedStance && (
              <Card className="border-primary/20 bg-primary/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    Recommended Future Stance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{selectedDecision.aiRecommendedStance}</p>
                </CardContent>
              </Card>
            )}

            {/* Linked Contracts */}
            {getLinkedContractIds(selectedDecision).length > 0 && (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Linked Contracts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {getLinkedContractIds(selectedDecision).map((contractId) => (
                    <Button key={contractId} variant="outline" className="w-full justify-start bg-transparent">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      {getContractTitle(contractId)}
                    </Button>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Precedent Links */}
            {selectedDecision.precedentLinks.length > 0 && (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Related Precedents</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {selectedDecision.precedentLinks.map((link) => (
                    <Button key={link} variant="outline" className="w-full justify-start bg-transparent">
                      <Brain className="h-4 w-4 mr-2" />
                      {link}
                    </Button>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <Brain className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium">Select a Decision</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Search and select a decision to view its details and rationale
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
