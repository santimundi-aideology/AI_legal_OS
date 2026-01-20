import { NextRequest, NextResponse } from "next/server"

import { sendContractSummary } from "@/lib/export/email-sender"

export async function POST(request: NextRequest) {
  try {
    const { emails, contractTitle, summary, pdfUrl } = await request.json()

    if (!emails || emails.length === 0) {
      return NextResponse.json({ error: "Missing email recipients" }, { status: 400 })
    }

    await sendContractSummary(emails, contractTitle || "Contract Summary", summary || "", pdfUrl)
    return NextResponse.json({ status: "sent" })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Share failed"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

