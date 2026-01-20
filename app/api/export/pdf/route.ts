import { NextRequest, NextResponse } from "next/server"

import { generateStakeholderReport } from "@/lib/export/pdf-generator"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const { contractId } = await request.json()
    if (!contractId) {
      return NextResponse.json({ error: "Missing contractId" }, { status: 400 })
    }

    const supabase = await createClient()
    const { data: contract } = await supabase
      .from("contracts")
      .select("id, title, counterparty, key_terms, summary")
      .eq("id", contractId)
      .single()

    if (!contract) {
      return NextResponse.json({ error: "Contract not found" }, { status: 404 })
    }

    const reportData = {
      contractTitle: contract.title,
      counterparty: contract.counterparty,
      preparedBy: "Legal OS",
      preparedDate: new Date().toISOString().slice(0, 10),
      executiveSummary: contract.summary || "Summary generated.",
      keyTerms: contract.key_terms || {},
      riskAssessment: { overall: "medium", areas: [] },
      negotiationSummary: { accepted: [], rejected: [], compromises: [] },
      recommendations: [],
    }

    const pdfBlob = await generateStakeholderReport(reportData)
    const fileName = `reports/${contractId}-${Date.now()}.pdf`

    const { error: uploadError } = await supabase.storage.from("exports").upload(fileName, pdfBlob)
    if (uploadError) {
      throw new Error(uploadError.message)
    }

    const { data } = supabase.storage.from("exports").getPublicUrl(fileName)
    return NextResponse.json({ url: data.publicUrl })
  } catch (error) {
    const message = error instanceof Error ? error.message : "PDF export failed"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

