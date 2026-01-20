import { generateStructuredOutput } from "@/lib/ai/llm-client"
import { REDLINE_PROMPT } from "@/lib/ai/prompts"
import { getCompanyPlaybook } from "@/lib/ai/playbook-engine"
import { createClient } from "@/lib/supabase/server"

export interface RedlineSuggestion {
  beforeText: string
  afterText: string
  rationale: string
  riskLevel: "low" | "medium" | "high"
  clauseType: string
  location: { lineNumber: number; sectionAnchor: string }
}

export async function generateRedlines(
  contractId: string,
  versionId: string,
  stance: "vendor-favorable" | "balanced" | "customer-favorable" = "balanced",
) {
  const supabase = await createClient()
  const { data: version, error } = await supabase
    .from("contract_versions")
    .select("content")
    .eq("id", versionId)
    .single()

  if (error || !version) {
    throw new Error(error?.message || "Contract version not found")
  }

  const playbook = await getCompanyPlaybook()
  const { data: decisions } = await supabase
    .from("decisions")
    .select("clause_name, outcome, rationale, clause_text_at_decision")
    .order("created_at", { ascending: false })
    .limit(10)

  const prompt = REDLINE_PROMPT.replace("{playbook}", playbook)
    .replace("{decisions}", JSON.stringify(decisions ?? []))
    .replace("{contract}", version.content)
    .replace("{stance}", stance)

  const suggestions = await generateStructuredOutput<RedlineSuggestion[]>(
    prompt,
    {
      type: "array",
      items: {
        type: "object",
        properties: {
          beforeText: { type: "string" },
          afterText: { type: "string" },
          rationale: { type: "string" },
          riskLevel: { enum: ["low", "medium", "high"] },
          clauseType: { type: "string" },
          location: {
            type: "object",
            properties: {
              lineNumber: { type: "number" },
              sectionAnchor: { type: "string" },
            },
          },
        },
      },
    },
  )

  await supabase.from("suggestions").insert(
    suggestions.map((suggestion) => ({
      contract_id: contractId,
      version_id: versionId,
      location: suggestion.location,
      before_text: suggestion.beforeText,
      after_text: suggestion.afterText,
      rationale: suggestion.rationale,
      risk_level: suggestion.riskLevel,
      status: "pending",
      created_by: "AI",
    })),
  )

  return suggestions
}

export async function generateRedlinesFromText(
  contractText: string,
  stance: "vendor-favorable" | "balanced" | "customer-favorable" = "balanced",
) {
  const playbook = await getCompanyPlaybook()
  const prompt = REDLINE_PROMPT.replace("{playbook}", playbook)
    .replace("{decisions}", "[]")
    .replace("{contract}", contractText)
    .replace("{stance}", stance)

  return generateStructuredOutput<RedlineSuggestion[]>(
    prompt,
    {
      type: "array",
      items: {
        type: "object",
        properties: {
          beforeText: { type: "string" },
          afterText: { type: "string" },
          rationale: { type: "string" },
          riskLevel: { enum: ["low", "medium", "high"] },
          clauseType: { type: "string" },
          location: {
            type: "object",
            properties: {
              lineNumber: { type: "number" },
              sectionAnchor: { type: "string" },
            },
          },
        },
      },
    },
  )
}

