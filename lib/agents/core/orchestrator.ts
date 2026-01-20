// Agent Orchestrator - Routes queries to appropriate agents and manages conversations

import { createClient } from "@/lib/supabase/server"
import { generateCompletion } from "@/lib/ai/llm-client"
import { runContractReviewer, CONTRACT_REVIEWER_CONFIG } from "@/lib/agents/contract-reviewer"
import { runNegotiationAdvisor, NEGOTIATION_ADVISOR_CONFIG } from "@/lib/agents/negotiation-advisor"
import { runComplianceChecker, COMPLIANCE_CHECKER_CONFIG } from "@/lib/agents/compliance-checker"
import { runClauseDrafter, CLAUSE_DRAFTER_CONFIG } from "@/lib/agents/clause-drafter"
import { runDueDiligence, DUE_DILIGENCE_CONFIG } from "@/lib/agents/due-diligence"
import type { AgentContext, AgentResponse, AgentType, AgentMessage } from "./types"

interface IntentClassification {
  agentType: AgentType
  confidence: number
  reasoning: string
}

const AGENT_DESCRIPTIONS = `
1. contract-reviewer: Analyzes contracts, identifies risks, suggests redlines, compares to playbook, extracts obligations. Use for: "review this clause", "what are the risks", "suggest changes", "is this acceptable", "what's missing"

2. negotiation-advisor: Develops negotiation strategies, analyzes counterparty, suggests fallbacks and trade-offs. Use for: "how should we negotiate", "what's our fallback", "will they accept", "counterparty history", "escalation strategy"

3. compliance-checker: Verifies regulatory compliance (GDPR, CCPA, HIPAA, etc.), checks contract-type requirements, generates compliant clauses. Use for: "is this GDPR compliant", "check privacy requirements", "HIPAA BAA", "regulatory compliance", "data protection", "generate DPA"

4. clause-drafter: Drafts and refines contract clauses, generates definitions, suggests boilerplate, compares versions. Use for: "draft a clause", "refine this language", "write an indemnification clause", "add definitions", "boilerplate clauses"

5. due-diligence: Performs comprehensive contract due diligence, risk assessment, red flag identification, and executive summaries. Use for: "due diligence review", "risk matrix", "red flags", "executive summary", "approval recommendation", "checklist"
`

export async function classifyIntent(query: string): Promise<IntentClassification> {
  const prompt = `Classify this legal query into the most appropriate agent type.

Available agents:
${AGENT_DESCRIPTIONS}

Query: "${query}"

Respond with JSON:
{"agentType": "contract-reviewer" or "negotiation-advisor" or "compliance-checker" or "clause-drafter" or "due-diligence", "confidence": 0.0-1.0, "reasoning": "brief explanation"}`

  const response = await generateCompletion(prompt, { maxTokens: 150, temperature: 0.1 })

  try {
    // Clean response
    let cleaned = response.trim()
    if (cleaned.startsWith("```json")) cleaned = cleaned.slice(7)
    if (cleaned.startsWith("```")) cleaned = cleaned.slice(3)
    if (cleaned.endsWith("```")) cleaned = cleaned.slice(0, -3)
    cleaned = cleaned.trim()

    const parsed = JSON.parse(cleaned)
    return {
      agentType: parsed.agentType || "contract-reviewer",
      confidence: parsed.confidence || 0.8,
      reasoning: parsed.reasoning || "Default classification",
    }
  } catch {
    // Default to contract reviewer
    return {
      agentType: "contract-reviewer",
      confidence: 0.7,
      reasoning: "Defaulted to contract reviewer",
    }
  }
}

export async function routeToAgent(
  query: string,
  context: AgentContext,
): Promise<{ agentType: AgentType; response: AgentResponse }> {
  const intent = await classifyIntent(query)

  let response: AgentResponse

  switch (intent.agentType) {
    case "negotiation-advisor":
      response = await runNegotiationAdvisor(context, query)
      break
    case "compliance-checker":
      response = await runComplianceChecker(context, query)
      break
    case "clause-drafter":
      response = await runClauseDrafter(context, query)
      break
    case "due-diligence":
      response = await runDueDiligence(context, query)
      break
    case "contract-reviewer":
    default:
      response = await runContractReviewer(context, query)
      break
  }

  return {
    agentType: intent.agentType,
    response,
  }
}

