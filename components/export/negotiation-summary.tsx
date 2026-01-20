"use client"

import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export interface NegotiationChange {
  id: string
  clauseType: string
  originalText: string
  proposedText: string
  finalText: string
  status: "accepted" | "rejected" | "modified"
  rationale: string
  riskImpact: "reduced" | "increased" | "neutral"
}

interface NegotiationSummaryProps {
  contractTitle: string
  counterparty: string
  changes: NegotiationChange[]
  standardPosition: Record<string, string>
  finalPosition: Record<string, string>
}

export function NegotiationSummary({
  contractTitle,
  counterparty,
  changes,
  standardPosition,
  finalPosition,
}: NegotiationSummaryProps) {
  const accepted = changes.filter((change) => change.status === "accepted")
  const rejected = changes.filter((change) => change.status === "rejected")
  const modified = changes.filter((change) => change.status === "modified")

  return (
    <div className="space-y-6">
      <div className="text-sm text-muted-foreground">
        {contractTitle} • {counterparty}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              <span className="text-2xl font-bold">{accepted.length}</span>
            </div>
            <p className="text-sm text-muted-foreground">Changes Accepted</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <XCircle className="h-5 w-5 text-red-600" />
              <span className="text-2xl font-bold">{rejected.length}</span>
            </div>
            <p className="text-sm text-muted-foreground">Changes Rejected</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              <span className="text-2xl font-bold">{modified.length}</span>
            </div>
            <p className="text-sm text-muted-foreground">Compromises Made</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Negotiation Trade-offs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h4 className="mb-3 text-sm font-medium text-red-600">What We Accepted (Concessions)</h4>
              <ul className="space-y-2 text-sm">
                {rejected.map((change) => (
                  <li key={change.id}>
                    <span className="font-medium">{change.clauseType}:</span> {change.rationale}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-medium text-green-600">What We Improved (Wins)</h4>
              <ul className="space-y-2 text-sm">
                {accepted.map((change) => (
                  <li key={change.id}>
                    <span className="font-medium">{change.clauseType}:</span> {change.rationale}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Position Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left p-2">Term</th>
                <th className="text-left p-2">Standard Position</th>
                <th className="text-left p-2">Final Position</th>
                <th className="text-left p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {Object.keys(standardPosition).map((key) => (
                <tr key={key} className="border-t">
                  <td className="p-2 font-medium">{key}</td>
                  <td className="p-2">{standardPosition[key]}</td>
                  <td className="p-2">{finalPosition[key]}</td>
                  <td className="p-2">
                    <Badge variant={standardPosition[key] === finalPosition[key] ? "default" : "secondary"}>
                      {standardPosition[key] === finalPosition[key] ? "Standard" : "Modified"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}

