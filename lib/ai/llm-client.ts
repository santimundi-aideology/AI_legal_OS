import Anthropic from "@anthropic-ai/sdk"
import OpenAI from "openai"

export type LLMProvider = "anthropic" | "openai"

interface LLMUsage {
  tokensIn: number
  tokensOut: number
  latencyMs: number
  provider: LLMProvider
  model: string
}

interface LLMResponse {
  content: string
  usage: LLMUsage
}

const anthropic = process.env.ANTHROPIC_API_KEY
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null
const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null

// Retry configuration
const MAX_RETRIES = 2
const INITIAL_BACKOFF_MS = 1000
const REQUEST_TIMEOUT_MS = 30000

// Cost estimates per 1K tokens (approximate)
const COST_PER_1K_TOKENS: Record<string, { input: number; output: number }> = {
  "gpt-4o-mini": { input: 0.00015, output: 0.0006 },
  "gpt-4-turbo-preview": { input: 0.01, output: 0.03 },
  "gpt-4o": { input: 0.005, output: 0.015 },
  "claude-3-5-sonnet-20241022": { input: 0.003, output: 0.015 },
  "claude-3-opus-20240229": { input: 0.015, output: 0.075 },
}

export function estimateCost(model: string, tokensIn: number, tokensOut: number): number {
  const costs = COST_PER_1K_TOKENS[model] || { input: 0.001, output: 0.002 }
  return (tokensIn / 1000) * costs.input + (tokensOut / 1000) * costs.output
}

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  let timeoutId: NodeJS.Timeout
  const timeoutPromise = new Promise<never>((_, reject) => {
    timeoutId = setTimeout(() => reject(new Error(`Request timeout after ${timeoutMs}ms`)), timeoutMs)
  })

  try {
    const result = await Promise.race([promise, timeoutPromise])
    clearTimeout(timeoutId!)
    return result
  } catch (error) {
    clearTimeout(timeoutId!)
    throw error
  }
}

async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries: number = MAX_RETRIES,
  initialBackoff: number = INITIAL_BACKOFF_MS,
): Promise<T> {
  let lastError: Error | null = null

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn()
    } catch (error) {
      lastError = error as Error

      // Don't retry on non-retryable errors
      const errorMessage = lastError.message.toLowerCase()
      if (
        errorMessage.includes("invalid api key") ||
        errorMessage.includes("authentication") ||
        errorMessage.includes("insufficient_quota")
      ) {
        throw lastError
      }

      if (attempt < maxRetries) {
        const backoffMs = initialBackoff * Math.pow(2, attempt)
        console.warn(`LLM request failed (attempt ${attempt + 1}/${maxRetries + 1}), retrying in ${backoffMs}ms...`)
        await sleep(backoffMs)
      }
    }
  }

  throw lastError
}

export async function generateCompletionWithUsage(
  prompt: string,
  options: {
    provider?: LLMProvider
    model?: string
    maxTokens?: number
    temperature?: number
    systemPrompt?: string
  } = {},
): Promise<LLMResponse> {
  const {
    provider = openai ? "openai" : "anthropic",
    model,
    maxTokens = 1200,
    temperature = 0.2,
    systemPrompt,
  } = options

  const startTime = Date.now()

  if (provider === "anthropic") {
    if (!anthropic) {
      throw new Error("ANTHROPIC_API_KEY is not configured")
    }

    const modelName = model || "claude-3-5-sonnet-20241022"

    const response = await withRetry(() =>
      withTimeout(
        anthropic.messages.create({
          model: modelName,
          max_tokens: maxTokens,
          temperature,
          system: systemPrompt,
          messages: [{ role: "user", content: prompt }],
        }),
        REQUEST_TIMEOUT_MS,
      ),
    )

    const content = response.content[0]?.type === "text" ? response.content[0].text : ""
    const latencyMs = Date.now() - startTime

    return {
      content,
      usage: {
        tokensIn: response.usage?.input_tokens ?? 0,
        tokensOut: response.usage?.output_tokens ?? 0,
        latencyMs,
        provider: "anthropic",
        model: modelName,
      },
    }
  }

  if (!openai) {
    throw new Error("OPENAI_API_KEY is not configured")
  }

  const modelName = model || "gpt-4o-mini"
  const messages: OpenAI.Chat.ChatCompletionMessageParam[] = []

  if (systemPrompt) {
    messages.push({ role: "system", content: systemPrompt })
  }
  messages.push({ role: "user", content: prompt })

  const response = await withRetry(() =>
    withTimeout(
      openai.chat.completions.create({
        model: modelName,
        max_tokens: maxTokens,
        temperature,
        messages,
      }),
      REQUEST_TIMEOUT_MS,
    ),
  )

  const content = response.choices[0]?.message?.content ?? ""
  const latencyMs = Date.now() - startTime

  return {
    content,
    usage: {
      tokensIn: response.usage?.prompt_tokens ?? 0,
      tokensOut: response.usage?.completion_tokens ?? 0,
      latencyMs,
      provider: "openai",
      model: modelName,
    },
  }
}

