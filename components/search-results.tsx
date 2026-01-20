"use client"

import { Brain, FileText, Library, MessageSquare, Search } from "lucide-react"

import { Badge } from "@/components/ui/badge"

export type SearchResult = {
  id: string
  type: "contract" | "clause" | "decision" | "comment"
  title: string
  snippet: string
  relevanceScore: number
  relevanceExplanation?: string
  href: string
  metadata?: Record<string, unknown>
}

interface SearchResultsProps {
  results: SearchResult[]
  onSelect: (result: SearchResult) => void
}

function getIcon(type: SearchResult["type"]) {
  switch (type) {
    case "contract":
      return <FileText className="h-4 w-4" />
    case "clause":
      return <Library className="h-4 w-4" />
    case "decision":
      return <Brain className="h-4 w-4" />
    case "comment":
      return <MessageSquare className="h-4 w-4" />
    default:
      return <Search className="h-4 w-4" />
  }
}

export function SearchResults({ results, onSelect }: SearchResultsProps) {
  if (results.length === 0) {
    return null
  }

  return (
    <div className="py-2">
      {["contract", "clause", "decision", "comment"].map((type) => {
        const typeResults = results.filter((r) => r.type === type)
        if (typeResults.length === 0) return null

        return (
          <div key={type} className="mb-2">
            <div className="px-4 py-1.5 text-xs font-medium uppercase text-muted-foreground">{type}s</div>
            {typeResults.map((result) => (
              <button
                key={result.id}
                onClick={() => onSelect(result)}
                className="flex w-full items-start gap-3 px-4 py-2 text-left hover:bg-accent"
              >
                <div className="mt-0.5 text-muted-foreground">{getIcon(result.type)}</div>
                <div className="flex-1 overflow-hidden">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{result.title}</span>
                    <Badge variant="outline" className="text-xs">
                      {result.type}
                    </Badge>
                  </div>
                  <p className="truncate text-sm text-muted-foreground">{result.snippet}</p>
                  <div className="text-xs text-muted-foreground">
                    {result.type === "clause" && result.metadata?.usageCount && (
                      <span>Used {result.metadata.usageCount as number} times</span>
                    )}
                    {result.type === "decision" && result.metadata?.outcome && (
                      <span>Outcome: {String(result.metadata.outcome).replace("-", " ")}</span>
                    )}
                    {result.type === "contract" && result.metadata?.riskRating && (
                      <span>Risk: {String(result.metadata.riskRating)}</span>
                    )}
                  </div>
                  {result.relevanceExplanation && (
                    <p className="text-xs text-muted-foreground">{result.relevanceExplanation}</p>
                  )}
                </div>
              </button>
            ))}
          </div>
        )
      })}
    </div>
  )
}

