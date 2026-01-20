import { generateStructuredOutput } from "@/lib/ai/llm-client"
import { CONTRACT_SUMMARY_PROMPT, KEY_TERMS_PROMPT, THREAD_SUMMARY_PROMPT } from "@/lib/ai/prompts"

export async function summarizeContract(contractText: string) {
  const prompt = CONTRACT_SUMMARY_PROMPT.replace("{contract}", contractText)
  const summary = await generateStructuredOutput<{ summary: string }>(
    prompt,
    { type: "object", properties: { summary: { type: "string" } } },
  )
  return summary.summary
}

export async function extractKeyTerms(contractText: string) {
  const prompt = KEY_TERMS_PROMPT.replace("{contract}", contractText)
  return generateStructuredOutput<Record<string, string>>(
    prompt,
    {
      type: "object",
      properties: {
        effectiveDate: { type: "string" },
        expirationDate: { type: "string" },
        contractValue: { type: "string" },
        termLength: { type: "string" },
        renewalTerms: { type: "string" },
        governingLaw: { type: "string" },
        liabilityCap: { type: "string" },
        terminationNotice: { type: "string" },
      },
    },
  )
}

export async function summarizeThread(messages: { author: string; text: string; timestamp: string }[], clauseContext = "") {
  const prompt = THREAD_SUMMARY_PROMPT.replace("{clauseContext}", clauseContext).replace(
    "{messages}",
    JSON.stringify(messages),
  )

  return generateStructuredOutput<{
    summary: string
    mainConcern: string
    consensus: string | null
    recommendedAction: string
  }>(prompt, {
    type: "object",
    properties: {
      summary: { type: "string" },
      mainConcern: { type: "string" },
      consensus: { type: ["string", "null"] },
      recommendedAction: { type: "string" },
    },
  })
}

