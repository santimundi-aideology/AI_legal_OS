import OpenAI from "openai"

import type { SearchResult } from "./vector-search"

let cachedOpenAI: OpenAI | null = null
function getOpenAI(): OpenAI | null {
  if (cachedOpenAI) return cachedOpenAI
  const key = process.env.OPENAI_API_KEY
  if (!key) return null
  cachedOpenAI = new OpenAI({ apiKey: key })
  return cachedOpenAI
}

function heuristicExplanation(query: string, result: SearchResult) {
  const typeLabel = result.type === "clause" ? "clause" : result.type === "decision" ? "decision" : "contract"
  return `Matched ${typeLabel} content relevant to "${query}".`
}

export async function explainRelevance(query: string, result: SearchResult): Promise<string> {
  const openai = getOpenAI()
  if (!openai) {
    return heuristicExplanation(query, result)
  }

  try {
    const prompt = [
      "Explain in one sentence why this result is relevant to the query.",
      `Query: ${query}`,
      `Result type: ${result.type}`,
      `Title: ${result.title}`,
      `Snippet: ${result.snippet}`,
    ].join("\n")

    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      temperature: 0.2,
      max_tokens: 80,
      messages: [{ role: "user", content: prompt }],
    })

    return response.choices[0]?.message?.content?.trim() || heuristicExplanation(query, result)
  } catch {
    return heuristicExplanation(query, result)
  }
}

