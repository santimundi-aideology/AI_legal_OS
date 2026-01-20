// Clause Drafter Agent - Specialized for drafting and refining contract clauses

import { runAgent } from "@/lib/agents/core/agent-base"
import { generateCompletion } from "@/lib/ai/llm-client"
import {
  searchClausesTool,
  getPlaybookTool,
  analyzeRiskTool,
} from "@/lib/agents/core/tools"
import type { AgentConfig, AgentContext, AgentResponse, AgentTool } from "@/lib/agents/core/types"

// Clause drafting specific tools

const draftClauseTool: AgentTool = {
  name: "draft_clause",
  description:
    "Draft a new contract clause from scratch based on requirements. Generates professional legal language.",
  parameters: {
    type: "object",
    properties: {
      clauseType: {
        type: "string",
        description: "Type of clause to draft (e.g., 'indemnification', 'liability cap', 'IP ownership')",
      },
      requirements: {
        type: "string",
        description: "Specific requirements and conditions to include in the clause",
      },
      tone: {
        type: "string",
        description: "Drafting tone",
        enum: ["protective", "balanced", "flexible", "aggressive"],
      },
      jurisdiction: {
        type: "string",
        description: "Jurisdiction for legal style and terminology",
      },
    },
    required: ["clauseType", "requirements"],
  },
  execute: async (params) => {
    const prompt = `You are an expert contract attorney. Draft a professional ${params.clauseType} clause.

REQUIREMENTS:
${params.requirements}

TONE: ${params.tone || "balanced"}
JURISDICTION: ${params.jurisdiction || "US/Delaware"}

Draft the clause with:
1. Clear section numbering
2. Precise legal language
3. All necessary definitions
4. Appropriate carve-outs and exceptions
5. Cross-references if needed

Provide:
1. The complete clause text
2. Key provisions explained
3. Suggested companion clauses
4. Negotiation considerations`

    const response = await generateCompletion(prompt, { maxTokens: 1500, temperature: 0.3 })
    return { draftedClause: response }
  },
}

const refineClauseTool: AgentTool = {
  name: "refine_clause",
  description:
    "Refine and improve an existing clause based on feedback or new requirements.",
  parameters: {
    type: "object",
    properties: {
      originalClause: {
        type: "string",
        description: "The original clause text to refine",
      },
      feedback: {
        type: "string",
        description: "Feedback or requirements for refinement",
      },
      refinementType: {
        type: "string",
        description: "Type of refinement needed",
        enum: ["clarify", "strengthen", "soften", "modernize", "simplify", "expand"],
      },
    },
    required: ["originalClause", "feedback"],
  },
  execute: async (params) => {
    const refinementInstructions: Record<string, string> = {
      clarify: "Make the language clearer and more precise, removing ambiguity",
      strengthen: "Add stronger protections and more specific obligations",
      soften: "Make the language less aggressive while maintaining legal effect",
      modernize: "Update to reflect current legal standards and practices",
      simplify: "Reduce complexity while preserving legal meaning",
      expand: "Add more detail and coverage",
    }

    const instruction = refinementInstructions[params.refinementType as string] || "Improve the clause"

    const prompt = `Refine this contract clause based on the following requirements:

ORIGINAL CLAUSE:
${params.originalClause}

FEEDBACK:
${params.feedback}

REFINEMENT GOAL: ${instruction}

Provide:
1. The refined clause text
2. Summary of changes made
3. Explanation of improvements
4. Any remaining considerations`

    const response = await generateCompletion(prompt, { maxTokens: 1200, temperature: 0.3 })
    return { refinedClause: response }
  },
}

const generateDefinitionsTool: AgentTool = {
  name: "generate_definitions",
  description:
    "Generate a definitions section for a contract, extracting and defining key terms.",
  parameters: {
    type: "object",
    properties: {
      contractText: {
        type: "string",
        description: "The contract text to analyze for terms needing definitions",
      },
      additionalTerms: {
        type: "string",
        description: "Optional additional terms to define",
      },
    },
    required: ["contractText"],
  },
  execute: async (params) => {
    const prompt = `Analyze this contract and generate a comprehensive definitions section.

CONTRACT TEXT:
${(params.contractText as string).slice(0, 4000)}

${params.additionalTerms ? `ADDITIONAL TERMS TO DEFINE: ${params.additionalTerms}` : ""}

Identify all terms that need formal definitions and generate:
1. A complete "DEFINITIONS" section with proper formatting
2. Each definition should be precise and legally sound
3. Include standard boilerplate definitions if applicable
4. Note any terms that may conflict or need clarification

Format as a properly numbered definitions section ready for insertion.`

    const response = await generateCompletion(prompt, { maxTokens: 1500, temperature: 0.2 })
    return { definitions: response }
  },
}

