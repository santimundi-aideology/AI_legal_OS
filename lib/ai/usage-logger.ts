import { createClient } from "@/lib/supabase/server"
import { estimateCost } from "./llm-client"

export interface UsageLogEntry {
  organizationId?: string
  userId?: string
  contractId?: string
  requestType: string
  provider: string
  model: string
  tokensIn: number
  tokensOut: number
  latencyMs: number
  success: boolean
  errorMessage?: string
}

export async function logAIUsage(entry: UsageLogEntry): Promise<void> {
  try {
    const supabase = await createClient()
    const costEstimate = estimateCost(entry.model, entry.tokensIn, entry.tokensOut)

    await supabase.from("ai_usage").insert({
      organization_id: entry.organizationId || null,
      user_id: entry.userId || null,
      contract_id: entry.contractId || null,
      request_type: entry.requestType,
      provider: entry.provider,
      model: entry.model,
      tokens_in: entry.tokensIn,
      tokens_out: entry.tokensOut,
      latency_ms: entry.latencyMs,
      cost_estimate: costEstimate,
      success: entry.success,
      error_message: entry.errorMessage || null,
    })
  } catch (error) {
    // Don't fail the main request if logging fails
    console.error("Failed to log AI usage:", error)
  }
}

export async function getUsageStats(organizationId: string, days: number = 30) {
  const supabase = await createClient()
  const since = new Date()
  since.setDate(since.getDate() - days)

  const { data, error } = await supabase
    .from("ai_usage")
    .select("*")
    .eq("organization_id", organizationId)
    .gte("created_at", since.toISOString())

  if (error) {
    throw new Error(error.message)
  }

  const stats = {
    totalRequests: data.length,
    totalTokensIn: 0,
    totalTokensOut: 0,
    totalCost: 0,
    averageLatencyMs: 0,
    successRate: 0,
    byRequestType: {} as Record<string, number>,
    byModel: {} as Record<string, number>,
  }

  if (data.length === 0) {
    return stats
  }

  let totalLatency = 0
  let successCount = 0

  for (const entry of data) {
    stats.totalTokensIn += entry.tokens_in || 0
    stats.totalTokensOut += entry.tokens_out || 0
    stats.totalCost += parseFloat(entry.cost_estimate) || 0
    totalLatency += entry.latency_ms || 0

    if (entry.success) {
      successCount++
    }

    stats.byRequestType[entry.request_type] = (stats.byRequestType[entry.request_type] || 0) + 1
    stats.byModel[entry.model] = (stats.byModel[entry.model] || 0) + 1
  }

  stats.averageLatencyMs = Math.round(totalLatency / data.length)
  stats.successRate = Math.round((successCount / data.length) * 100)

  return stats
}

