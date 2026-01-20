"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Search, X } from "lucide-react"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SearchResults, type SearchResult } from "@/components/search-results"

interface SemanticSearchProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

type SearchFilters = {
  counterparty?: string
  jurisdiction?: string
  riskLevel?: "low" | "medium" | "high"
  clauseType?: string
}

type ApiResult = {
  id: string
  type: "clause" | "decision" | "contract"
  title: string
  snippet: string
  relevanceScore: number
  relevanceExplanation?: string
  metadata?: Record<string, unknown>
}

function toHref(result: ApiResult) {
  switch (result.type) {
    case "clause":
      return `/clauses?selected=${result.id}`
    case "decision":
      return `/decisions?selected=${result.id}`
    case "contract":
      return `/contracts/${result.id}`
    default:
      return "/"
  }
}

export function SemanticSearch({ open, onOpenChange }: SemanticSearchProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<SearchFilters>({})
  const router = useRouter()

  const performSearch = useCallback(
    async (searchQuery: string, activeFilters: SearchFilters) => {
      if (!searchQuery.trim()) {
        setResults([])
        return
      }

      setLoading(true)
      setError(null)
      try {
        const response = await fetch("/api/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query: searchQuery,
            filters: activeFilters,
            includeExplanations: true,
            limit: 12,
          }),
        })

        if (!response.ok) {
          const payload = await response.json()
          throw new Error(payload?.error || "Search failed")
        }

        const data = (await response.json()) as ApiResult[]
        const mapped = data.map<SearchResult>((result) => ({
          ...result,
          type: result.type,
          href: toHref(result),
        }))

        setResults(mapped)
      } catch (err) {
        const message = err instanceof Error ? err.message : "Search failed"
        setError(message)
        setResults([])
      } finally {
        setLoading(false)
      }
    },
    [],
  )

  useEffect(() => {
    const timer = setTimeout(() => performSearch(query, filters), 250)
    return () => clearTimeout(timer)
  }, [query, filters, performSearch])

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [open, onOpenChange])

  const handleSelect = (result: SearchResult) => {
    router.push(result.href)
    onOpenChange(false)
    setQuery("")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl p-0">
        <DialogHeader className="sr-only">
          <DialogTitle>Search</DialogTitle>
        </DialogHeader>
        <div className="flex items-center border-b px-4">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <Input
            placeholder="Search by counterparty, clause, risk profile..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-12 border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
          />
          {query && (
            <button onClick={() => setQuery("")} className="shrink-0 text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="border-b px-4 py-3">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <Input
              placeholder="Counterparty"
              value={filters.counterparty ?? ""}
              onChange={(e) => setFilters((prev) => ({ ...prev, counterparty: e.target.value || undefined }))}
            />
            <Input
              placeholder="Jurisdiction"
              value={filters.jurisdiction ?? ""}
              onChange={(e) => setFilters((prev) => ({ ...prev, jurisdiction: e.target.value || undefined }))}
            />
            <Input
              placeholder="Clause Type"
              value={filters.clauseType ?? ""}
              onChange={(e) => setFilters((prev) => ({ ...prev, clauseType: e.target.value || undefined }))}
            />
            <Select
              value={filters.riskLevel ?? "all"}
              onValueChange={(value) =>
                setFilters((prev) => ({ ...prev, riskLevel: value === "all" ? undefined : (value as "low" | "medium" | "high") }))
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Risk Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Risk: Any</SelectItem>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="max-h-[420px] overflow-y-auto">
          {loading && <div className="py-6 text-center text-sm text-muted-foreground">Searching...</div>}
          {!loading && error && <div className="py-6 text-center text-sm text-destructive">{error}</div>}
          {!loading && !error && results.length === 0 && query && (
            <div className="py-6 text-center text-sm text-muted-foreground">
              No results found for &ldquo;{query}&rdquo;
            </div>
          )}
          {!loading && !error && results.length === 0 && !query && (
            <div className="p-4 text-sm text-muted-foreground">
              <p className="mb-2">Try searching for:</p>
              <ul className="space-y-1 text-xs">
                <li>&bull; Counterparty names</li>
                <li>&bull; Clause types (e.g., &ldquo;indemnity&rdquo;)</li>
                <li>&bull; Business context or risk profile</li>
              </ul>
            </div>
          )}

          <SearchResults results={results} onSelect={handleSelect} />
        </div>
      </DialogContent>
    </Dialog>
  )
}

