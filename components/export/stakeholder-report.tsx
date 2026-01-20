"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface StakeholderReportProps {
  summary: string
  recommendations: string[]
}

export function StakeholderReport({ summary, recommendations }: StakeholderReportProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Stakeholder Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <p className="text-muted-foreground">{summary}</p>
        <div>
          <h4 className="mb-2 font-medium">Recommended Next Steps</h4>
          <ul className="space-y-1 text-muted-foreground">
            {recommendations.map((item, index) => (
              <li key={`${item}-${index}`}>• {item}</li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}

