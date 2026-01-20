// Core types for the agent framework

export interface AgentTool {
  name: string
  description: string
  parameters: {
    type: "object"
    properties: Record<string, { type: string; description: string; enum?: string[] }>
    required?: string[]
  }
  execute: (params: Record<string, unknown>) => Promise<unknown>
}

export interface AgentMessage {
  role: "user" | "assistant" | "tool"
  content: string
  toolName?: string
  toolCallId?: string
}

export interface AgentContext {
  organizationId?: string
  userId?: string
  contractId?: string
  contractText?: string
  clauseId?: string
  conversationHistory: AgentMessage[]
  metadata?: Record<string, unknown>
}

export interface AgentThinkingStep {
  type: "reasoning" | "tool_call" | "tool_result" | "final_answer"
  content: string
  timestamp: string
  toolName?: string
  toolInput?: Record<string, unknown>
  toolOutput?: unknown
}

export interface AgentResponse {
  answer: string
  thinkingSteps: AgentThinkingStep[]
  toolsUsed: string[]
  confidence: number
  suggestedFollowUps?: string[]
}

export interface ToolCall {
  name: string
  arguments: Record<string, unknown>
}

export type AgentType = 
  | "contract-reviewer" 
  | "negotiation-advisor" 
  | "compliance-checker" 
  | "clause-drafter"
  | "due-diligence"

export interface AgentConfig {
  name: string
  type: AgentType
  description: string
  systemPrompt: string
  tools: AgentTool[]
  maxIterations?: number
  temperature?: number
}

