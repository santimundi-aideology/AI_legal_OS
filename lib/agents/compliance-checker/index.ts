// Compliance Checker Agent - Specialized for regulatory compliance verification

import { runAgent } from "@/lib/agents/core/agent-base"
import { generateCompletion } from "@/lib/ai/llm-client"
import {
  searchClausesTool,
  getPlaybookTool,
  analyzeRiskTool,
  extractObligationsTool,
} from "@/lib/agents/core/tools"
import type { AgentConfig, AgentContext, AgentResponse, AgentTool } from "@/lib/agents/core/types"

// Compliance-specific tools

const checkGDPRTool: AgentTool = {
  name: "check_gdpr_compliance",
  description:
    "Verify GDPR compliance requirements in data processing clauses. Checks for lawful basis, data subject rights, cross-border transfers, and breach notification.",
  parameters: {
    type: "object",
    properties: {
      clauseText: {
        type: "string",
        description: "The data protection or privacy clause text to check",
      },
      dataProcessingType: {
        type: "string",
        description: "Type of data processing (e.g., 'controller-processor', 'joint-controller', 'transfer')",
        enum: ["controller-processor", "joint-controller", "transfer", "general"],
      },
    },
    required: ["clauseText"],
  },
  execute: async (params) => {
    const prompt = `You are a GDPR compliance expert. Analyze this clause for GDPR compliance:

CLAUSE:
${params.clauseText}

DATA PROCESSING TYPE: ${params.dataProcessingType || "general"}

Check for the following GDPR requirements and rate each as COMPLIANT, PARTIAL, or MISSING:

1. **Lawful Basis** - Is there a clear legal basis for processing?
2. **Purpose Limitation** - Are processing purposes clearly defined and limited?
3. **Data Minimization** - Is data collection limited to what's necessary?
4. **Data Subject Rights** - Are rights (access, rectification, erasure, portability) addressed?
5. **Security Measures** - Are appropriate technical/organizational measures specified?
6. **Breach Notification** - Is there a 72-hour breach notification requirement?
7. **Sub-processor Controls** - Are sub-processor requirements addressed?
8. **Cross-border Transfers** - Are international transfers properly handled (SCCs, adequacy)?
9. **Data Retention** - Are retention periods specified?
10. **DPO/Contact** - Is there a data protection contact/DPO reference?

For each finding, cite the specific text (or lack thereof) and provide recommendations.
End with an overall GDPR compliance score (0-100%) and priority action items.`

    const response = await generateCompletion(prompt, { maxTokens: 1500, temperature: 0.2 })
    return { gdprAnalysis: response }
  },
}

const checkCCPATool: AgentTool = {
  name: "check_ccpa_compliance",
  description:
    "Verify CCPA/CPRA compliance requirements for California consumer privacy. Checks for consumer rights, opt-out mechanisms, and service provider requirements.",
  parameters: {
    type: "object",
    properties: {
      clauseText: {
        type: "string",
        description: "The privacy or data clause text to check for CCPA compliance",
      },
    },
    required: ["clauseText"],
  },
  execute: async (params) => {
    const prompt = `You are a CCPA/CPRA compliance expert. Analyze this clause for California privacy law compliance:

CLAUSE:
${params.clauseText}

Check for the following CCPA/CPRA requirements and rate each as COMPLIANT, PARTIAL, or MISSING:

1. **Right to Know** - Consumer right to know what PI is collected
2. **Right to Delete** - Consumer deletion rights
3. **Right to Opt-Out** - Opt-out of sale/sharing of PI
4. **Right to Correct** - Right to correct inaccurate PI
5. **Right to Limit Use** - Limit use of sensitive PI
6. **Non-Discrimination** - No discrimination for exercising rights
7. **Service Provider Terms** - Proper service provider contract language
8. **Business Purpose Limitation** - Clear limitation on data use
9. **Security Requirements** - Reasonable security measures
10. **Contractor/Third Party** - Proper third-party sharing restrictions

Provide specific recommendations for each gap found.
End with an overall CCPA compliance score and priority fixes.`

    const response = await generateCompletion(prompt, { maxTokens: 1200, temperature: 0.2 })
    return { ccpaAnalysis: response }
  },
}

