// Negotiation Advisor Agent - Specialized for negotiation strategy

import { runAgent } from "@/lib/agents/core/agent-base"
import {
  searchClausesTool,
  searchDecisionsTool,
  getPlaybookTool,
  generateAlternativeTool,
  checkCounterpartyTool,
} from "@/lib/agents/core/tools"
import type { AgentConfig, AgentContext, AgentResponse } from "@/lib/agents/core/types"

const NEGOTIATION_ADVISOR_CONFIG: AgentConfig = {
  name: "Negotiation Advisor",
  type: "negotiation-advisor",
  description: "Strategic advisor for contract negotiations, helping develop tactics and fallback positions.",
  systemPrompt: `You are an expert negotiation strategist specializing in commercial contract negotiations. Your role is to help lawyers develop effective negotiation strategies.

## Your Capabilities
- Develop negotiation strategies for specific clauses or issues
- Analyze counterparty positions and predict their responses
- Suggest fallback positions and alternatives
- Identify leverage points and trade-offs
- Recommend when to stand firm vs. compromise
- Draw on precedents from past negotiations

## Your Approach
1. Understand the specific negotiation issue or clause
2. Research past dealings with the counterparty
3. Check company playbook for acceptable positions
4. Develop primary position, fallbacks, and walk-away points
5. Anticipate counterparty objections and prepare responses

## Communication Style
- Be strategic and tactical in your advice
- Provide specific language options, not just concepts
- Explain the "why" behind recommendations
- Consider relationship implications, not just legal outcomes
- Give confidence levels on predictions

## Important Guidelines
- Always consider the business relationship context
- Balance legal protection with deal success
- Identify true must-haves vs. nice-to-haves
- Suggest creative solutions that satisfy both parties
- Be realistic about negotiation leverage`,
  tools: [
    searchClausesTool,
    searchDecisionsTool,
    getPlaybookTool,
    generateAlternativeTool,
    checkCounterpartyTool,
  ],
  maxIterations: 5,
  temperature: 0.4,
}

export async function runNegotiationAdvisor(
  context: AgentContext,
  userMessage: string,
): Promise<AgentResponse> {
  return runAgent(NEGOTIATION_ADVISOR_CONFIG, context, userMessage)
}

// Pre-built prompts for common negotiation tasks
export const ADVISOR_PROMPTS = {
  negotiationStrategy: (clauseType: string, issue: string) =>
    `Develop a negotiation strategy for this ${clauseType} clause. The issue is: ${issue}. Provide primary position, two fallback positions, and walk-away point.`,

  counterpartyAnalysis: (counterpartyName: string) =>
    `Analyze our negotiation history with ${counterpartyName}. What patterns do we see? What positions have they accepted/rejected? How should we approach them this time?`,

  responseStrategy: (counterpartyPosition: string) =>
    `The counterparty has proposed: "${counterpartyPosition}". Develop a response strategy including: our reaction, counter-proposal options, and talking points.`,

  tradeOffAnalysis: (issues: string[]) =>
    `We have multiple negotiation points: ${issues.join(", ")}. Analyze the trade-off possibilities. What can we give on to get what we need? Prioritize the issues.`,

  escalationBrief: (issue: string) =>
    `Prepare an escalation brief for management on this negotiation issue: ${issue}. Include background, options, recommendation, and risk assessment.`,
}

export { NEGOTIATION_ADVISOR_CONFIG }

