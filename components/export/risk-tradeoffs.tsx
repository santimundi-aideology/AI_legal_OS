"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface RiskTradeoff {
  area: string
  before: "low" | "medium" | "high"
  after: "low" | "medium" | "high"
  explanation: string
}

interface RiskTradeoffsProps {
  items: RiskTradeoff[]
}

const levelOrder = { low: 1, medium: 2, high: 3 }

export function RiskTradeoffs({ items }: RiskTradeoffsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Risk Trade-offs</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((item) => {
          const improved = levelOrder[item.after] < levelOrder[item.before]
          return (
            <div key={item.area} className="rounded-md border p-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="font-medium">{item.area}</span>
                <Badge variant={improved ? "default" : "secondary"}>
                  {item.before} → {item.after}
                </Badge>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{item.explanation}</p>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}

