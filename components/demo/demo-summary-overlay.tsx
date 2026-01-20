"use client"

import { useState, useEffect } from "react"
import { Sparkles, Check, AlertTriangle, FileText, Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { useDemo } from "@/lib/demo-context"

export function DemoSummaryOverlay() {
  const { state, nextStep } = useDemo()
  const [progress, setProgress] = useState(0)
  const [showContent, setShowContent] = useState(false)

  const isActive = state.isActive && state.currentStep === "generate-summary"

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
          return prev + 5
        })
      }, 100)
      return () => clearInterval(interval)
    }
  }, [isActive])

  if (!isActive) return null

  return (
    <div className="absolute inset-0 bg-background/90 backdrop-blur-sm z-40 flex items-center justify-center p-6">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle>AI Contract Analysis</CardTitle>
              <p className="text-sm text-muted-foreground">Generating summary, key terms, and risk assessment</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {!showContent && (
            <div className="space-y-3">
              <Progress value={progress} className="h-2" />
              <p className="text-sm text-center text-muted-foreground">Analyzing contract structure and content...</p>
            </div>
          )}

          {showContent && (
            <>
              {/* Summary */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Executive Summary
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Mutual Non-Disclosure Agreement establishing confidentiality obligations between Acme Corporation and
                  TechVentures Inc. Agreement covers exchange of proprietary business information for potential
                  partnership evaluation. Standard 3-year term with perpetual protection for trade secrets.
                </p>
              </div>

              {/* Key Terms */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Key Terms Extracted</h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: "Term Length", value: "3 years" },
                    { label: "Governing Law", value: "California" },
                    { label: "Liability Cap", value: "$1,000,000" },
                    { label: "Notice Period", value: "30 days" },
                  ].map((term) => (
                    <div key={term.label} className="flex items-center justify-between rounded-md border p-2">
                      <span className="text-xs text-muted-foreground">{term.label}</span>
                      <span className="text-xs font-medium">{term.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk Assessment */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  Risk Assessment
                </h4>
                <div className="space-y-2">
                  {[
                    { clause: "Liability Cap", risk: "high", issue: "Cap is below standard threshold" },
                    { clause: "Indemnification", risk: "high", issue: "Broad indemnity scope" },
                    { clause: "Governing Law", risk: "medium", issue: "Non-preferred jurisdiction" },
                    { clause: "Term Duration", risk: "low", issue: "Standard duration" },
                  ].map((item) => (
                    <div key={item.clause} className="flex items-center gap-3 rounded-md border p-2">
                      <Badge
                        variant={
                          item.risk === "high" ? "destructive" : item.risk === "medium" ? "default" : "secondary"
                        }
                        className="text-xs shrink-0"
                      >
                        {item.risk}
                      </Badge>
                      <div className="min-w-0">
                        <span className="text-xs font-medium">{item.clause}</span>
                        <span className="text-xs text-muted-foreground"> — {item.issue}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Obligations */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Obligations Identified
                </h4>
                <div className="text-sm text-muted-foreground">5 obligations extracted and added to tracking</div>
              </div>

              <Button className="w-full" onClick={nextStep}>
                <Check className="h-4 w-4 mr-2" />
                Continue to Redline Suggestions
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
