"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export type DemoStep =
  | "idle"
  | "upload"
  | "generate-summary"
  | "generate-redline"
  | "apply-suggestions"
  | "resolve-comment"
  | "save-decision"
  | "complete"

interface DemoState {
  isActive: boolean
  currentStep: DemoStep
  completedSteps: DemoStep[]
  appliedSuggestionIds: string[]
  resolvedThreadId: string | null
  savedDecisionId: string | null
}

interface DemoContextValue {
  state: DemoState
  startDemo: () => void
  nextStep: () => void
  goToStep: (step: DemoStep) => void
  resetDemo: () => void
  markSuggestionApplied: (id: string) => void
  markThreadResolved: (id: string) => void
  markDecisionSaved: (id: string) => void
}

const DEMO_STEPS: DemoStep[] = [
  "upload",
  "generate-summary",
  "generate-redline",
  "apply-suggestions",
  "resolve-comment",
  "save-decision",
  "complete",
]

// Key suggestion IDs for demo (liability cap, indemnity, governing law)
export const DEMO_SUGGESTION_IDS = ["sug-1", "sug-2", "sug-3"]
export const DEMO_THREAD_ID = "thread-1"
export const DEMO_DECISION_ID = "demo-decision-1"

const initialState: DemoState = {
  isActive: false,
  currentStep: "idle",
  completedSteps: [],
  appliedSuggestionIds: [],
  resolvedThreadId: null,
  savedDecisionId: null,
}

const DemoContext = createContext<DemoContextValue | null>(null)

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(initialState)

  const startDemo = useCallback(() => {
    setState({
      ...initialState,
      isActive: true,
      currentStep: "upload",
    })
  }, [])

  const nextStep = useCallback(() => {
    setState((prev) => {
      const currentIndex = DEMO_STEPS.indexOf(prev.currentStep)
      if (currentIndex === -1 || currentIndex >= DEMO_STEPS.length - 1) {
        return { ...prev, currentStep: "complete" }
      }
      const nextStepValue = DEMO_STEPS[currentIndex + 1]
      return {
        ...prev,
        currentStep: nextStepValue,
        completedSteps: [...prev.completedSteps, prev.currentStep],
      }
    })
  }, [])

  const goToStep = useCallback((step: DemoStep) => {
    setState((prev) => ({
      ...prev,
      currentStep: step,
    }))
  }, [])

  const resetDemo = useCallback(() => {
    setState(initialState)
  }, [])

  const markSuggestionApplied = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      appliedSuggestionIds: [...prev.appliedSuggestionIds, id],
    }))
  }, [])

  const markThreadResolved = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      resolvedThreadId: id,
    }))
  }, [])

  const markDecisionSaved = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      savedDecisionId: id,
    }))
  }, [])

  return (
    <DemoContext.Provider
      value={{
        state,
        startDemo,
        nextStep,
        goToStep,
        resetDemo,
        markSuggestionApplied,
        markThreadResolved,
        markDecisionSaved,
      }}
    >
      {children}
    </DemoContext.Provider>
  )
}

export function useDemo() {
  const context = useContext(DemoContext)
  if (!context) {
    throw new Error("useDemo must be used within a DemoProvider")
  }
  return context
}

export const DEMO_STEP_INFO: Record<DemoStep, { title: string; description: string; instruction: string }> = {
  idle: { title: "", description: "", instruction: "" },
  upload: {
    title: "Step 1: Upload Contract",
    description: "Upload a contract document to begin the review process.",
    instruction: "Click 'Use Sample Contract' to load a pre-configured NDA for this demo.",
  },
  "generate-summary": {
    title: "Step 2: AI Analysis",
    description: "The AI analyzes the contract and extracts key terms, risks, and obligations.",
    instruction: "Watch as the AI generates a summary, key terms, and risk assessment.",
  },
  "generate-redline": {
    title: "Step 3: Generate Redline",
    description: "AI suggests redline changes based on your company's playbook and past decisions.",
    instruction: "Review the AI-generated suggestions in the right panel.",
  },
  "apply-suggestions": {
    title: "Step 4: Apply Key Suggestions",
    description: "Apply the three most important suggestions: liability cap, indemnity clause, and governing law.",
    instruction: "Click 'Apply' on the highlighted suggestion cards to update the document.",
  },
  "resolve-comment": {
    title: "Step 5: Resolve Comment Thread",
    description: "Resolve an open comment thread by capturing the decision and rationale.",
    instruction: "Go to Comments tab, click 'Resolve with Decision' on the highlighted thread.",
  },
  "save-decision": {
    title: "Step 6: Save to Decision Memory",
    description: "Save the exception decision to Decision Memory for future reference.",
    instruction: "Confirm saving the decision - it will now appear in the searchable Decision Memory.",
  },
  complete: {
    title: "Demo Complete!",
    description: "You've completed the full contract review workflow.",
    instruction: "Review what you accomplished below.",
  },
}
