"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ActivityItem {
  id: string
  title: string
  description: string
  timestamp: string
}

interface ActivityFeedProps {
  items: ActivityItem[]
}

export function ActivityFeed({ items }: ActivityFeedProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">Activity Feed</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {items.length === 0 && <p className="text-xs text-muted-foreground">No recent activity.</p>}
        {items.map((item) => (
          <div key={item.id} className="rounded-md border p-2 text-xs">
            <div className="font-medium">{item.title}</div>
            <div className="text-muted-foreground">{item.description}</div>
            <div className="text-muted-foreground">{item.timestamp}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

