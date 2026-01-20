import { NextRequest, NextResponse } from "next/server"

import { generateRedlines, generateRedlinesFromText } from "@/lib/ai/redline-generator"

export async function POST(request: NextRequest) {
  try {
    const { contractId, versionId, stance, contractText } = await request.json()

    const suggestions =
      contractId && versionId
        ? await generateRedlines(contractId, versionId, stance)
        : await generateRedlinesFromText(contractText || "", stance)
    return NextResponse.json({ suggestions })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Redline generation failed"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

