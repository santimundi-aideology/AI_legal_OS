import { NextRequest, NextResponse } from "next/server"

import { extractKeyTerms, summarizeContract, summarizeThread } from "@/lib/ai/summarizer"

export async function POST(request: NextRequest) {
  try {
    const { type, contractText, messages, clauseContext } = await request.json()

    if (type === "contract") {
      const summary = await summarizeContract(contractText || "")
      return NextResponse.json({ summary })
    }

    if (type === "key-terms") {
      const terms = await extractKeyTerms(contractText || "")
      return NextResponse.json({ terms })
    }

    if (type === "thread") {
      const result = await summarizeThread(messages || [], clauseContext || "")
      return NextResponse.json(result)
    }

    return NextResponse.json({ error: "Unsupported summary type" }, { status: 400 })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Summarization failed"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

