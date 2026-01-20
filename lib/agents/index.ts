// Agent Framework - Main exports

// Core types
export type {
  AgentTool,
  AgentMessage,
  AgentContext,
  AgentThinkingStep,
  AgentResponse,
  ToolCall,
  AgentType,
  AgentConfig,
} from "./core/types"

// Core functionality
export { runAgent } from "./core/agent-base"
export {
  routeToAgent,
  classifyIntent,
  runWithConversationMemory,
  getAgentConfig,
  getAvailableAgents,
} from "./core/orchestrator"

// Tools
export {
  searchClausesTool,
  searchDecisionsTool,
  getPlaybookTool,
  analyzeRiskTool,
  generateAlternativeTool,
  checkCounterpartyTool,
  extractObligationsTool,
  allLegalTools,
  getToolByName,
} from "./core/tools"

// Specialized agents
export {
  runContractReviewer,
  CONTRACT_REVIEWER_CONFIG,
  REVIEWER_PROMPTS,
} from "./contract-reviewer"

export {
  runNegotiationAdvisor,
  NEGOTIATION_ADVISOR_CONFIG,
  ADVISOR_PROMPTS,
} from "./negotiation-advisor"

export {
  runComplianceChecker,
  COMPLIANCE_CHECKER_CONFIG,
  COMPLIANCE_PROMPTS,
} from "./compliance-checker"

export {
  runClauseDrafter,
  CLAUSE_DRAFTER_CONFIG,
  DRAFTER_PROMPTS,
} from "./clause-drafter"

export {
  runDueDiligence,
  DUE_DILIGENCE_CONFIG,
  DUE_DILIGENCE_PROMPTS,
} from "./due-diligence"

