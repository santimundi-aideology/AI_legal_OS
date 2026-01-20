"use client"

import { useState } from "react"
import { Scale, Check, Sparkles, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useDemo } from "@/lib/demo-context"
import { useRouter } from "next/navigation"

export function SaveDecisionModal() {
  const { state, nextStep, markDecisionSaved } = useDemo()
  const router = useRouter()
  const [isSaved, setIsSaved] = useState(false)

  const isOpen = state.isActive && state.currentStep === "save-decision"

  const handleSave = () => {
    markDecisionSaved("demo-decision-1")
    setIsSaved(true)
  }

  const handleContinue = () => {
    nextStep()
    setIsSaved(false)
  }

  const handleViewInMemory = () => {
    nextStep()
    setIsSaved(false)
    router.push("/decisions")
  }

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Scale className="h-5 w-5" />
            Save to Decision Memory
          </DialogTitle>
          <DialogDescription>Save this exception decision for future reference and reuse.</DialogDescription>
        </DialogHeader>

        {!isSaved ? (
          <div className="space-y-4 py-2">
            {/* Decision preview */}
            <div className="rounded-lg border bg-muted/30 p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium text-sm">Exception Granted</p>
                  <p className="text-xs text-muted-foreground">Liability Cap Clause</p>
                </div>
                <span className="text-xs bg-amber-500/20 text-amber-700 px-2 py-1 rounded">Exception</span>
              </div>

              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-muted-foreground">Rationale: </span>
                  <span>
                    Strategic partnership value justifies accepting lower cap with additional insurance requirement.
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Conditions: </span>
                  <span>Additional D&O insurance rider required, CFO approval documented.</span>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="rounded-md bg-primary/5 border border-primary/10 p-3">
              <div className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-primary mt-0.5" />
                <div className="text-xs space-y-1">
                  <p className="font-medium">Saving this decision will:</p>
                  <ul className="text-muted-foreground space-y-0.5">
                    <li>• Make it searchable for future similar situations</li>
                    <li>• Train AI to recognize when exceptions apply</li>
                    <li>• Create precedent for consistent decision-making</li>
                  </ul>
                </div>
              </div>
            </div>

            <Button className="w-full" onClick={handleSave}>
              <Check className="h-4 w-4 mr-2" />
              Save to Decision Memory
            </Button>
          </div>
        ) : (
          <div className="space-y-4 py-2">
            <div className="flex items-center gap-3 p-4 rounded-lg border bg-green-500/10 border-green-500/20">
              <div className="h-10 w-10 rounded-full bg-green-500/20 flex items-center justify-center">
                <Check className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium text-green-700 dark:text-green-400">Decision Saved</p>
                <p className="text-sm text-muted-foreground">Now searchable in Decision Memory</p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 bg-transparent" onClick={handleViewInMemory}>
                <Search className="h-4 w-4 mr-2" />
                View in Memory
              </Button>
              <Button className="flex-1" onClick={handleContinue}>
                Complete Demo
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
