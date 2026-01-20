"use client"

import { useState } from "react"
import { Search, Library, FileText, Sparkles, Plus, Scale, Globe, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { clauses } from "@/lib/mock-data"
import type { Clause, ClauseStance } from "@/lib/types"

const stanceLabels: Record<ClauseStance, string> = {
  strict: "Strict",
  standard: "Standard",
  flexible: "Flexible",
}

export default function ClauseLibraryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [stanceFilter, setStanceFilter] = useState<ClauseStance | "all">("all")
  const [jurisdictionFilter, setJurisdictionFilter] = useState<string>("all")
  const [selectedClause, setSelectedClause] = useState<Clause | null>(null)

  const clauseTypes = [...new Set(clauses.map((c) => c.clauseType))]
  const jurisdictions = [...new Set(clauses.map((c) => c.jurisdiction))]

  const filteredClauses = clauses.filter((clause) => {
    const matchesSearch =
      clause.clauseType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      clause.text.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = typeFilter === "all" || clause.clauseType === typeFilter
    const matchesStance = stanceFilter === "all" || clause.stance === stanceFilter
    const matchesJurisdiction = jurisdictionFilter === "all" || clause.jurisdiction === jurisdictionFilter
    return matchesSearch && matchesType && matchesStance && matchesJurisdiction
  })

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
            <Library className="h-6 w-6" />
            Clause Library
          </h1>
          <p className="text-muted-foreground">Searchable repository of approved clauses</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Clause
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search clauses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Clause Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {clauseTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={stanceFilter} onValueChange={(v) => setStanceFilter(v as ClauseStance | "all")}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Stance" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Stances</SelectItem>
            <SelectItem value="strict">Strict</SelectItem>
            <SelectItem value="standard">Standard</SelectItem>
            <SelectItem value="flexible">Flexible</SelectItem>
          </SelectContent>
        </Select>

        <Select value={jurisdictionFilter} onValueChange={setJurisdictionFilter}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Jurisdiction" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Jurisdictions</SelectItem>
            {jurisdictions.map((j) => (
              <SelectItem key={j} value={j}>
                {j}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Clauses Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredClauses.map((clause) => (
          <Card
            key={clause.id}
            className="cursor-pointer transition-colors hover:bg-accent/50"
            onClick={() => setSelectedClause(clause)}
          >
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <CardTitle className="text-base">{clause.clauseType}</CardTitle>
                <Badge
                  variant={
                    clause.stance === "strict" ? "default" : clause.stance === "standard" ? "secondary" : "outline"
                  }
                  className="text-xs"
                >
                  {stanceLabels[clause.stance]}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground line-clamp-3">{clause.text}</p>

              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-xs">
                  <Globe className="h-3 w-3 mr-1" />
                  {clause.jurisdiction}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  <FileText className="h-3 w-3 mr-1" />
                  {clause.usageCount} uses
                </Badge>
              </div>

              {clause.metadata.lastAcceptedDate && (
                <p className="text-xs text-muted-foreground">Last accepted: {clause.metadata.lastAcceptedDate}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Clause Detail Dialog */}
      <Dialog open={!!selectedClause} onOpenChange={(open) => !open && setSelectedClause(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedClause?.clauseType}
              <Badge
                variant={
                  selectedClause?.stance === "strict"
                    ? "default"
                    : selectedClause?.stance === "standard"
                      ? "secondary"
                      : "outline"
                }
              >
                {selectedClause && stanceLabels[selectedClause.stance]}
              </Badge>
            </DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[60vh]">
            <div className="space-y-6">
              {/* Clause Text */}
              <div>
                <h4 className="text-sm font-medium mb-2">Clause Text</h4>
                <div className="rounded-lg bg-muted/50 p-4">
                  <p className="text-sm">{selectedClause?.text}</p>
                </div>
              </div>

              {/* Metadata */}
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{selectedClause?.jurisdiction}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Used in {selectedClause?.usageCount} contracts</span>
                </div>
                {selectedClause?.metadata.lastAcceptedDate && (
                  <div className="flex items-center gap-2">
                    <Scale className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Last accepted: {selectedClause.metadata.lastAcceptedDate}</span>
                  </div>
                )}
              </div>

              {/* Common Outcomes */}
              {selectedClause?.metadata.commonOutcomes && selectedClause.metadata.commonOutcomes.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium mb-2">Common Negotiation Outcomes</h4>
                  <ul className="space-y-2">
                    {selectedClause.metadata.commonOutcomes.map((outcome, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="text-muted-foreground">&bull;</span>
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Linked Decisions */}
              {selectedClause?.linkedDecisions && selectedClause.linkedDecisions.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium mb-2">Related Decisions</h4>
                  <div className="space-y-2">
                    {selectedClause.linkedDecisions.map((decisionId) => (
                      <Button
                        key={decisionId}
                        variant="outline"
                        size="sm"
                        className="w-full justify-start bg-transparent"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View Decision: {decisionId}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 pt-4 border-t">
                <Button className="flex-1">
                  <Plus className="h-4 w-4 mr-2" />
                  Insert into Contract
                </Button>
                <Button variant="outline">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Generate Variant
                </Button>
                <Button variant="outline">Show Similar</Button>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  )
}
