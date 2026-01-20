import { NextRequest, NextResponse } from "next/server"

import { routeToAgent, runWithConversationMemory, getAvailableAgents } from "@/lib/agents/core/orchestrator"
import { runContractReviewer } from "@/lib/agents/contract-reviewer"
import { runNegotiationAdvisor } from "@/lib/agents/negotiation-advisor"
import { runComplianceChecker } from "@/lib/agents/compliance-checker"
import { runClauseDrafter } from "@/lib/agents/clause-drafter"
import { runDueDiligence } from "@/lib/agents/due-diligence"
import type { AgentContext, AgentType } from "@/lib/agents/core/types"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      query,
      agentType,
      conversationId,
      contractId,
      contractText,
      organizationId,
      userId,
      useConversationMemory = true,
    } = body

    if (!query || typeof query !== "string") {
      return NextResponse.json({ error: "Missing or invalid query" }, { status: 400 })
    }

    const context: Omit<AgentContext, "conversationHistory"> & { conversationHistory?: [] } = {
      organizationId: organizationId || undefined,
      userId: userId || undefined,
      contractId: contractId || undefined,
      contractText: contractText || undefined,
      conversationHistory: [],
    }

    // If conversation memory is enabled, use the orchestrator with memory
    if (useConversationMemory) {
      const result = await runWithConversationMemory(conversationId || null, query, context)

      return NextResponse.json({
        conversationId: result.conversationId,
        agentType: result.agentType,
        answer: result.response.answer,
        confidence: result.response.confidence,
        toolsUsed: result.response.toolsUsed,
        suggestedFollowUps: result.response.suggestedFollowUps,
        thinkingSteps: result.response.thinkingSteps,
      })
    }

    // Direct agent call without memory
    let result

    if (agentType) {
      // Use specified agent
      const fullContext: AgentContext = { ...context, conversationHistory: [] }

      switch (agentType as AgentType) {
        case "negotiation-advisor":
          result = { agentType, response: await runNegotiationAdvisor(fullContext, query) }
          break
        case "compliance-checker":
          result = { agentType, response: await runComplianceChecker(fullContext, query) }
          break
        case "clause-drafter":
          result = { agentType, response: await runClauseDrafter(fullContext, query) }
          break
        case "due-diligence":
          result = { agentType, response: await runDueDiligence(fullContext, query) }
          break
        case "contract-reviewer":
        default:
          result = { agentType: "contract-reviewer", response: await runContractReviewer(fullContext, query) }
          break
      }
    } else {
      // Auto-route based on query intent
      const fullContext: AgentContext = { ...context, conversationHistory: [] }
      result = await routeToAgent(query, fullContext)
    }

    return NextResponse.json({
      agentType: result.agentType,
      answer: result.response.answer,
      confidence: result.response.confidence,
      toolsUsed: result.response.toolsUsed,
      suggestedFollowUps: result.response.suggestedFollowUps,
      thinkingSteps: result.response.thinkingSteps,
    })
  } catch (error) {
    console.error("Agent error:", error)
    const message = error instanceof Error ? error.message : "Agent execution failed"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function GET() {
  // Return available agents
  const agents = getAvailableAgents()
  return NextResponse.json({ agents })
}

