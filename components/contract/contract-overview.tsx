"use client"

import { useState } from "react"
import { Sparkles, Calendar, DollarSign, Scale, Shield, Clock, FileText, RefreshCw, Download } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { Contract, ContractVersion } from "@/lib/types"
import { generateContractSummary } from "@/lib/ai-service"
import { ExportDialog } from "@/components/export/export-dialog"

interface ContractOverviewProps {
  contract: Contract
  version?: ContractVersion
}

export function ContractOverview({ contract, version }: ContractOverviewProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [aiSummary, setAiSummary] = useState<string | null>(null)
  const [confidence, setConfidence] = useState<number | null>(null)
  const [exportOpen, setExportOpen] = useState(false)

  const handleGenerateSummary = async () => {
    setIsGenerating(true)
    try {
      const result = await generateContractSummary(version?.content || "")
      setAiSummary(result.data)
      setConfidence(result.confidence)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleExportPdf = async () => {
    await fetch("/api/export/pdf", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contractId: contract.id }),
    })
  }

  const handleShareEmail = async (emails: string[]) => {
    await fetch("/api/export/share", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        emails,
        contractTitle: contract.title,
        summary: aiSummary || contract.summary || "",
      }),
    })
  }

  const riskAreas = [
    { name: "Liability", level: contract.riskRating === "high" ? "high" : "medium", percentage: 75 },
    { name: "Indemnification", level: "medium", percentage: 50 },
    { name: "Data Protection", level: contract.riskRating === "high" ? "high" : "low", percentage: 30 },
    { name: "IP Ownership", level: "low", percentage: 20 },
    { name: "Termination", level: "low", percentage: 15 },
  ]

  return (
    <div className="flex-1 overflow-auto p-6">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* AI Summary Section */}
        <Card>
          <CardHeader className="flex flex-row items-start justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <div>
                <CardTitle>AI Summary</CardTitle>
                <CardDescription>Generated analysis of this contract</CardDescription>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleGenerateSummary} disabled={isGenerating}>
              <RefreshCw className={`mr-2 h-4 w-4 ${isGenerating ? "animate-spin" : ""}`} />
              {isGenerating ? "Generating..." : "Regenerate"}
            </Button>
              <Button variant="outline" size="sm" onClick={() => setExportOpen(true)}>
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed">{aiSummary || contract.summary}</p>
            {confidence && (
              <div className="mt-3 flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  Confidence: {Math.round(confidence * 100)}%
                </Badge>
                <span className="text-xs text-muted-foreground">Based on contract analysis</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Key Terms Grid */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Key Terms
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {contract.keyTerms.effectiveDate && (
                <div className="flex items-start gap-3 rounded-lg border p-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Effective Date</p>
                    <p className="font-medium">{contract.keyTerms.effectiveDate}</p>
                  </div>
                </div>
              )}
              {contract.keyTerms.expirationDate && (
                <div className="flex items-start gap-3 rounded-lg border p-3">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Expiration Date</p>
                    <p className="font-medium">{contract.keyTerms.expirationDate}</p>
                  </div>
                </div>
              )}
              {contract.keyTerms.contractValue && (
                <div className="flex items-start gap-3 rounded-lg border p-3">
                  <DollarSign className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Contract Value</p>
                    <p className="font-medium">{contract.keyTerms.contractValue}</p>
                  </div>
                </div>
              )}
              {contract.keyTerms.termLength && (
                <div className="flex items-start gap-3 rounded-lg border p-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Term Length</p>
                    <p className="font-medium">{contract.keyTerms.termLength}</p>
                  </div>
                </div>
              )}
              {contract.keyTerms.governingLaw && (
                <div className="flex items-start gap-3 rounded-lg border p-3">
                  <Scale className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Governing Law</p>
                    <p className="font-medium">{contract.keyTerms.governingLaw}</p>
                  </div>
                </div>
              )}
              {contract.keyTerms.liabilityCap && (
                <div className="flex items-start gap-3 rounded-lg border p-3">
                  <Shield className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Liability Cap</p>
                    <p className="font-medium">{contract.keyTerms.liabilityCap}</p>
                  </div>
                </div>
              )}
            </div>

            {contract.keyTerms.renewalTerms && (
              <>
                <Separator className="my-4" />
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Renewal Terms</p>
                  <p className="text-sm">{contract.keyTerms.renewalTerms}</p>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Risk Heatmap */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Risk Assessment
            </CardTitle>
            <CardDescription>AI-identified risk areas in this contract</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {riskAreas.map((area) => (
                <div key={area.name} className="flex items-center gap-4">
                  <div className="w-32 text-sm">{area.name}</div>
                  <div className="flex-1">
                    <div className="h-2 rounded-full bg-secondary">
                      <div
                        className={`h-2 rounded-full ${
                          area.level === "high"
                            ? "bg-destructive"
                            : area.level === "medium"
                              ? "bg-primary"
                              : "bg-muted-foreground"
                        }`}
                        style={{ width: `${area.percentage}%` }}
                      />
                    </div>
                  </div>
                  <Badge
                    variant={area.level === "high" ? "destructive" : area.level === "medium" ? "default" : "secondary"}
                    className="w-16 justify-center capitalize text-xs"
                  >
                    {area.level}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Version Changes */}
        {version?.diffFromPrevious && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="h-5 w-5" />
                What Changed Since Last Version
              </CardTitle>
              <CardDescription>Version {version.versionNumber} changes</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{version.diffFromPrevious}</p>
            </CardContent>
          </Card>
        )}
      </div>

      <ExportDialog
        open={exportOpen}
        onOpenChange={setExportOpen}
        onExportPdf={handleExportPdf}
        onShareEmail={handleShareEmail}
      />
    </div>
  )
}