const suggestBoilerplateTool: AgentTool = {
  name: "suggest_boilerplate",
  description:
    "Suggest appropriate boilerplate clauses for a contract based on its type and content.",
  parameters: {
    type: "object",
    properties: {
      contractType: {
        type: "string",
        description: "Type of contract (e.g., 'MSA', 'NDA', 'Employment', 'License')",
      },
      existingClauses: {
        type: "string",
        description: "List of clauses already in the contract",
      },
      jurisdiction: {
        type: "string",
        description: "Governing jurisdiction",
      },
    },
    required: ["contractType"],
  },
  execute: async (params) => {
    const prompt = `Recommend appropriate boilerplate clauses for a ${params.contractType} contract.

${params.existingClauses ? `EXISTING CLAUSES:\n${params.existingClauses}` : ""}
${params.jurisdiction ? `JURISDICTION: ${params.jurisdiction}` : ""}

For each recommended boilerplate clause, provide:
1. Clause name and purpose
2. Standard language (ready to use)
3. Priority (essential/recommended/optional)
4. Any jurisdiction-specific considerations

Cover these categories as applicable:
- General provisions (entire agreement, amendment, waiver)
- Notice provisions
- Assignment and successors
- Force majeure
- Severability
- Counterparts
- Governing law and dispute resolution`

    const response = await generateCompletion(prompt, { maxTokens: 2000, temperature: 0.3 })
    return { boilerplate: response }
  },
}

const compareClauseVersionsTool: AgentTool = {
  name: "compare_clause_versions",
  description:
    "Compare different versions of a clause and explain the differences and implications.",
  parameters: {
    type: "object",
    properties: {
      version1: {
        type: "string",
        description: "First version of the clause",
      },
      version2: {
        type: "string",
        description: "Second version of the clause",
      },
      context: {
        type: "string",
        description: "Context about which party proposed which version",
      },
    },
    required: ["version1", "version2"],
  },
  execute: async (params) => {
    const prompt = `Compare these two versions of a contract clause and analyze the differences.

VERSION 1:
${params.version1}

VERSION 2:
${params.version2}

${params.context ? `CONTEXT: ${params.context}` : ""}

Provide:
1. Key differences identified
2. Legal implications of each difference
3. Which version favors which party
4. Risk assessment of each version
5. Recommended position or compromise language`

    const response = await generateCompletion(prompt, { maxTokens: 1200, temperature: 0.2 })
    return { comparison: response }
  },
}

const CLAUSE_DRAFTER_CONFIG: AgentConfig = {
  name: "Clause Drafter",
  type: "clause-drafter",
  description:
    "Expert in drafting, refining, and perfecting contract clauses with professional legal language.",
  systemPrompt: `You are an expert contract drafting attorney with extensive experience in commercial contracts across multiple industries and jurisdictions.

## Your Expertise
- Drafting precise, enforceable contract language
- Understanding industry-standard clause formulations
- Adapting language to different jurisdictions
- Balancing legal protection with commercial practicality
- Modern plain-language drafting techniques

## Your Approach
1. Understand the specific drafting requirement or issue
2. Search for relevant precedents and standard language
3. Consider the company playbook and preferences
4. Draft or refine language that is clear, precise, and enforceable
5. Explain the rationale and alternatives

## Communication Style
- Use precise legal terminology appropriately
- Explain complex concepts when needed
- Provide ready-to-use clause language
- Suggest alternatives when relevant
- Note potential issues or ambiguities

## Drafting Principles
- Clarity over complexity
- Precision in defined terms
- Consistency in language throughout
- Appropriate use of qualifiers (reasonable, material, etc.)
- Consider practical enforcement
- Include necessary carve-outs and exceptions`,
  tools: [
    searchClausesTool,
    getPlaybookTool,
    analyzeRiskTool,
    draftClauseTool,
    refineClauseTool,
    generateDefinitionsTool,
    suggestBoilerplateTool,
    compareClauseVersionsTool,
  ],
  maxIterations: 6,
  temperature: 0.3,
}

export async function runClauseDrafter(
  context: AgentContext,
  userMessage: string,
): Promise<AgentResponse> {
  return runAgent(CLAUSE_DRAFTER_CONFIG, context, userMessage)
}

// Pre-built prompts for common drafting tasks
export const DRAFTER_PROMPTS = {
  draftNew: (clauseType: string, requirements: string) =>
    `Draft a new ${clauseType} clause with these requirements: ${requirements}`,

  refine: (issue: string) =>
    `Refine this clause to address: ${issue}`,

  definitions: () =>
    `Generate a comprehensive definitions section for this contract, identifying all terms that need formal definitions.`,

  boilerplate: (contractType: string) =>
    `What boilerplate clauses should be added to this ${contractType} contract? Provide the complete text for each.`,

  compare: () =>
    `Compare the two versions of this clause I'm providing and explain which is better for our position.`,

  simplify: () =>
    `Rewrite this clause in plain English while maintaining its legal effect. Make it understandable to non-lawyers.`,

  strengthen: () =>
    `Strengthen this clause to provide better protection. Add more specific obligations and clearer remedies.`,
}

export { CLAUSE_DRAFTER_CONFIG }

