import { jsPDF } from "jspdf"
import "jspdf-autotable"

export interface ReportData {
  contractTitle: string
  counterparty: string
  preparedBy: string
  preparedDate: string
  executiveSummary: string
  keyTerms: Record<string, string>
  riskAssessment: {
    overall: string
    areas: { name: string; level: string; description: string }[]
  }
  negotiationSummary: {
    accepted: string[]
    rejected: string[]
    compromises: string[]
  }
  recommendations: string[]
}

export async function generateStakeholderReport(data: ReportData): Promise<Blob> {
  const doc = new jsPDF()

  doc.setFontSize(18)
  doc.text("Contract Review Summary", 20, 20)

  doc.setFontSize(10)
  doc.text(`Contract: ${data.contractTitle}`, 20, 35)
  doc.text(`Counterparty: ${data.counterparty}`, 20, 42)
  doc.text(`Prepared by: ${data.preparedBy}`, 20, 49)
  doc.text(`Date: ${data.preparedDate}`, 20, 56)

  doc.setFontSize(12)
  doc.text("Executive Summary", 20, 70)
  doc.setFontSize(10)
  const splitSummary = doc.splitTextToSize(data.executiveSummary, 170)
  doc.text(splitSummary, 20, 78)

  doc.setFontSize(12)
  doc.text("Key Terms", 20, 110)
  ;(doc as any).autoTable({
    startY: 115,
    head: [["Term", "Value"]],
    body: Object.entries(data.keyTerms),
    margin: { left: 20 },
  })

  const currentY = (doc as any).lastAutoTable.finalY + 12
  doc.setFontSize(12)
  doc.text(`Overall Risk: ${data.riskAssessment.overall}`, 20, currentY)

  return doc.output("blob")
}

