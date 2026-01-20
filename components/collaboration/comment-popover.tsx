"use client"

import { Card, CardContent } from "@/components/ui/card"

interface CommentPopoverProps {
  title: string
  body: string
}

export function CommentPopover({ title, body }: CommentPopoverProps) {
  return (
    <Card className="w-64">
      <CardContent className="p-3">
        <div className="text-xs font-medium">{title}</div>
        <div className="text-xs text-muted-foreground">{body}</div>
      </CardContent>
    </Card>
  )
}

