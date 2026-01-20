import { createClient } from "@/lib/supabase/server"

import { generateEmbedding } from "./embeddings"

export interface SearchFilters {
  counterparty?: string
  jurisdiction?: string
  riskLevel?: "low" | "medium" | "high"
  clauseType?: string
  dateRange?: { from: string; to: string }
}

export interface SearchResult {
  id: string
  type: "clause" | "contract" | "decision"
  title: string
  snippet: string
  relevanceScore: number
  relevanceExplanation?: string
  metadata: Record<string, unknown>
}

function formatClauseResult(result: any): SearchResult {
  return {
    id: result.id,
    type: "clause",
    title: result.clause_type,
    snippet: result.text?.slice(0, 160) ?? "",
    relevanceScore: result.similarity ?? 0,
    metadata: {
      jurisdiction: result.jurisdiction,
      usageCount: result.usage_count,
    },
  }
}

function formatDecisionResult(result: any): SearchResult {
  return {
    id: result.id,
    type: "decision",
    title: result.clause_name,
    snippet: result.rationale?.slice(0, 160) ?? "",
    relevanceScore: result.similarity ?? 0,
    metadata: {
      outcome: result.outcome,
      contractId: result.contract_id,
    },
  }
}

function formatContractResult(result: any): SearchResult {
  return {
    id: result.id,
    type: "contract",
    title: result.title,
    snippet: result.summary?.slice(0, 160) ?? "",
    relevanceScore: 0.5,
    metadata: {
      status: result.status,
      riskRating: result.risk_rating,
      counterparty: result.counterparty,
    },
  }
}

export async function semanticSearch(query: string, filters: SearchFilters = {}, limit = 10): Promise<SearchResult[]> {
  const supabase = await createClient()
  const queryEmbedding = await generateEmbedding(query)

  const { data: clauseResults, error: clauseError } = await supabase.rpc("search_clauses", {
    query_embedding: queryEmbedding,
    match_threshold: 0.7,
    match_count: limit,
    filter_jurisdiction: filters.jurisdiction ?? null,
    filter_clause_type: filters.clauseType ?? null,
  })

  if (clauseError) {
    throw new Error(clauseError.message)
  }

  const { data: decisionResults, error: decisionError } = await supabase.rpc("search_decisions", {
    query_embedding: queryEmbedding,
    match_threshold: 0.7,
    match_count: limit,
  })

  if (decisionError) {
    throw new Error(decisionError.message)
  }

  let contractQuery = supabase
    .from("contracts")
    .select("id, title, summary, status, risk_rating, counterparty")
    .or(`title.ilike.%${query}%,counterparty.ilike.%${query}%,summary.ilike.%${query}%`)

  if (filters.counterparty) {
    contractQuery = contractQuery.ilike("counterparty", `%${filters.counterparty}%`)
  }

  if (filters.riskLevel) {
    contractQuery = contractQuery.eq("risk_rating", filters.riskLevel)
  }

  const { data: contractResults, error: contractError } = await contractQuery.limit(limit)

  if (contractError) {
    throw new Error(contractError.message)
  }

  const combined = [
    ...(clauseResults ?? []).map(formatClauseResult),
    ...(decisionResults ?? []).map(formatDecisionResult),
    ...(contractResults ?? []).map(formatContractResult),
  ].sort((a, b) => b.relevanceScore - a.relevanceScore)

  return combined.slice(0, limit)
}

