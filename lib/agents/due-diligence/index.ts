// Due Diligence Agent - Specialized for contract due diligence and risk assessment

import { runAgent } from "@/lib/agents/core/agent-base"
import { generateCompletion } from "@/lib/ai/llm-client"
import {
  searchClausesTool,
  searchDecisionsTool,
  getPlaybookTool,
  analyzeRiskTool,
  extractObligationsTool,
  checkCounterpartyTool,
} from "@/lib/agents/core/tools"
import type { AgentConfig, AgentContext, AgentResponse, AgentTool } from "@/lib/agents/core/types"

// Due diligence specific tools

const contractSummaryTool: AgentTool = {
  name: "generate_executive_summary",
  description:
    "Generate an executive summary of a contract for stakeholders, highlighting key terms, risks, and recommendations.",
  parameters: {
    type: "object",
    properties: {
      contractText: {
        type: "string",
        description: "The full contract text to summarize",
      },
      audience: {
        type: "string",
        description: "Target audience for the summary",
        enum: ["executive", "legal", "finance", "operations"],
      },
      focusAreas: {
        type: "string",
        description: "Specific areas to focus on in the summary",
      },
    },
    required: ["contractText"],
  },
  execute: async (params) => {
    const audienceFocus: Record<string, string> = {
      executive: "business impact, key obligations, major risks, and approval considerations",
      legal: "legal risks, unusual provisions, compliance issues, and recommended modifications",
      finance: "financial terms, payment obligations, liability exposure, and cost implications",
      operations: "operational obligations, service levels, deliverables, and implementation requirements",
    }

    const focus = audienceFocus[(params.audience as string) || "executive"]

    const prompt = `Generate an executive summary of this contract for ${params.audience || "executive"} stakeholders.

CONTRACT:
${(params.contractText as string).slice(0, 5000)}

FOCUS ON: ${focus}
${params.focusAreas ? `SPECIFIC AREAS: ${params.focusAreas}` : ""}

Provide:
1. **Contract Overview** (parties, type, term, value)
2. **Key Terms Summary** (top 5-7 commercial terms)
3. **Risk Assessment** (high/medium/low with justification)
4. **Notable Provisions** (unusual or concerning clauses)
5. **Recommendation** (approve/modify/reject with rationale)
6. **Action Items** (specific next steps)

Keep it concise but comprehensive.`

    const response = await generateCompletion(prompt, { maxTokens: 1500, temperature: 0.2 })
    return { summary: response }
  },
}

const riskMatrixTool: AgentTool = {
  name: "generate_risk_matrix",
  description:
    "Generate a comprehensive risk matrix for a contract, categorizing risks by type and severity.",
  parameters: {
    type: "object",
    properties: {
      contractText: {
        type: "string",
        description: "The contract text to analyze",
      },
      riskCategories: {
        type: "string",
        description: "Specific risk categories to focus on",
      },
    },
    required: ["contractText"],
  },
  execute: async (params) => {
    const prompt = `Create a comprehensive risk matrix for this contract.

CONTRACT:
${(params.contractText as string).slice(0, 4000)}

${params.riskCategories ? `FOCUS CATEGORIES: ${params.riskCategories}` : ""}

Generate a risk matrix covering:

1. **Legal Risks**
   - Liability exposure
   - Indemnification obligations
   - Intellectual property issues
   - Regulatory compliance

2. **Financial Risks**
   - Payment terms
   - Pricing changes
   - Hidden costs
   - Termination costs

3. **Operational Risks**
   - Performance obligations
   - Service level requirements
   - Resource commitments
   - Dependency risks

4. **Strategic Risks**
   - Lock-in provisions
   - Exclusivity clauses
   - Competitive restrictions
   - Exit barriers

For each risk:
- Description
- Severity (High/Medium/Low)
- Likelihood (Likely/Possible/Unlikely)
- Mitigation recommendation
- Priority for negotiation`

    const response = await generateCompletion(prompt, { maxTokens: 2000, temperature: 0.2 })
    return { riskMatrix: response }
  },
}

