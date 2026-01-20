import { NextRequest, NextResponse } from "next/server"

import {
  checkMissingClauses,
  findRelevantPrecedents,
  makeClauseFlexible,
  makeClauseStricter,
  simplifyLanguage,
} from "@/lib/ai/transformer"

export async function POST(request: NextRequest) {
  try {
    const { task, text, query } = await request.json()

    switch (task) {
      case "strict":
        return NextResponse.json({ result: await makeClauseStricter(text || "") })
      case "flexible":
        return NextResponse.json({ result: await makeClauseFlexible(text || "") })
      case "simplify":
        return NextResponse.json({ result: await simplifyLanguage(text || "") })
      case "missing-clauses":
        return NextResponse.json({ result: await checkMissingClauses(text || "") })
      case "precedents":
        return NextResponse.json({ result: await findRelevantPrecedents(query || "") })
      default:
        return NextResponse.json({ error: "Unsupported task" }, { status: 400 })
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Transform failed"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

