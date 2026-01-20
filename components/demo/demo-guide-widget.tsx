"use client"

import { useState } from "react"
import { X, ChevronRight, ChevronLeft, Play, RotateCcw, Check, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { useDemo, DEMO_STEP_INFO, type DemoStep } from "@/lib/demo-context"

const DEMO_STEPS_ORDER: DemoStep[] = [
  "upload",
  "generate-summary",
  "generate-redline",
  "apply-suggestions",
  "resolve-comment",
  "save-decision",
]

export function DemoGuideWidget() {
  const { state, nextStep, resetDemo, goToStep } = useDemo()
  const [isMinimized, setIsMinimized] = useState(false)

  if (!state.isActive) return null

  const currentStepIndex = DEMO_STEPS_ORDER.indexOf(state.currentStep)
  const progress =
    state.currentStep === "complete" ? 100 : Math.round((currentStepIndex / DEMO_STEPS_ORDER.length) * 100)
  const stepInfo = DEMO_STEP_INFO[state.currentStep]

  if (state.currentStep === "complete") {
    return <DemoCompleteWidget onReset={resetDemo} />
  }

  if (isMinimized) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button onClick={() => setIsMinimized(false)} className="h-12 gap-2 shadow-lg">
          <Play className="h-4 w-4" />
          Demo Guide ({currentStepIndex + 1}/6)
        </Button>
      </div>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-80">
      <Card className="shadow-2xl border-primary/20 bg-background/95 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <Badge variant="secondary" className="text-xs mb-1">
                Demo Mode
              </Badge>
              <CardTitle className="text-sm font-semibold">{stepInfo.title}</CardTitle>
            </div>
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setIsMinimized(true)}>
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={resetDemo}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Progress */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Progress</span>
              <span>{currentStepIndex + 1} of 6 steps</span>
            </div>
            <Progress value={progress} className="h-1.5" />
          </div>

          {/* Description */}
          <p className="text-xs text-muted-foreground leading-relaxed">{stepInfo.description}</p>

          {/* Instruction highlight */}
          <div className="rounded-md bg-primary/10 border border-primary/20 p-3">
            <p className="text-xs font-medium text-primary">{stepInfo.instruction}</p>
          </div>

          {/* Step dots */}
          <div className="flex items-center justify-center gap-1.5">
            {DEMO_STEPS_ORDER.map((step, index) => (
              <button
                key={step}
                onClick={() => goToStep(step)}
                className={cn(
                  "h-2 w-2 rounded-full transition-all",
                  index < currentStepIndex && "bg-primary",
                  index === currentStepIndex && "bg-primary w-4",
                  index > currentStepIndex && "bg-muted",
                )}
              />
            ))}
          </div>

          {/* Navigation */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 text-xs bg-transparent"
              onClick={() => {
                if (currentStepIndex > 0) {
                  goToStep(DEMO_STEPS_ORDER[currentStepIndex - 1])
                }
              }}
              disabled={currentStepIndex === 0}
            >
              <ChevronLeft className="h-3 w-3 mr-1" />
              Back
            </Button>
            <Button size="sm" className="flex-1 text-xs" onClick={nextStep}>
              {currentStepIndex === DEMO_STEPS_ORDER.length - 1 ? "Finish" : "Next"}
              <ChevronRight className="h-3 w-3 ml-1" />
            </Button>
          </div>

          {/* Reset */}
          <Button variant="ghost" size="sm" className="w-full text-xs text-muted-foreground" onClick={resetDemo}>
            <RotateCcw className="h-3 w-3 mr-1" />
            Reset Demo
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

function DemoCompleteWidget({ onReset }: { onReset: () => void }) {
  const accomplishments = [
    { label: "Cycle time reduced", value: "4.2 days → 1.8 days", impact: "-57%" },
    { label: "Decisions captured", value: "3 decisions", impact: "+3" },
    { label: "Obligations extracted", value: "5 obligations", impact: "tracked" },
    { label: "Reusable precedent", value: "1 exception", impact: "saved" },
  ]

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96">
      <Card className="shadow-2xl border-green-500/30 bg-background/95 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-green-500/20 flex items-center justify-center">
              <Check className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <Badge variant="secondary" className="text-xs mb-1 bg-green-500/20 text-green-700">
                Complete
              </Badge>
              <CardTitle className="text-base font-semibold">What You Just Accomplished</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Accomplishments grid */}
          <div className="grid grid-cols-2 gap-3">
            {accomplishments.map((item) => (
              <div key={item.label} className="rounded-lg border bg-muted/30 p-3 space-y-1">
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="text-sm font-semibold">{item.value}</p>
                <Badge variant="secondary" className="text-xs">
                  {item.impact}
                </Badge>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="rounded-md bg-primary/5 border border-primary/10 p-3">
            <div className="flex items-start gap-2">
              <Sparkles className="h-4 w-4 text-primary mt-0.5" />
              <p className="text-xs leading-relaxed">
                You've completed a full contract review cycle. The AI-assisted workflow captured institutional
                knowledge, enforced your playbook, and created searchable precedent for future deals.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1 text-xs bg-transparent" onClick={onReset}>
              <RotateCcw className="h-3 w-3 mr-1" />
              Restart Demo
            </Button>
            <Button size="sm" className="flex-1 text-xs" onClick={onReset}>
              Exit Demo
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
