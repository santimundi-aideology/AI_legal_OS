import { generateStructuredOutput } from "@/lib/ai/llm-client"
import { RELEVANCE_PROMPT } from "@/lib/ai/prompts"

export async function explainRelevanceWithLLM(query: string, result: { type: string; title: string; snippet: string }) {
  const prompt = RELEVANCE_PROMPT.replace("{query}", query)
    .replace("{type}", result.type)
    .replace("{title}", result.title)
    .replace("{snippet}", result.snippet)

  const response = await generateStructuredOutput<{ explanation: string }>(prompt, {
    type: "object",
    properties: { explanation: { type: "string" } },
  })

  return response.explanation
}