export async function runWithConversationMemory(
  conversationId: string | null,
  query: string,
  context: Omit<AgentContext, "conversationHistory">,
): Promise<{
  conversationId: string
  agentType: AgentType
  response: AgentResponse
}> {
  const supabase = await createClient()
  let conversationHistory: AgentMessage[] = []
  let convId = conversationId

  // Load existing conversation if provided
  if (convId) {
    const { data: conversation } = await supabase
      .from("agent_conversations")
      .select("messages, agent_type")
      .eq("id", convId)
      .single()

    if (conversation?.messages) {
      conversationHistory = conversation.messages as AgentMessage[]
    }
  }

  // Build full context
  const fullContext: AgentContext = {
    ...context,
    conversationHistory,
  }

  // Route and run agent
  const { agentType, response } = await routeToAgent(query, fullContext)

  // Update conversation history
  conversationHistory.push({ role: "user", content: query })
  conversationHistory.push({ role: "assistant", content: response.answer })

  // Save or create conversation
  if (convId) {
    await supabase
      .from("agent_conversations")
      .update({
        messages: conversationHistory,
        updated_at: new Date().toISOString(),
      })
      .eq("id", convId)
  } else {
    const { data: newConv } = await supabase
      .from("agent_conversations")
      .insert({
        organization_id: context.organizationId || null,
        user_id: context.userId || null,
        contract_id: context.contractId || null,
        agent_type: agentType,
        messages: conversationHistory,
        context: context.metadata || {},
        is_active: true,
      })
      .select("id")
      .single()

    convId = newConv?.id || crypto.randomUUID()
  }

  // Log interaction
  await supabase.from("agent_interactions").insert({
    organization_id: context.organizationId || null,
    user_id: context.userId || null,
    contract_id: context.contractId || null,
    agent_type: agentType,
    query,
    response: response.answer,
    tools_used: response.toolsUsed,
    thinking_steps: response.thinkingSteps,
    latency_ms: 0, // TODO: track actual latency
  })

  return {
    conversationId: convId!,
    agentType,
    response,
  }
}

export function getAgentConfig(agentType: AgentType) {
  switch (agentType) {
    case "negotiation-advisor":
      return NEGOTIATION_ADVISOR_CONFIG
    case "compliance-checker":
      return COMPLIANCE_CHECKER_CONFIG
    case "clause-drafter":
      return CLAUSE_DRAFTER_CONFIG
    case "due-diligence":
      return DUE_DILIGENCE_CONFIG
    case "contract-reviewer":
    default:
      return CONTRACT_REVIEWER_CONFIG
  }
}

export function getAvailableAgents() {
  return [
    {
      type: "contract-reviewer" as AgentType,
      name: CONTRACT_REVIEWER_CONFIG.name,
      description: CONTRACT_REVIEWER_CONFIG.description,
    },
    {
      type: "negotiation-advisor" as AgentType,
      name: NEGOTIATION_ADVISOR_CONFIG.name,
      description: NEGOTIATION_ADVISOR_CONFIG.description,
    },
    {
      type: "compliance-checker" as AgentType,
      name: COMPLIANCE_CHECKER_CONFIG.name,
      description: COMPLIANCE_CHECKER_CONFIG.description,
    },
    {
      type: "clause-drafter" as AgentType,
      name: CLAUSE_DRAFTER_CONFIG.name,
      description: CLAUSE_DRAFTER_CONFIG.description,
    },
    {
      type: "due-diligence" as AgentType,
      name: DUE_DILIGENCE_CONFIG.name,
      description: DUE_DILIGENCE_CONFIG.description,
    },
  ]
}

