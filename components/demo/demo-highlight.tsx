"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { useDemo, type DemoStep } from "@/lib/demo-context"

interface DemoHighlightProps {
  children: ReactNode
  activeOnSteps: DemoStep[]
  className?: string
  pulseColor?: "primary" | "amber" | "green"
}

export function DemoHighlight({ children, activeOnSteps, className, pulseColor = "primary" }: DemoHighlightProps) {
  const { state } = useDemo()

  const isHighlighted = state.isActive && activeOnSteps.includes(state.currentStep)

  const pulseColors = {
    primary: "ring-primary/50 shadow-primary/20",
    amber: "ring-amber-500/50 shadow-amber-500/20",
    green: "ring-green-500/50 shadow-green-500/20",
  }

  return (
    <div
      className={cn(
        "relative transition-all duration-300",
        isHighlighted && ["ring-2 rounded-lg", pulseColors[pulseColor], "shadow-lg", "animate-pulse"],
        className,
      )}
    >
      {children}
    </div>
  )
}
