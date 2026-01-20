import { NextRequest, NextResponse } from "next/server"

import { explainRelevanceWithLLM } from "@/lib/ai/relevance-explainer"

export async function POST(request: NextRequest) {
  try {
    const { query, result } = await request.json()

    if (!query || !result) {
      return NextResponse.json({ error: "Missing query or result" }, { status: 400 })
    }

    const explanation = await explainRelevanceWithLLM(query, result)
    return NextResponse.json({ explanation })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Explanation failed"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

