import { generateCompletion, generateStructuredOutput } from "@/lib/ai/llm-client"

export async function makeClauseStricter(clauseText: string) {
  const prompt = `Rewrite the clause to be stricter and more protective of the client. Preserve legal meaning and structure.\n\nClause:\n${clauseText}`
  return generateCompletion(prompt, { maxTokens: 500 })
}

export async function makeClauseFlexible(clauseText: string) {
  const prompt = `Rewrite the clause to be more flexible and balanced. Preserve legal meaning and structure.\n\nClause:\n${clauseText}`
  return generateCompletion(prompt, { maxTokens: 500 })
}

export async function simplifyLanguage(clauseText: string) {
  const prompt = `Rewrite the clause in plain English for business stakeholders while preserving the legal meaning.\n\nClause:\n${clauseText}`
  return generateCompletion(prompt, { maxTokens: 500 })
}

export async function checkMissingClauses(contractText: string) {
  const prompt = `Review this contract and list missing or recommended clauses. Return a JSON array of clause names with short rationale.\n\nContract:\n${contractText}`
  return generateStructuredOutput<string[]>(prompt, { type: "array", items: { type: "string" } })
}

export async function findRelevantPrecedents(query: string) {
  const prompt = `Given the query, list 3-5 relevant legal precedent summaries. Return a JSON array of short strings.\n\nQuery:\n${query}`
  return generateStructuredOutput<string[]>(prompt, { type: "array", items: { type: "string" } })
}