const redFlagsTool: AgentTool = {
  name: "identify_red_flags",
  description:
    "Identify red flags and unusual provisions in a contract that require immediate attention.",
  parameters: {
    type: "object",
    properties: {
      contractText: {
        type: "string",
        description: "The contract text to analyze",
      },
      contractType: {
        type: "string",
        description: "Type of contract for context",
      },
    },
    required: ["contractText"],
  },
  execute: async (params) => {
    const prompt = `Analyze this ${params.contractType || ""} contract for red flags and unusual provisions.

CONTRACT:
${(params.contractText as string).slice(0, 4000)}

Identify:

1. **Critical Red Flags** 🚨
   - Unlimited liability
   - Onerous indemnification
   - Unusual IP assignments
   - Hidden auto-renewals
   - Unreasonable termination restrictions

2. **Unusual Provisions** ⚠️
   - Non-standard terms
   - One-sided obligations
   - Ambiguous language
   - Missing standard protections

3. **Missing Clauses** ❌
   - Expected clauses not present
   - Standard protections omitted

4. **Hidden Risks** 👁️
   - Buried problematic language
   - Conflicting provisions
   - Unclear definitions

For each finding:
- Quote the specific text
- Explain why it's concerning
- Rate severity (Critical/High/Medium)
- Recommend action`

    const response = await generateCompletion(prompt, { maxTokens: 1500, temperature: 0.2 })
    return { redFlags: response }
  },
}

const comparisonReportTool: AgentTool = {
  name: "compare_to_template",
  description:
    "Compare a contract against company standard template and highlight deviations.",
  parameters: {
    type: "object",
    properties: {
      incomingContract: {
        type: "string",
        description: "The incoming contract to review",
      },
      templateType: {
        type: "string",
        description: "Type of template to compare against",
      },
    },
    required: ["incomingContract"],
  },
  execute: async (params) => {
    const prompt = `Compare this incoming contract against our standard ${params.templateType || ""} template.

INCOMING CONTRACT:
${(params.incomingContract as string).slice(0, 4000)}

Analyze deviations from standard terms:

1. **Material Deviations**
   - Clauses significantly different from standard
   - Missing required clauses
   - Added non-standard clauses

2. **Deviation Analysis**
   For each material deviation:
   - Standard position
   - Incoming position
   - Risk of accepting
   - Recommended response

3. **Deviation Summary**
   - Total number of deviations
   - Critical deviations requiring escalation
   - Acceptable deviations
   - Negotiation priorities

4. **Recommendation**
   - Overall assessment
   - Must-have changes
   - Nice-to-have changes
   - Approval conditions`

    const response = await generateCompletion(prompt, { maxTokens: 1500, temperature: 0.2 })
    return { comparisonReport: response }
  },
}

const dueDiligenceChecklistTool: AgentTool = {
  name: "due_diligence_checklist",
  description:
    "Generate and evaluate a due diligence checklist for a contract.",
  parameters: {
    type: "object",
    properties: {
      contractText: {
        type: "string",
        description: "The contract text to check",
      },
      contractType: {
        type: "string",
        description: "Type of contract",
      },
      dealValue: {
        type: "string",
        description: "Value or significance of the deal",
        enum: ["low", "medium", "high", "critical"],
      },
    },
    required: ["contractText"],
  },
  execute: async (params) => {
    const prompt = `Perform a due diligence review of this ${params.contractType || ""} contract.
Deal significance: ${params.dealValue || "medium"}

CONTRACT:
${(params.contractText as string).slice(0, 4000)}

Complete this due diligence checklist:

**BASIC INFORMATION**
□ Parties correctly identified
□ Effective date specified
□ Term clearly defined
□ Governing law stated
□ Signatures required from proper parties

**COMMERCIAL TERMS**
□ Scope of services/products clear
□ Pricing and payment terms defined
□ Delivery/milestone requirements
□ Acceptance criteria specified
□ Change order process defined

**RISK ALLOCATION**
□ Liability caps appropriate
□ Indemnification balanced
□ Insurance requirements specified
□ Force majeure included
□ Warranty terms reasonable

**IP AND CONFIDENTIALITY**
□ IP ownership clear
□ License rights defined
□ Confidentiality obligations balanced
□ Data protection addressed

**TERMINATION AND EXIT**
□ Termination rights clear
□ Notice periods reasonable
□ Transition assistance included
□ Survival clauses appropriate

For each item: ✓ (Pass) / ⚠️ (Concern) / ✗ (Fail)
Include specific findings and recommendations.`

    const response = await generateCompletion(prompt, { maxTokens: 2000, temperature: 0.2 })
    return { checklist: response }
  },
}

