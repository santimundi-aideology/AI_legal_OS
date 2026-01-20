import { NextRequest, NextResponse } from "next/server"

import { embedAllClauses, embedClause } from "@/lib/search/embeddings"

export async function POST(request: NextRequest) {
  try {
    const { clauseId } = await request.json()

    if (clauseId) {
      await embedClause(clauseId)
      return NextResponse.json({ status: "ok", clauseId })
    }

    await embedAllClauses()
    return NextResponse.json({ status: "ok", clauseId: null })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Embedding generation failed"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

