import Link from "next/link"
import { ArrowRight, Clock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { contracts } from "@/lib/mock-data"
import { getUserById } from "@/lib/mock-data"
import { formatDistanceToNow } from "@/lib/date-utils"

export function ContractsInReview() {
  const reviewContracts = contracts.filter((c) => c.status === "in-review" || c.status === "waiting-approval")

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Contracts in Review</CardTitle>
          <CardDescription>{reviewContracts.length} contracts awaiting action</CardDescription>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/contracts?status=in-review">
            View all
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {reviewContracts.map((contract) => {
            const owner = getUserById(contract.owner)
            return (
              <Link
                key={contract.id}
                href={`/contracts/${contract.id}`}
                className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-accent"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{contract.title}</span>
                    <Badge
                      variant={contract.status === "waiting-approval" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {contract.status === "waiting-approval" ? "Needs Approval" : "In Review"}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{contract.counterparty}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatDistanceToNow(contract.updatedAt)}
                    </span>
                    {owner && <span>Owner: {owner.name}</span>}
                  </div>
                </div>
                <Badge
                  variant={
                    contract.riskRating === "high"
                      ? "destructive"
                      : contract.riskRating === "medium"
                        ? "default"
                        : "secondary"
                  }
                >
                  {contract.riskRating} risk
                </Badge>
              </Link>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
