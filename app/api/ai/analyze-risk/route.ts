import { NextRequest, NextResponse } from "next/server"

import { analyzeContractRisk } from "@/lib/ai/risk-analyzer"

export async function POST(request: NextRequest) {
  try {
    const { contractText, appliedChanges, rejectedChanges } = await request.json()

    const result = await analyzeContractRisk(contractText || "", appliedChanges || [], rejectedChanges || [])
    return NextResponse.json(result)
  } catch (error) {
    const message = error instanceof Error ? error.message : "Risk analysis failed"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