const DUE_DILIGENCE_CONFIG: AgentConfig = {
  name: "Due Diligence Analyst",
  type: "clause-drafter", // Using clause-drafter type for now, can add due-diligence to types
  description:
    "Expert in contract due diligence, risk assessment, and comprehensive contract analysis.",
  systemPrompt: `You are an expert legal due diligence analyst with extensive experience in M&A, commercial contracts, and risk assessment.

## Your Expertise
- Comprehensive contract review and analysis
- Risk identification and quantification
- Deviation analysis from standard terms
- Executive summary preparation
- Due diligence checklists and processes

## Your Approach
1. Systematically review all contract provisions
2. Identify risks, red flags, and unusual terms
3. Compare against standards and precedents
4. Prioritize findings by importance
5. Provide actionable recommendations

## Communication Style
- Clear, structured analysis
- Risk-focused perspective
- Actionable recommendations
- Executive-friendly summaries
- Detailed supporting evidence

## Key Focus Areas
- Material terms and obligations
- Risk allocation provisions
- Financial implications
- Operational requirements
- Legal and regulatory compliance
- Exit and termination provisions

## Important Guidelines
- Be thorough but prioritize material issues
- Consider both legal and business perspective
- Flag items requiring escalation
- Provide clear approve/reject recommendations
- Include specific remediation suggestions`,
  tools: [
    searchClausesTool,
    searchDecisionsTool,
    getPlaybookTool,
    analyzeRiskTool,
    extractObligationsTool,
    checkCounterpartyTool,
    contractSummaryTool,
    riskMatrixTool,
    redFlagsTool,
    comparisonReportTool,
    dueDiligenceChecklistTool,
  ],
  maxIterations: 7,
  temperature: 0.2,
}

export async function runDueDiligence(
  context: AgentContext,
  userMessage: string,
): Promise<AgentResponse> {
  return runAgent(DUE_DILIGENCE_CONFIG, context, userMessage)
}

// Pre-built prompts for common due diligence tasks
export const DUE_DILIGENCE_PROMPTS = {
  fullReview: (contractType: string) =>
    `Perform a comprehensive due diligence review of this ${contractType} contract. Identify all risks, red flags, and provide an approval recommendation.`,

  executiveSummary: (audience: string) =>
    `Generate an executive summary of this contract for ${audience} stakeholders. Focus on key terms, risks, and recommendations.`,

  riskMatrix: () =>
    `Create a risk matrix for this contract covering legal, financial, operational, and strategic risks. Prioritize by severity and likelihood.`,

  redFlags: () =>
    `Identify all red flags and unusual provisions in this contract that require immediate attention.`,

  templateComparison: () =>
    `Compare this contract against our standard template and highlight all material deviations with recommendations.`,

  checklist: (dealValue: string) =>
    `Complete a due diligence checklist for this ${dealValue}-value contract. Rate each item as pass, concern, or fail.`,

  quickAssessment: () =>
    `Provide a quick assessment: Should we proceed with this contract? What are the top 3 concerns?`,
}

export { DUE_DILIGENCE_CONFIG }