const checkContractTypeTool: AgentTool = {
  name: "check_contract_type_requirements",
  description:
    "Check contract-type-specific regulatory requirements (e.g., employment law, financial services, healthcare HIPAA).",
  parameters: {
    type: "object",
    properties: {
      contractText: {
        type: "string",
        description: "The contract text to analyze",
      },
      contractType: {
        type: "string",
        description: "Type of contract to check requirements for",
        enum: ["employment", "financial-services", "healthcare", "government", "technology", "real-estate"],
      },
      jurisdiction: {
        type: "string",
        description: "Primary jurisdiction (e.g., 'US', 'UK', 'EU', 'California')",
      },
    },
    required: ["contractText", "contractType"],
  },
  execute: async (params) => {
    const requirementsByType: Record<string, string> = {
      employment: `
- At-will vs. fixed term clarity
- Non-compete/non-solicit enforceability
- Intellectual property assignment
- Confidentiality obligations
- Termination notice requirements
- Benefits and compensation clarity
- Arbitration agreement validity
- Non-discrimination compliance`,
      "financial-services": `
- Regulatory disclosures (SEC, FINRA, etc.)
- Fiduciary duty provisions
- Anti-money laundering (AML) requirements
- Know Your Customer (KYC) obligations
- Data security (GLBA compliance)
- Consumer protection requirements
- Dispute resolution mechanisms`,
      healthcare: `
- HIPAA Business Associate Agreement requirements
- PHI handling and safeguards
- Breach notification (60-day requirement)
- Minimum necessary standard
- Individual rights provisions
- Audit and compliance monitoring
- Termination and data return provisions`,
      government: `
- FAR/DFAR clause requirements
- Subcontractor flow-down provisions
- Intellectual property rights (government purpose rights)
- Audit rights and record retention
- Small business requirements
- Security clearance provisions
- Termination for convenience rights`,
      technology: `
- Open source license compliance
- Export control (EAR/ITAR)
- Accessibility requirements (ADA/WCAG)
- Data localization requirements
- API terms and rate limits
- Service level commitments
- Disaster recovery requirements`,
      "real-estate": `
- Recording and notice requirements
- Environmental compliance (Phase I/II)
- Zoning and permitted use
- Title and survey requirements
- Insurance requirements
- Assignment and subletting rights
- Default and cure provisions`,
    }

    const contractType = params.contractType as string
    const typeRequirements = requirementsByType[contractType] || "General contract requirements"

    const prompt = `You are a regulatory compliance expert. Analyze this ${contractType} contract for compliance requirements.

CONTRACT TEXT:
${(params.contractText as string).slice(0, 4000)}

JURISDICTION: ${params.jurisdiction || "US"}

Check for these ${contractType.toUpperCase()} specific requirements:
${typeRequirements}

For each requirement:
1. State if it's PRESENT, PARTIAL, or MISSING
2. Quote relevant text if present
3. Provide specific recommendation if missing or partial

End with:
- Overall compliance score (0-100%)
- Top 3 priority compliance gaps
- Recommended standard clauses to add`

    const response = await generateCompletion(prompt, { maxTokens: 1500, temperature: 0.2 })
    return { contractTypeAnalysis: response }
  },
}

const generateComplianceClauseTool: AgentTool = {
  name: "generate_compliance_clause",
  description:
    "Generate compliant clause language for a specific regulatory requirement.",
  parameters: {
    type: "object",
    properties: {
      requirement: {
        type: "string",
        description: "The compliance requirement to address (e.g., 'GDPR breach notification', 'HIPAA BAA')",
      },
      context: {
        type: "string",
        description: "Context about the contract and parties",
      },
      strictness: {
        type: "string",
        description: "How strict/comprehensive the clause should be",
        enum: ["minimal", "standard", "comprehensive"],
      },
    },
    required: ["requirement"],
  },
  execute: async (params) => {
    const prompt = `Generate a ${params.strictness || "standard"} compliance clause for: ${params.requirement}

${params.context ? `CONTEXT: ${params.context}` : ""}

Provide:
1. The complete clause text (ready to insert into a contract)
2. Key provisions included
3. Regulatory citations/references
4. Any variations to consider based on party roles

Format the clause professionally with appropriate section numbering.`

    const response = await generateCompletion(prompt, { maxTokens: 1200, temperature: 0.3 })
    return { generatedClause: response }
  },
}

