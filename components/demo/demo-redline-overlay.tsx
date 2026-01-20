"use client"

import { useState, useEffect } from "react"
import { Sparkles, Check, FileSearch } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { useDemo } from "@/lib/demo-context"

export function DemoRedlineOverlay() {
  const { state, nextStep } = useDemo()
  const [progress, setProgress] = useState(0)
  const [showContent, setShowContent] = useState(false)

  const isActive = state.isActive && state.currentStep === "generate-redline"

  useEffect(() => {
    if (isActive) {
      setProgress(0)
      setShowContent(false)
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            setShowContent(true)
            return 100
          }
          return prev + 8
        })
      }, 100)
      return () => clearInterval(interval)
    }
  }, [isActive])

  if (!isActive) return null

  return (
    <div className="absolute inset-0 bg-background/90 backdrop-blur-sm z-40 flex items-center justify-center p-6">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <FileSearch className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle>Generating Redline Suggestions</CardTitle>
              <p className="text-sm text-muted-foreground">Comparing against playbook and past decisions</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {!showContent && (
            <div className="space-y-4">
              <Progress value={progress} className="h-2" />
              <div className="space-y-2 text-sm text-muted-foreground">
                {progress >= 20 && (
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>Loading company playbook rules</span>
                  </div>
                )}
                {progress >= 45 && (
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>Checking Decision Memory for precedents</span>
                  </div>
                )}
                {progress >= 70 && (
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>Generating AI suggestions</span>
                  </div>
                )}
                {progress >= 90 && (
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>Prioritizing by risk level</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {showContent && (
            <div className="space-y-4">
              <div className="rounded-lg border bg-muted/30 p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span className="font-medium">12 Suggestions Generated</span>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-md bg-destructive/10 p-2">
                    <p className="text-lg font-bold text-destructive">4</p>
                    <p className="text-xs text-muted-foreground">High Risk</p>
                  </div>
                  <div className="rounded-md bg-amber-500/10 p-2">
                    <p className="text-lg font-bold text-amber-600">5</p>
                    <p className="text-xs text-muted-foreground">Medium Risk</p>
                  </div>
                  <div className="rounded-md bg-muted p-2">
                    <p className="text-lg font-bold">3</p>
                    <p className="text-xs text-muted-foreground">Low Risk</p>
                  </div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground">
                Suggestions are now available in the right panel. Three key suggestions (liability cap, indemnity,
                governing law) are highlighted for the demo.
              </p>

              <Button className="w-full" onClick={nextStep}>
                <Check className="h-4 w-4 mr-2" />
                Review Suggestions
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
