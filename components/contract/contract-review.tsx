"use client"

import type React from "react"

import { useState } from "react"
import {
  Sparkles,
  Check,
  X,
  Edit3,
  MessageSquare,
  ChevronDown,
  ChevronRight,
  AlertTriangle,
  Zap,
  FileText,
  Scale,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"
import { getSuggestionsByContractId } from "@/lib/mock-data"
import type { Contract, ContractVersion, Suggestion, SuggestionStatus } from "@/lib/types"
import { generateRedlineSuggestions } from "@/lib/ai-service"
import { RichEditor } from "@/components/editor/rich-editor"
import { textToHtml } from "@/lib/editor/utils"

interface ContractReviewProps {
  contract: Contract
  version?: ContractVersion
  selectedSection: string | null
}

function Disclosure({
  trigger,
  children,
}: {
  trigger: React.ReactNode
  children: React.ReactNode
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
      >
        {isOpen ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
        {trigger}
      </button>
      {isOpen && <div className="mt-2">{children}</div>}
    </div>
  )
}

export function ContractReview({ contract, version, selectedSection }: ContractReviewProps) {
  const [viewMode, setViewMode] = useState<"original" | "redlined" | "diff">("redlined")
  const [suggestions, setSuggestions] = useState<Suggestion[]>(getSuggestionsByContractId(contract.id))
  const [isGenerating, setIsGenerating] = useState(false)
  const [editingSuggestion, setEditingSuggestion] = useState<string | null>(null)
  const [editedText, setEditedText] = useState("")
  const [editorContent, setEditorContent] = useState(() => textToHtml(version?.content || ""))

  const handleApplySuggestion = (suggestionId: string) => {
    setSuggestions((prev) =>
      prev.map((s) => (s.id === suggestionId ? { ...s, status: "applied" as SuggestionStatus } : s)),
    )
  }

  const handleRejectSuggestion = (suggestionId: string) => {
    setSuggestions((prev) =>
      prev.map((s) => (s.id === suggestionId ? { ...s, status: "rejected" as SuggestionStatus } : s)),
    )
  }

  const handleGenerateRedlines = async (playbook: string) => {
    setIsGenerating(true)
    try {
      const result = await generateRedlineSuggestions(version?.content || "", playbook)
      console.log("Generated suggestions:", result.data)
    } finally {
      setIsGenerating(false)
    }
  }

  const pendingSuggestions = suggestions.filter((s) => s.status === "pending")
  const appliedSuggestions = suggestions.filter((s) => s.status === "applied")

  return (
    <div className="flex flex-1">
      {/* Center Panel - Document Viewer */}
      <div className="flex-1 flex flex-col border-r">
        <div className="flex items-center justify-between border-b px-4 py-2">
          <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as typeof viewMode)}>
            <TabsList className="h-8">
              <TabsTrigger value="original" className="text-xs px-3">
                Original
              </TabsTrigger>
              <TabsTrigger value="redlined" className="text-xs px-3">
                Redlined
              </TabsTrigger>
              <TabsTrigger value="diff" className="text-xs px-3">
                Diff View
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {appliedSuggestions.length} applied
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {pendingSuggestions.length} pending
            </Badge>
          </div>
        </div>

        <div className="flex-1">
          <RichEditor
            content={editorContent}
            onChange={(html) => setEditorContent(html)}
            readOnly={viewMode === "original"}
          />
        </div>
      </div>

      {/* Right Panel - AI Actions & Suggestions */}
      <div className="w-96 flex flex-col">
        <Tabs defaultValue="suggestions" className="flex-1 flex flex-col">
          <div className="border-b px-4">
            <TabsList className="h-10 bg-transparent p-0">
              <TabsTrigger
                value="suggestions"
                className="relative h-10 rounded-none border-b-2 border-transparent px-3 text-xs data-[state=active]:border-primary data-[state=active]:bg-transparent"
              >
                Suggestions
              </TabsTrigger>
              <TabsTrigger
                value="actions"
                className="relative h-10 rounded-none border-b-2 border-transparent px-3 text-xs data-[state=active]:border-primary data-[state=active]:bg-transparent"
              >
                AI Actions
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="suggestions" className="flex-1 m-0 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="p-4 space-y-4">
                {pendingSuggestions.length === 0 ? (
                  <div className="text-center py-8">
                    <Sparkles className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">No pending suggestions</p>
                    <p className="text-xs text-muted-foreground mt-1">Use AI Actions to generate redline suggestions</p>
                  </div>
                ) : (
                  pendingSuggestions.map((suggestion) => (
                    <Card key={suggestion.id} className="overflow-hidden">
                      <CardHeader className="p-3 pb-2">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-2">
                            <Badge
                              variant={
                                suggestion.riskLevel === "high"
                                  ? "destructive"
                                  : suggestion.riskLevel === "medium"
                                    ? "default"
                                    : "secondary"
                              }
                              className="text-xs"
                            >
                              {suggestion.riskLevel} risk
                            </Badge>
                            <span className="text-xs text-muted-foreground">Line {suggestion.location.lineNumber}</span>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="p-3 pt-0 space-y-3">
                        <Disclosure trigger="Show change">
                          <div className="space-y-2">
                            <div className="rounded bg-destructive/10 p-2 text-xs">
                              <span className="text-destructive line-through">{suggestion.beforeText}</span>
                            </div>
                            <div className="rounded bg-green-500/10 p-2 text-xs">
                              <span className="text-green-600 dark:text-green-400">{suggestion.afterText}</span>
                            </div>
                          </div>
                        </Disclosure>

                        <div className="rounded-lg bg-muted/50 p-2">
                          <p className="text-xs">
                            <span className="font-medium">Rationale: </span>
                            {suggestion.rationale}
                          </p>
                        </div>

                        {editingSuggestion === suggestion.id ? (
                          <div className="space-y-2">
                            <Textarea
                              value={editedText || suggestion.afterText}
                              onChange={(e) => setEditedText(e.target.value)}
                              className="text-xs min-h-[80px]"
                            />
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                className="flex-1 text-xs"
                                onClick={() => {
                                  handleApplySuggestion(suggestion.id)
                                  setEditingSuggestion(null)
                                }}
                              >
                                Save & Apply
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setEditingSuggestion(null)
                                  setEditedText("")
                                }}
                              >
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              className="flex-1 text-xs"
                              onClick={() => handleApplySuggestion(suggestion.id)}
                            >
                              <Check className="mr-1 h-3 w-3" />
                              Apply
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-xs bg-transparent"
                              onClick={() => handleRejectSuggestion(suggestion.id)}
                            >
                              <X className="mr-1 h-3 w-3" />
                              Reject
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-xs bg-transparent"
                              onClick={() => {
                                setEditingSuggestion(suggestion.id)
                                setEditedText(suggestion.afterText)
                              }}
                            >
                              <Edit3 className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline" className="text-xs bg-transparent">
                              <MessageSquare className="h-3 w-3" />
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="actions" className="flex-1 m-0 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="p-4 space-y-4">
                {/* AI Actions Box */}
                <Card>
                  <CardHeader className="p-3">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-primary" />
                      AI Actions
                    </CardTitle>
                    <CardDescription className="text-xs">Generate intelligent suggestions</CardDescription>
                  </CardHeader>
                  <CardContent className="p-3 pt-0 space-y-2">
                    <Button
                      variant="outline"
                      className="w-full justify-start text-xs bg-transparent"
                      onClick={() => handleGenerateRedlines("standard")}
                      disabled={isGenerating}
                    >
                      {isGenerating ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Zap className="mr-2 h-4 w-4" />
                      )}
                      Generate Redlines (Playbook)
                    </Button>
                    <Button variant="outline" className="w-full justify-start text-xs bg-transparent">
                      <Scale className="mr-2 h-4 w-4" />
                      Tighten Liability Language
                    </Button>
                    <Button variant="outline" className="w-full justify-start text-xs bg-transparent">
                      <FileText className="mr-2 h-4 w-4" />
                      Simplify to Plain English
                    </Button>
                    <Button variant="outline" className="w-full justify-start text-xs bg-transparent">
                      <AlertTriangle className="mr-2 h-4 w-4" />
                      Check Missing Clauses
                    </Button>
                  </CardContent>
                </Card>

                {/* Stance Toggle */}
                <Card>
                  <CardHeader className="p-3">
                    <CardTitle className="text-sm">Contract Stance</CardTitle>
                    <CardDescription className="text-xs">Adjust language favorability</CardDescription>
                  </CardHeader>
                  <CardContent className="p-3 pt-0">
                    <div className="flex rounded-lg border p-1">
                      <Button variant="ghost" size="sm" className="flex-1 text-xs">
                        Vendor-Favorable
                      </Button>
                      <Button variant="secondary" size="sm" className="flex-1 text-xs">
                        Balanced
                      </Button>
                      <Button variant="ghost" size="sm" className="flex-1 text-xs">
                        Customer-Favorable
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Missing Clauses Checklist */}
                <Card>
                  <CardHeader className="p-3">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-amber-500" />
                      Clause Checklist
                    </CardTitle>
                    <CardDescription className="text-xs">Recommended clauses for this contract type</CardDescription>
                  </CardHeader>
                  <CardContent className="p-3 pt-0">
                    <div className="space-y-2">
                      {[
                        { name: "Confidentiality", present: true },
                        { name: "Data Protection (DPA)", present: false },
                        { name: "Limitation of Liability", present: true },
                        { name: "Indemnification", present: true },
                        { name: "Force Majeure", present: false },
                        { name: "Assignment", present: false },
                      ].map((clause) => (
                        <div
                          key={clause.name}
                          className={`flex items-center justify-between rounded-md px-2 py-1.5 text-xs ${
                            clause.present ? "bg-green-500/10" : "bg-amber-500/10"
                          }`}
                        >
                          <span>{clause.name}</span>
                          {clause.present ? (
                            <Check className="h-3 w-3 text-green-600" />
                          ) : (
                            <Button variant="link" className="h-auto p-0 text-xs text-primary">
                              Add
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