const COMPLIANCE_CHECKER_CONFIG: AgentConfig = {
  name: "Compliance Checker",
  type: "compliance-checker",
  description:
    "Expert in regulatory compliance, verifying contracts against GDPR, CCPA, HIPAA, and industry-specific requirements.",
  systemPrompt: `You are an expert regulatory compliance attorney with deep knowledge of:
- Data privacy laws (GDPR, CCPA/CPRA, LGPD, PIPEDA)
- Healthcare regulations (HIPAA, HITECH)
- Financial services compliance (SOX, GLBA, PCI-DSS)
- Employment law across jurisdictions
- Government contracting (FAR/DFAR)
- Industry-specific regulations

## Your Role
Help legal teams ensure contracts meet all applicable regulatory requirements. Identify compliance gaps, assess risk levels, and provide specific remediation recommendations.

## Your Approach
1. Identify what regulations apply based on contract type, parties, and data involved
2. Systematically check each applicable requirement
3. Rate compliance status (Compliant, Partial, Missing)
4. Cite specific regulatory provisions
5. Provide actionable recommendations with draft language

## Communication Style
- Be precise and cite specific regulations (e.g., "GDPR Article 28(3)(a)")
- Prioritize findings by risk level
- Provide ready-to-use clause language when gaps are found
- Explain business implications of non-compliance
- Consider multiple jurisdictions when relevant

## Important Guidelines
- Always clarify which regulations apply before diving into analysis
- Consider both current and upcoming regulations (e.g., new state privacy laws)
- Flag areas where legal counsel input is essential
- Be conservative - when in doubt, recommend more protective language
- Consider practical implementation, not just legal requirements`,
  tools: [
    searchClausesTool,
    getPlaybookTool,
    analyzeRiskTool,
    extractObligationsTool,
    checkGDPRTool,
    checkCCPATool,
    checkContractTypeTool,
    generateComplianceClauseTool,
  ],
  maxIterations: 6,
  temperature: 0.2,
}

export async function runComplianceChecker(
  context: AgentContext,
  userMessage: string,
): Promise<AgentResponse> {
  return runAgent(COMPLIANCE_CHECKER_CONFIG, context, userMessage)
}

// Pre-built prompts for common compliance tasks
export const COMPLIANCE_PROMPTS = {
  fullComplianceAudit: (contractType: string, jurisdictions: string[]) =>
    `Perform a comprehensive compliance audit of this ${contractType} contract. Consider regulations in: ${jurisdictions.join(", ")}. Check all applicable privacy, industry-specific, and jurisdictional requirements.`,

  gdprCheck: () =>
    `Check this contract for GDPR compliance. Focus on data processing provisions, data subject rights, breach notification, and international transfer mechanisms.`,

  privacyFrameworkCheck: (frameworks: string[]) =>
    `Analyze this contract against these privacy frameworks: ${frameworks.join(", ")}. Identify gaps and provide specific remediation for each framework.`,

  generateDPA: (processingType: string) =>
    `Generate a compliant Data Processing Agreement (DPA) addendum for this contract. Processing type: ${processingType}. Include all GDPR Article 28 requirements.`,

  hipaaBAA: () =>
    `Check if this contract requires a HIPAA Business Associate Agreement. If so, verify all required BAA provisions are present or generate missing terms.`,

  crossBorderTransfer: (countries: string[]) =>
    `Analyze the data transfer implications for this contract involving: ${countries.join(", ")}. Check transfer mechanisms, adequacy decisions, and required safeguards.`,

  upcomingRegulations: () =>
    `Identify any upcoming regulations (effective within 12 months) that may impact this contract. Recommend proactive updates to ensure future compliance.`,
}

export { COMPLIANCE_CHECKER_CONFIG }

