"use client"

import { Play, Sparkles, Clock, Target } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useDemo } from "@/lib/demo-context"

export function StartDemoCard() {
  const { state, startDemo } = useDemo()

  if (state.isActive) return null

  return (
    <div className="rounded-lg border border-primary/20 bg-sidebar/30 p-6">
      <div className="flex items-center justify-between gap-8">
        <div className="flex items-center gap-5">
          <div className="h-14 w-14 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <Sparkles className="h-7 w-7 text-primary" />
          </div>
          <div>
            <h3 className="font-serif text-xl font-medium tracking-tight">Experience the Full Workflow</h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-md">
              Take a guided tour through a complete contract review cycle with AI assistance.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-8 shrink-0">
          <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>3 min</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              <span>6 steps</span>
            </div>
          </div>
          <Button onClick={startDemo} size="lg" className="gap-2 h-11 px-6">
            <Play className="h-4 w-4" />
            Start Demo
          </Button>
        </div>
      </div>
    </div>
  )
}
