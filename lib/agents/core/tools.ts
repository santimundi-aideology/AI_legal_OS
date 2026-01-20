// Shared tools for legal agents

import { createClient } from "@/lib/supabase/server"
import { generateEmbedding } from "@/lib/search/embeddings"
import { generateCompletion } from "@/lib/ai/llm-client"
import type { AgentTool } from "./types"

// Tool: Search clause library
export const searchClausesTool: AgentTool = {
  name: "search_clauses",
  description:
    "Search the clause library for similar clauses by semantic meaning. Use this to find precedents, standard language, or alternative formulations.",
  parameters: {
    type: "object",
    properties: {
      query: {
        type: "string",
        description: "Natural language description of the clause you're looking for",
      },
      clauseType: {
        type: "string",
        description: "Optional: filter by clause type (e.g., 'indemnification', 'liability', 'confidentiality')",
      },
      jurisdiction: {
        type: "string",
        description: "Optional: filter by jurisdiction (e.g., 'US', 'UK', 'EU')",
      },
    },
    required: ["query"],
  },
  execute: async (params) => {
    const supabase = await createClient()
    const embedding = await generateEmbedding(params.query as string)

    const { data, error } = await supabase.rpc("search_clauses", {
      query_embedding: embedding,
      match_threshold: 0.7,
      match_count: 5,
      filter_jurisdiction: (params.jurisdiction as string) || null,
      filter_clause_type: (params.clauseType as string) || null,
    })

    if (error) {
      return { error: error.message }
    }

    return data?.map((c: Record<string, unknown>) => ({
      clauseType: c.clause_type,
      jurisdiction: c.jurisdiction,
      text: (c.text as string)?.slice(0, 500),
      usageCount: c.usage_count,
      similarity: c.similarity,
    }))
  },
}

// Tool: Search past decisions
export const searchDecisionsTool: AgentTool = {
  name: "search_decisions",
  description:
    "Search past negotiation decisions to find precedents. Use this to understand how similar clauses were handled before.",
  parameters: {
    type: "object",
    properties: {
      query: {
        type: "string",
        description: "Describe the clause situation or negotiation point you want precedents for",
      },
    },
    required: ["query"],
  },
  execute: async (params) => {
    const supabase = await createClient()
    const embedding = await generateEmbedding(params.query as string)

    const { data, error } = await supabase.rpc("search_decisions", {
      query_embedding: embedding,
      match_threshold: 0.7,
      match_count: 5,
    })

    if (error) {
      return { error: error.message }
    }

    return data?.map((d: Record<string, unknown>) => ({
      clauseName: d.clause_name,
      outcome: d.outcome,
      rationale: (d.rationale as string)?.slice(0, 300),
      similarity: d.similarity,
    }))
  },
}

// Tool: Get company playbook rules
export const getPlaybookTool: AgentTool = {
  name: "get_playbook",
  description:
    "Retrieve the company's negotiation playbook rules for a specific clause type. Use this to understand the company's standard positions and acceptable deviations.",
  parameters: {
    type: "object",
    properties: {
      clauseType: {
        type: "string",
        description: "The type of clause to get playbook rules for (e.g., 'liability', 'indemnification', 'IP')",
      },
    },
    required: ["clauseType"],
  },
  execute: async (params) => {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from("playbook_rules")
      .select("rule_text, priority")
      .ilike("clause_type", `%${params.clauseType}%`)
      .eq("is_active", true)
      .order("priority", { ascending: false })

    if (error) {
      return { error: error.message }
    }

    if (!data || data.length === 0) {
      // Return default playbook if no specific rules
      return {
        rules: [
          "Default stance: balanced.",
          "Liability caps should not exceed 12 months of fees unless approved.",
          "IP ownership should be assigned to Client upon creation.",
          "Confidentiality duration should be at least 5 years.",
          "Data protection clauses should include breach notification within 48 hours.",
        ],
        source: "default",
      }
    }

    return {
      rules: data.map((r) => r.rule_text),
      source: "organization",
    }
  },
}

// Tool: Analyze risk
export const analyzeRiskTool: AgentTool = {
  name: "analyze_risk",
  description:
    "Perform a detailed risk analysis on a specific clause or contract section. Returns risk level, concerns, and recommendations.",
  parameters: {
    type: "object",
    properties: {
      clauseText: {
        type: "string",
        description: "The clause text to analyze for risks",
      },
      context: {
        type: "string",
        description: "Optional additional context about the contract or negotiation",
      },
    },
    required: ["clauseText"],
  },
  execute: async (params) => {
    const prompt = `Analyze this clause for legal and business risks:

CLAUSE:
${params.clauseText}

${params.context ? `CONTEXT: ${params.context}` : ""}

Provide a structured risk assessment with:
1. Risk level (low/medium/high)
2. Key concerns (list)
3. Potential consequences
4. Recommended changes or mitigations

Be specific and actionable.`

    const response = await generateCompletion(prompt, { maxTokens: 800, temperature: 0.2 })
    return { analysis: response }
  },
}

