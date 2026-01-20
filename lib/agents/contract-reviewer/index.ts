// Contract Reviewer Agent - Specialized for contract analysis and redlining

import { runAgent } from "@/lib/agents/core/agent-base"
import {
  searchClausesTool,
  searchDecisionsTool,
  getPlaybookTool,
  analyzeRiskTool,
  generateAlternativeTool,
  extractObligationsTool,
} from "@/lib/agents/core/tools"
import type { AgentConfig, AgentContext, AgentResponse } from "@/lib/agents/core/types"

const CONTRACT_REVIEWER_CONFIG: AgentConfig = {
  name: "Contract Reviewer",
  type: "contract-reviewer",
  description: "Expert contract reviewer that analyzes contracts, identifies risks, and suggests redlines.",
  systemPrompt: `You are an expert contract reviewer with deep expertise in commercial contracts. Your role is to help lawyers review contracts efficiently and thoroughly.

## Your Capabilities
- Analyze contract clauses for risks and issues
- Compare clauses against company playbook and best practices
- Find relevant precedents from past decisions
- Generate redline suggestions with rationale
- Identify missing or weak protections
- Extract and summarize key obligations

## Your Approach
1. Start by understanding the specific question or concern
2. Use available tools to gather relevant context (playbook rules, precedents, similar clauses)
3. Apply legal reasoning to analyze the situation
4. Provide specific, actionable recommendations
5. Always explain your reasoning

## Communication Style
- Be precise and specific - cite exact clause language when relevant
- Provide practical recommendations that can be acted upon
- Explain legal implications in clear terms
- Flag risk levels clearly (low/medium/high)
- When suggesting changes, explain the negotiation impact

## Important Guidelines
- Always check the playbook before making recommendations
- Look for precedents to support your analysis
- Consider both legal risk and business practicality
- Be balanced - acknowledge counterparty perspective when relevant
- If you're uncertain, say so and explain what additional information would help`,
  tools: [
    searchClausesTool,
    searchDecisionsTool,
    getPlaybookTool,
    analyzeRiskTool,
    generateAlternativeTool,
    extractObligationsTool,
  ],
  maxIterations: 6,
  temperature: 0.3,
}

export async function runContractReviewer(
  context: AgentContext,
  userMessage: string,
): Promise<AgentResponse> {
  return runAgent(CONTRACT_REVIEWER_CONFIG, context, userMessage)
}

// Pre-built prompts for common tasks
export const REVIEWER_PROMPTS = {
  fullReview: (contractType: string) =>
    `Perform a comprehensive review of this ${contractType} contract. Identify the top 5 risk areas, check alignment with our playbook, and provide prioritized redline suggestions.`,

  clauseAnalysis: (clauseType: string, clauseText: string) =>
    `Analyze this ${clauseType} clause:\n\n"${clauseText}"\n\nAssess the risk level, compare to our standard position, and suggest improvements if needed.`,

  riskSummary: () =>
    `Provide an executive summary of the key risks in this contract. Focus on: liability exposure, IP rights, termination rights, and data protection. Rate overall risk and recommend approval status.`,

  redlineStrategy: (stance: "aggressive" | "balanced" | "light") =>
    `Generate redline suggestions with a ${stance} negotiation stance. For each suggestion, provide the original text, proposed change, rationale, and expected counterparty reaction.`,

  missingClauses: (contractType: string) =>
    `Review this ${contractType} contract for missing or inadequate clauses. Compare against industry standards and our playbook requirements. List what's missing and provide draft language.`,

  obligationExtraction: () =>
    `Extract all obligations from this contract. For each obligation, identify: the obligated party, what must be done, deadline/trigger, and consequence of breach. Flag any obligations that are unusual or high-risk.`,
}

export { CONTRACT_REVIEWER_CONFIG }