export async function generateCompletion(
  prompt: string,
  options: {
    provider?: LLMProvider
    model?: string
    maxTokens?: number
    temperature?: number
    systemPrompt?: string
  } = {},
): Promise<string> {
  const response = await generateCompletionWithUsage(prompt, options)
  return response.content
}

export async function generateStructuredOutput<T>(
  prompt: string,
  schema: object,
  options: {
    provider?: LLMProvider
    model?: string
    maxTokens?: number
    temperature?: number
  } = {},
): Promise<T> {
  const response = await generateCompletion(
    `${prompt}\n\nRespond with valid JSON matching this schema:\n${JSON.stringify(schema)}\n\nReturn ONLY the JSON, no markdown formatting or code blocks.`,
    { ...options, temperature: options.temperature ?? 0.1 },
  )

  // Clean response - remove markdown code blocks if present
  let cleanedResponse = response.trim()
  if (cleanedResponse.startsWith("```json")) {
    cleanedResponse = cleanedResponse.slice(7)
  } else if (cleanedResponse.startsWith("```")) {
    cleanedResponse = cleanedResponse.slice(3)
  }
  if (cleanedResponse.endsWith("```")) {
    cleanedResponse = cleanedResponse.slice(0, -3)
  }
  cleanedResponse = cleanedResponse.trim()

  try {
    return JSON.parse(cleanedResponse) as T
  } catch (error) {
    console.error("Failed to parse LLM response as JSON:", cleanedResponse)
    throw new Error(`Invalid JSON response from LLM: ${(error as Error).message}`)
  }
}

export async function generateStructuredOutputWithUsage<T>(
  prompt: string,
  schema: object,
  options: {
    provider?: LLMProvider
    model?: string
    maxTokens?: number
    temperature?: number
  } = {},
): Promise<{ data: T; usage: LLMUsage }> {
  const response = await generateCompletionWithUsage(
    `${prompt}\n\nRespond with valid JSON matching this schema:\n${JSON.stringify(schema)}\n\nReturn ONLY the JSON, no markdown formatting or code blocks.`,
    { ...options, temperature: options.temperature ?? 0.1 },
  )

  // Clean response
  let cleanedResponse = response.content.trim()
  if (cleanedResponse.startsWith("```json")) {
    cleanedResponse = cleanedResponse.slice(7)
  } else if (cleanedResponse.startsWith("```")) {
    cleanedResponse = cleanedResponse.slice(3)
  }
  if (cleanedResponse.endsWith("```")) {
    cleanedResponse = cleanedResponse.slice(0, -3)
  }
  cleanedResponse = cleanedResponse.trim()

  try {
    return {
      data: JSON.parse(cleanedResponse) as T,
      usage: response.usage,
    }
  } catch (error) {
    console.error("Failed to parse LLM response as JSON:", cleanedResponse)
    throw new Error(`Invalid JSON response from LLM: ${(error as Error).message}`)
  }
}
