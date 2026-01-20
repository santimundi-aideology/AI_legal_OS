"use client"

import { useState, useEffect } from "react"
import { Upload, FileText, Sparkles, Check, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { useDemo } from "@/lib/demo-context"
import { useRouter } from "next/navigation"

export function DemoUploadModal() {
  const { state, nextStep } = useDemo()
  const router = useRouter()
  const [stage, setStage] = useState<"upload" | "analyzing" | "complete">("upload")
  const [progress, setProgress] = useState(0)

  const isOpen = state.isActive && state.currentStep === "upload"

  useEffect(() => {
    if (stage === "analyzing") {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            setStage("complete")
            return 100
          }
          return prev + 10
        })
      }, 200)
      return () => clearInterval(interval)
    }
  }, [stage])

  const handleUseSample = () => {
    setStage("analyzing")
    setProgress(0)
  }

  const handleContinue = () => {
    nextStep()
    router.push("/contracts/contract-1")
    setStage("upload")
    setProgress(0)
  }

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Upload Contract</DialogTitle>
          <DialogDescription>Upload a contract document or use our sample NDA for this demo.</DialogDescription>
        </DialogHeader>

        {stage === "upload" && (
          <div className="space-y-4">
            {/* Upload area */}
            <div className="border-2 border-dashed rounded-lg p-8 text-center">
              <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
              <p className="text-sm text-muted-foreground mb-2">Drag and drop a contract, or click to browse</p>
              <p className="text-xs text-muted-foreground">PDF, DOCX, or TXT up to 10MB</p>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or</span>
              </div>
            </div>

            {/* Sample contract option */}
            <Button
              variant="outline"
              className="w-full h-auto p-4 justify-start gap-3 bg-transparent"
              onClick={handleUseSample}
            >
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-medium">Use Sample Contract</p>
                <p className="text-xs text-muted-foreground">Acme Corp NDA - Pre-configured for demo</p>
              </div>
            </Button>
          </div>
        )}

        {stage === "analyzing" && (
          <div className="space-y-4 py-4">
            <div className="flex items-center gap-3">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
              <span className="text-sm font-medium">Analyzing contract...</span>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="space-y-2 text-sm text-muted-foreground">
              {progress >= 20 && (
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span>Extracting text and structure</span>
                </div>
              )}
              {progress >= 50 && (
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span>Identifying clauses and terms</span>
                </div>
              )}
              {progress >= 80 && (
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span>Running risk analysis</span>
                </div>
              )}
            </div>
          </div>
        )}

        {stage === "complete" && (
          <div className="space-y-4 py-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-green-500/20 flex items-center justify-center">
                <Check className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium">Contract Ready</p>
                <p className="text-sm text-muted-foreground">Analysis complete. Ready to review.</p>
              </div>
            </div>

            <div className="rounded-lg border bg-muted/30 p-3 space-y-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">AI Summary</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Non-Disclosure Agreement between Acme Corp and TechVentures Inc. 3-year term with standard
                confidentiality provisions. 4 high-risk clauses identified requiring review.
              </p>
            </div>

            <Button className="w-full" onClick={handleContinue}>
              Continue to Contract Workspace
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
