// Core data models for the Legal Operating System

export type ContractStatus = "draft" | "in-review" | "waiting-approval" | "approved" | "signed"
export type ContractType = "nda" | "msa" | "sow" | "dpa" | "vendor" | "employment" | "license"
export type RiskLevel = "low" | "medium" | "high"
export type DecisionOutcome = "accepted" | "rejected" | "exception" | "needs-escalation"
export type ClauseStance = "strict" | "standard" | "flexible"
export type ObligationStatus = "open" | "done" | "at-risk"
export type SuggestionStatus = "pending" | "applied" | "rejected"
export type ThreadStatus = "open" | "resolved"

export interface KeyTerms {
  effectiveDate?: string
  expirationDate?: string
  contractValue?: string
  termLength?: string
  renewalTerms?: string
  governingLaw?: string
  liabilityCap?: string
  terminationNotice?: string
}

export interface Contract {
  id: string
  title: string
  counterparty: string
  type: ContractType
  status: ContractStatus
  owner: string
  reviewers: string[]
  createdAt: string
  updatedAt: string
  currentVersionId: string
  summary?: string
  riskRating: RiskLevel
  keyTerms: KeyTerms
  tags: { industry?: string; region?: string }[]
}

export interface ContractVersion {
  id: string
  contractId: string
  versionNumber: number
  content: string
  diffFromPrevious?: string
  createdAt: string
  createdBy: string
}

export interface Clause {
  id: string
  clauseType: string
  jurisdiction: string
  stance: ClauseStance
  text: string
  metadata: {
    category: string
    lastAcceptedDate?: string
    commonOutcomes?: string[]
  }
  usageCount: number
  linkedDecisions: string[]
}

export interface Suggestion {
  id: string
  contractId: string
  versionId: string
  location: {
    clauseId?: string
    sectionAnchor?: string
    lineNumber?: number
  }
  beforeText: string
  afterText: string
  rationale: string
  riskLevel: RiskLevel
  status: SuggestionStatus
  createdBy: string
  createdAt: string
}

export interface CommentMessage {
  id: string
  author: string
  text: string
  timestamp: string
}

export interface CommentThread {
  id: string
  contractId: string
  clauseId?: string
  sectionAnchor?: string
  messages: CommentMessage[]
  status: ThreadStatus
  assignedTo?: string
  decisionTag?: DecisionOutcome
  decisionRationale?: string
}

export interface Decision {
  id: string
  contractId: string
  clauseId?: string
  clauseName: string
  outcome: DecisionOutcome
  rationale: string
  approver: string
  createdAt: string
  precedentLinks: string[]
  clauseTextAtDecision?: string
  changesFromStandard?: string
  aiRecommendedStance?: string
}

export interface Obligation {
  id: string
  contractId: string
  obligationText: string
  owner?: string
  dueDate?: string
  status: ObligationStatus
  riskNote?: string
}

export interface AuditEvent {
  id: string
  actor: string
  action: string
  entityType: "contract" | "clause" | "decision" | "suggestion" | "thread" | "obligation"
  entityId: string
  timestamp: string
  metadata?: Record<string, unknown>
}

export interface User {
  id: string
  name: string
  email: string
  role: "admin" | "legal" | "business-reviewer" | "read-only"
  avatar?: string
}

export interface Organization {
  id: string
  name: string
  logo?: string
}

// Team Chat Types
export interface Team {
  id: string
  name: string
  description: string
  color: string
  memberIds: string[]
  createdAt: string
}

export interface ChatMessage {
  id: string
  teamId: string
  authorId: string
  content: string
  timestamp: string
  references?: ChatReference[]
  replyToId?: string
  reactions?: { emoji: string; userIds: string[] }[]
}

export interface ChatReference {
  type: "contract" | "clause" | "decision" | "user"
  id: string
  label: string
}

export interface DirectMessage {
  id: string
  participantIds: string[]
  messages: ChatMessage[]
  lastActivity: string
}
