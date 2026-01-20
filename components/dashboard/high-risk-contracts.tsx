import Link from "next/link"
import { AlertTriangle, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { contracts } from "@/lib/mock-data"

export function HighRiskContracts() {
  const highRiskContracts = contracts.filter((c) => c.riskRating === "high")

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          <div>
            <CardTitle>High Risk Contracts</CardTitle>
            <CardDescription>{highRiskContracts.length} contracts require attention</CardDescription>
          </div>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/contracts?risk=high">
            View all
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        {highRiskContracts.length === 0 ? (
          <p className="text-sm text-muted-foreground">No high-risk contracts at this time.</p>
        ) : (
          <div className="space-y-4">
            {highRiskContracts.map((contract) => (
              <Link
                key={contract.id}
                href={`/contracts/${contract.id}`}
                className="block rounded-lg border border-destructive/20 bg-destructive/5 p-4 transition-colors hover:bg-destructive/10"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="font-medium">{contract.title}</span>
                    <p className="text-sm text-muted-foreground">{contract.counterparty}</p>
                  </div>
                  <Badge variant="destructive">High Risk</Badge>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {contract.keyTerms.liabilityCap && (
                    <Badge variant="outline" className="text-xs">
                      Liability: {contract.keyTerms.liabilityCap}
                    </Badge>
                  )}
                  {contract.keyTerms.governingLaw && (
                    <Badge variant="outline" className="text-xs">
                      {contract.keyTerms.governingLaw}
                    </Badge>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
