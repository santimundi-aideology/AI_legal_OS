import { NextRequest, NextResponse } from "next/server"

import { explainRelevance } from "@/lib/search/relevance"
import { semanticSearch } from "@/lib/search/vector-search"

export async function POST(request: NextRequest) {
  try {
    const { query, filters, includeExplanations = true, limit = 10 } = await request.json()

    if (!query || typeof query !== "string") {
      return NextResponse.json({ error: "Missing query" }, { status: 400 })
    }

    const results = await semanticSearch(query, filters, limit)

    if (!includeExplanations) {
      return NextResponse.json(results)
    }

    const withExplanations = await Promise.all(
      results.map(async (result) => ({
        ...result,
        relevanceExplanation: await explainRelevance(query, result),
      })),
    )

    return NextResponse.json(withExplanations)
  } catch (error) {
    const message = error instanceof Error ? error.message : "Search failed"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

