import { generateStructuredOutput } from "@/lib/ai/llm-client"
import { RISK_ANALYSIS_PROMPT } from "@/lib/ai/prompts"

export interface RiskAssessment {
  overallRisk: "low" | "medium" | "high"
  summary: string
  riskAreas: {
    area: string
    level: "low" | "medium" | "high"
    explanation: string
    recommendation: string
  }[]
  acceptedRisks: string[]
  mitigatedRisks: string[]
  openRisks: string[]
}

export async function analyzeContractRisk(
  contractContent: string,
  appliedChanges: string[],
  rejectedChanges: string[],
): Promise<RiskAssessment> {
  const prompt = RISK_ANALYSIS_PROMPT.replace("{contract}", contractContent)
    .replace("{appliedChanges}", appliedChanges.join("\n"))
    .replace("{rejectedChanges}", rejectedChanges.join("\n"))

  return generateStructuredOutput<RiskAssessment>(prompt, {
    type: "object",
    properties: {
      overallRisk: { enum: ["low", "medium", "high"] },
      summary: { type: "string" },
      riskAreas: {
        type: "array",
        items: {
          type: "object",
          properties: {
            area: { type: "string" },
            level: { enum: ["low", "medium", "high"] },
            explanation: { type: "string" },
            recommendation: { type: "string" },
          },
        },
      },
      acceptedRisks: { type: "array", items: { type: "string" } },
      mitigatedRisks: { type: "array", items: { type: "string" } },
      openRisks: { type: "array", items: { type: "string" } },
    },
  })
}