// Tool: Generate alternative clause language
export const generateAlternativeTool: AgentTool = {
  name: "generate_alternative",
  description:
    "Generate alternative clause language. Use this to propose redlines or negotiate better terms.",
  parameters: {
    type: "object",
    properties: {
      originalClause: {
        type: "string",
        description: "The original clause text to modify",
      },
      direction: {
        type: "string",
        description: "How to modify the clause",
        enum: ["stricter", "more_favorable", "balanced", "simplified"],
      },
      specificConcern: {
        type: "string",
        description: "Optional: specific issue to address in the revision",
      },
    },
    required: ["originalClause", "direction"],
  },
  execute: async (params) => {
    const directionPrompts: Record<string, string> = {
      stricter: "Make this clause more protective of our client's interests. Add stronger protections and clearer obligations on the counterparty.",
      more_favorable: "Modify this clause to be more favorable to our position while remaining commercially reasonable.",
      balanced: "Revise this clause to be more balanced and fair to both parties.",
      simplified: "Simplify this clause into plain English while preserving the legal meaning.",
    }

    const prompt = `${directionPrompts[params.direction as string] || directionPrompts.balanced}

ORIGINAL CLAUSE:
${params.originalClause}

${params.specificConcern ? `SPECIFIC CONCERN TO ADDRESS: ${params.specificConcern}` : ""}

Provide:
1. The revised clause text
2. A brief explanation of the changes
3. Negotiation talking points for this revision`

    const response = await generateCompletion(prompt, { maxTokens: 800, temperature: 0.3 })
    return { revision: response }
  },
}

// Tool: Check counterparty history
export const checkCounterpartyTool: AgentTool = {
  name: "check_counterparty",
  description:
    "Look up past contracts and negotiations with a specific counterparty. Useful for understanding negotiation patterns.",
  parameters: {
    type: "object",
    properties: {
      counterpartyName: {
        type: "string",
        description: "Name of the counterparty company",
      },
    },
    required: ["counterpartyName"],
  },
  execute: async (params) => {
    const supabase = await createClient()

    const { data: contracts, error } = await supabase
      .from("contracts")
      .select(
        `
        id,
        title,
        type,
        status,
        risk_rating,
        created_at,
        decisions (
          clause_name,
          outcome,
          rationale
        )
      `,
      )
      .ilike("counterparty", `%${params.counterpartyName}%`)
      .order("created_at", { ascending: false })
      .limit(5)

    if (error) {
      return { error: error.message }
    }

    if (!contracts || contracts.length === 0) {
      return { message: "No previous contracts found with this counterparty." }
    }

    return {
      contractCount: contracts.length,
      contracts: contracts.map((c) => ({
        title: c.title,
        type: c.type,
        status: c.status,
        riskRating: c.risk_rating,
        decisions: c.decisions,
      })),
    }
  },
}

// Tool: Extract obligations
export const extractObligationsTool: AgentTool = {
  name: "extract_obligations",
  description:
    "Extract and list all obligations from a contract or clause. Identifies what each party must do and by when.",
  parameters: {
    type: "object",
    properties: {
      text: {
        type: "string",
        description: "The contract or clause text to extract obligations from",
      },
    },
    required: ["text"],
  },
  execute: async (params) => {
    const prompt = `Extract all legal obligations from this text:

TEXT:
${params.text}

For each obligation, identify:
1. What must be done (the obligation)
2. Who is responsible (which party)
3. When (deadline or trigger event, if specified)
4. Consequence of non-compliance (if stated)

Format as a structured list.`

    const response = await generateCompletion(prompt, { maxTokens: 1000, temperature: 0.2 })
    return { obligations: response }
  },
}

// Export all tools as a collection
export const allLegalTools: AgentTool[] = [
  searchClausesTool,
  searchDecisionsTool,
  getPlaybookTool,
  analyzeRiskTool,
  generateAlternativeTool,
  checkCounterpartyTool,
  extractObligationsTool,
]

export function getToolByName(name: string): AgentTool | undefined {
  return allLegalTools.find((t) => t.name === name)
}

