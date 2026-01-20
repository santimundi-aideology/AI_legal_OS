import { MessageSquare } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const frictionClauses = [
  { name: "Limitation of Liability", comments: 24, percentage: 100 },
  { name: "Indemnification", comments: 18, percentage: 75 },
  { name: "Data Processing", comments: 15, percentage: 62 },
  { name: "IP Ownership", comments: 12, percentage: 50 },
  { name: "Termination", comments: 8, percentage: 33 },
]

export function FrictionClauses() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-muted-foreground" />
          <div>
            <CardTitle className="text-base">Top Friction Clauses</CardTitle>
            <CardDescription>Most discussed this week</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {frictionClauses.map((clause) => (
            <div key={clause.name} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span>{clause.name}</span>
                <span className="text-muted-foreground">{clause.comments}</span>
              </div>
              <Progress value={clause.percentage} className="h-1.5" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
