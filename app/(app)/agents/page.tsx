"use client"

import { useState } from "react"
import { Bot, Sparkles, Scale, Shield, FileText, Send, Loader2, ChevronDown, ChevronUp, PenTool, ClipboardCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface AgentResponse {
  agentType: string
  answer: string
  confidence: number
  toolsUsed: string[]
  suggestedFollowUps: string[]
  thinkingSteps: Array<{
    type: string
    content: string
    toolName?: string
    toolOutput?: unknown
  }>
}

const SAMPLE_CONTRACT = `MASTER SERVICES AGREEMENT

This Master Services Agreement ("Agreement") is entered into as of January 15, 2026 ("Effective Date") by and between TechCorp Inc., a Delaware corporation ("Provider") and Acme Corporation, a California corporation ("Client").

1. SERVICES
Provider shall provide software development and consulting services as described in each Statement of Work ("SOW") executed under this Agreement.

2. TERM
This Agreement shall commence on the Effective Date and continue for an initial term of two (2) years, unless earlier terminated in accordance with Section 8.

3. FEES AND PAYMENT
3.1 Client shall pay Provider the fees set forth in each SOW within thirty (30) days of invoice.
3.2 Late payments shall accrue interest at 1.5% per month.

4. INTELLECTUAL PROPERTY
4.1 All intellectual property developed by Provider under this Agreement shall be owned by Provider.
4.2 Provider grants Client a non-exclusive, perpetual license to use deliverables for internal business purposes.

5. CONFIDENTIALITY
5.1 Each party shall maintain the confidentiality of the other party's Confidential Information for a period of three (3) years following disclosure.
5.2 Confidential Information does not include information that becomes publicly available through no fault of the receiving party.

6. LIABILITY
6.1 NEITHER PARTY SHALL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES.
6.2 Provider's total liability under this Agreement shall not exceed the fees paid by Client in the twelve (12) months preceding the claim.
6.3 The foregoing limitations shall not apply to breaches of confidentiality or intellectual property infringement.

7. INDEMNIFICATION
7.1 Provider shall indemnify Client against third-party claims arising from Provider's gross negligence or willful misconduct.
7.2 Client shall indemnify Provider against third-party claims arising from Client's use of deliverables in violation of applicable law.

8. TERMINATION
8.1 Either party may terminate this Agreement for material breach upon thirty (30) days written notice if such breach remains uncured.
8.2 Either party may terminate for convenience upon ninety (90) days written notice.
8.3 Upon termination, Provider shall deliver all completed work product to Client.

9. DATA PROTECTION
9.1 Provider shall process personal data only as instructed by Client.
9.2 Provider shall implement appropriate technical and organizational security measures.
9.3 Provider shall notify Client of any data breach within 48 hours of discovery.

10. GOVERNING LAW
This Agreement shall be governed by the laws of the State of Delaware, without regard to conflicts of law principles.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the Effective Date.`

const AGENT_INFO = {
  "contract-reviewer": {
    icon: FileText,
    color: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    description: "Analyzes contracts, identifies risks, and suggests redlines",
    prompts: [
      "What are the main risks in this contract?",
      "Is the liability cap acceptable?",
      "Suggest redlines for the IP clause",
      "What obligations do we have?",
    ],
  },
  "negotiation-advisor": {
    icon: Scale,
    color: "bg-purple-500/10 text-purple-600 border-purple-500/20",
    description: "Develops negotiation strategies and fallback positions",
    prompts: [
      "How should we negotiate the liability cap?",
      "What's our fallback position on IP ownership?",
      "Develop a strategy for the indemnification clause",
      "What trade-offs can we offer?",
    ],
  },
  "compliance-checker": {
    icon: Shield,
    color: "bg-green-500/10 text-green-600 border-green-500/20",
    description: "Verifies GDPR, CCPA, HIPAA and regulatory compliance",
    prompts: [
      "Is this contract GDPR compliant?",
      "Check the data protection clause for CCPA compliance",
      "What privacy clauses are missing?",
      "Generate a compliant breach notification clause",
    ],
  },
  "clause-drafter": {
    icon: PenTool,
    color: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    description: "Drafts and refines contract clauses with professional language",
    prompts: [
      "Draft an indemnification clause for software services",
      "Refine this liability clause to be more protective",
      "Generate a definitions section",
      "What boilerplate clauses are missing?",
    ],
  },
  "due-diligence": {
    icon: ClipboardCheck,
    color: "bg-rose-500/10 text-rose-600 border-rose-500/20",
    description: "Comprehensive contract due diligence and risk assessment",
    prompts: [
      "Perform a full due diligence review",
      "Generate a risk matrix for this contract",
      "What are the red flags in this contract?",
      "Provide an executive summary for leadership",
    ],
  },
}

export default function AgentsPage() {
  const [selectedAgent, setSelectedAgent] = useState<string>("auto")
  const [query, setQuery] = useState("")
  const [contractText, setContractText] = useState(SAMPLE_CONTRACT)
  const [isLoading, setIsLoading] = useState(false)
  const [response, setResponse] = useState<AgentResponse | null>(null)
  const [showThinking, setShowThinking] = useState(false)
  const [activeTab, setActiveTab] = useState("playground")

  const handleSubmit = async () => {
    if (!query.trim()) return

    setIsLoading(true)
    setResponse(null)

    try {
      const res = await fetch("/api/ai/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: query.trim(),
          agentType: selectedAgent === "auto" ? undefined : selectedAgent,
          contractText,
          useConversationMemory: false,
        }),
      })

      if (!res.ok) {
        throw new Error("Failed to get response")
      }

      const data = await res.json()
      setResponse(data)
    } catch (error) {
      console.error("Agent error:", error)
      setResponse({
        agentType: "error",
        answer: "An error occurred while processing your request. Please try again.",
        confidence: 0,
        toolsUsed: [],
        suggestedFollowUps: [],
        thinkingSteps: [],
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSuggestedPrompt = (prompt: string) => {
    setQuery(prompt)
  }

  const getAgentInfo = (type: string) => {
    return AGENT_INFO[type as keyof typeof AGENT_INFO] || AGENT_INFO["contract-reviewer"]
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <Bot className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">AI Agents Playground</h1>
              <p className="text-xs text-muted-foreground">Test and explore AI legal agents</p>
            </div>
          </div>
          <Badge variant="secondary" className="ml-4">
            <Sparkles className="h-3 w-3 mr-1" />
            Beta
          </Badge>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="border-b px-6">
            <TabsList className="h-12">
              <TabsTrigger value="playground">Playground</TabsTrigger>
              <TabsTrigger value="agents">Available Agents</TabsTrigger>
              <TabsTrigger value="docs">Documentation</TabsTrigger>
            </TabsList>
          </div>

          {/* Playground Tab */}
          <TabsContent value="playground" className="flex-1 m-0 overflow-hidden">
            <div className="h-full flex">
              {/* Left: Contract Input */}
              <div className="w-1/2 border-r flex flex-col">
                <div className="p-4 border-b bg-muted/30">
                  <h3 className="font-medium">Contract Text</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    Paste your contract or use the sample below
                  </p>
                </div>
                <ScrollArea className="flex-1">
                  <Textarea
                    value={contractText}
                    onChange={(e) => setContractText(e.target.value)}
                    className="min-h-full border-0 rounded-none resize-none font-mono text-sm"
                    placeholder="Paste your contract text here..."
                  />
                </ScrollArea>
              </div>

              {/* Right: Query & Response */}
              <div className="w-1/2 flex flex-col">
                {/* Query Section */}
                <div className="p-4 border-b space-y-4">
                  <div className="flex gap-3">
                    <Select value={selectedAgent} onValueChange={setSelectedAgent}>
                      <SelectTrigger className="w-[200px]">
                        <SelectValue placeholder="Select agent" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="auto">
                          <div className="flex items-center gap-2">
                            <Sparkles className="h-4 w-4" />
                            Auto-route
                          </div>
                        </SelectItem>
                        <SelectItem value="contract-reviewer">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            Contract Reviewer
                          </div>
                        </SelectItem>
                        <SelectItem value="negotiation-advisor">
                          <div className="flex items-center gap-2">
                            <Scale className="h-4 w-4" />
                            Negotiation Advisor
                          </div>
                        </SelectItem>
                        <SelectItem value="compliance-checker">
                          <div className="flex items-center gap-2">
                            <Shield className="h-4 w-4" />
                            Compliance Checker
                          </div>
                        </SelectItem>
                        <SelectItem value="clause-drafter">
                          <div className="flex items-center gap-2">
                            <PenTool className="h-4 w-4" />
                            Clause Drafter
                          </div>
                        </SelectItem>
                        <SelectItem value="due-diligence">
                          <div className="flex items-center gap-2">
                            <ClipboardCheck className="h-4 w-4" />
                            Due Diligence
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex gap-2">
                    <Textarea
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Ask about this contract..."
                      className="min-h-[80px] resize-none"
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault()
                          handleSubmit()
                        }
                      }}
                    />
                    <Button
                      onClick={handleSubmit}
                      disabled={!query.trim() || isLoading}
                      size="icon"
                      className="h-[80px] w-[50px]"
                    >
                      {isLoading ? (
                        <Loader2 className="h-5 w-5 animate-spin" />
                      ) : (
                        <Send className="h-5 w-5" />
                      )}
                    </Button>
                  </div>

                  {/* Suggested prompts based on selected agent */}
                  {selectedAgent !== "auto" && (
                    <div className="flex flex-wrap gap-2">
                      {getAgentInfo(selectedAgent).prompts.map((prompt, i) => (
                        <button
                          key={i}
                          onClick={() => handleSuggestedPrompt(prompt)}
                          className="text-xs px-2 py-1 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Response Section */}
                <ScrollArea className="flex-1">
                  <div className="p-4">
                    {isLoading && (
                      <div className="flex items-center justify-center py-12">
                        <div className="text-center space-y-3">
                          <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
                          <p className="text-sm text-muted-foreground">Agent is thinking...</p>
                        </div>
                      </div>
                    )}

                    {response && !isLoading && (
                      <div className="space-y-4">
                        {/* Agent Badge */}
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={getAgentInfo(response.agentType).color}
                          >
                            {response.agentType === "contract-reviewer" && "Contract Reviewer"}
                            {response.agentType === "negotiation-advisor" && "Negotiation Advisor"}
                            {response.agentType === "compliance-checker" && "Compliance Checker"}
                            {response.agentType === "clause-drafter" && "Clause Drafter"}
                            {response.agentType === "due-diligence" && "Due Diligence"}
                            {response.agentType === "error" && "Error"}
                          </Badge>
                          {response.confidence > 0 && (
                            <span className="text-xs text-muted-foreground">
                              {Math.round(response.confidence * 100)}% confident
                            </span>
                          )}
                        </div>

                        {/* Answer */}
                        <Card>
                          <CardContent className="pt-4">
                            <div className="prose prose-sm max-w-none dark:prose-invert">
                              <div className="whitespace-pre-wrap">{response.answer}</div>
                            </div>
                          </CardContent>
                        </Card>

                        {/* Tools Used */}
                        {response.toolsUsed.length > 0 && (
                          <div className="space-y-2">
                            <h4 className="text-xs font-medium text-muted-foreground uppercase">
                              Tools Used
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {response.toolsUsed.map((tool, i) => (
                                <Badge key={i} variant="secondary" className="text-xs">
                                  {tool.replace(/_/g, " ")}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Thinking Steps (Collapsible) */}
                        {response.thinkingSteps.length > 0 && (
                          <Collapsible open={showThinking} onOpenChange={setShowThinking}>
                            <CollapsibleTrigger className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground">
                              {showThinking ? (
                                <ChevronUp className="h-4 w-4" />
                              ) : (
                                <ChevronDown className="h-4 w-4" />
                              )}
                              View reasoning ({response.thinkingSteps.length} steps)
                            </CollapsibleTrigger>
                            <CollapsibleContent className="mt-3 space-y-2">
                              {response.thinkingSteps.map((step, i) => (
                                <div
                                  key={i}
                                  className="text-xs p-3 rounded-lg bg-muted/50 border space-y-1"
                                >
                                  <div className="flex items-center gap-2">
                                    <Badge variant="outline" className="text-xs capitalize">
                                      {step.type.replace("_", " ")}
                                    </Badge>
                                    {step.toolName && (
                                      <Badge variant="secondary" className="text-xs">
                                        {step.toolName}
                                      </Badge>
                                    )}
                                  </div>
                                  <p className="text-muted-foreground">
                                    {step.content.slice(0, 300)}
                                    {step.content.length > 300 && "..."}
                                  </p>
                                </div>
                              ))}
                            </CollapsibleContent>
                          </Collapsible>
                        )}

                        {/* Follow-up Suggestions */}
                        {response.suggestedFollowUps && response.suggestedFollowUps.length > 0 && (
                          <div className="space-y-2">
                            <h4 className="text-xs font-medium text-muted-foreground uppercase">
                              Follow-up Questions
                            </h4>
                            <div className="space-y-1">
                              {response.suggestedFollowUps.map((q, i) => (
                                <button
                                  key={i}
                                  onClick={() => handleSuggestedPrompt(q)}
                                  className="block w-full text-left text-sm p-2 rounded-md bg-muted/50 hover:bg-muted transition-colors"
                                >
                                  → {q}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {!response && !isLoading && (
                      <div className="text-center py-12">
                        <Bot className="h-12 w-12 mx-auto text-muted-foreground/30 mb-4" />
                        <p className="text-muted-foreground">
                          Ask a question about the contract to get started
                        </p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </div>
            </div>
          </TabsContent>

          {/* Agents Tab */}
          <TabsContent value="agents" className="flex-1 m-0 overflow-auto p-6">
            <div className="grid gap-6 md:grid-cols-3 max-w-5xl">
              {Object.entries(AGENT_INFO).map(([type, info]) => {
                const Icon = info.icon
                return (
                  <Card key={type} className="relative overflow-hidden">
                    <div className={`absolute inset-0 opacity-5 ${info.color.split(" ")[0]}`} />
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${info.color}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <CardTitle className="text-lg capitalize">
                          {type.replace("-", " ")}
                        </CardTitle>
                      </div>
                      <CardDescription>{info.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <h4 className="text-xs font-medium text-muted-foreground uppercase">
                          Example Queries
                        </h4>
                        {info.prompts.map((prompt, i) => (
                          <div key={i} className="text-sm text-muted-foreground">
                            • {prompt}
                          </div>
                        ))}
                      </div>
                      <Button
                        variant="outline"
                        className="w-full mt-4"
                        onClick={() => {
                          setSelectedAgent(type)
                          setActiveTab("playground")
                        }}
                      >
                        Try this agent
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {/* Docs Tab */}
          <TabsContent value="docs" className="flex-1 m-0 overflow-auto p-6">
            <div className="max-w-3xl space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">AI Agents Documentation</h2>
                <p className="text-muted-foreground">
                  AI Legal OS includes specialized agents designed to boost lawyer productivity.
                  Each agent has access to tools for searching precedents, analyzing risks, and
                  generating compliant language.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">How Agents Work</h3>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                  <li>
                    <strong className="text-foreground">Query Classification</strong> - Your
                    question is analyzed to route it to the most appropriate agent
                  </li>
                  <li>
                    <strong className="text-foreground">Tool Selection</strong> - The agent
                    determines which tools to use (search, analyze, generate)
                  </li>
                  <li>
                    <strong className="text-foreground">Reasoning Loop</strong> - The agent
                    iteratively gathers information and refines its analysis
                  </li>
                  <li>
                    <strong className="text-foreground">Response Generation</strong> - A final
                    answer is produced with supporting evidence and recommendations
                  </li>
                </ol>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Available Tools</h3>
                <div className="grid gap-3">
                  {[
                    {
                      name: "search_clauses",
                      desc: "Semantic search of clause library for precedents",
                    },
                    { name: "search_decisions", desc: "Find past negotiation decisions" },
                    { name: "get_playbook", desc: "Retrieve company negotiation rules" },
                    { name: "analyze_risk", desc: "Detailed risk assessment" },
                    { name: "generate_alternative", desc: "Create redline suggestions" },
                    { name: "check_counterparty", desc: "Lookup counterparty history" },
                    { name: "extract_obligations", desc: "Extract contract obligations" },
                    { name: "check_gdpr_compliance", desc: "GDPR compliance verification" },
                    { name: "check_ccpa_compliance", desc: "CCPA/CPRA compliance check" },
                    {
                      name: "generate_compliance_clause",
                      desc: "Generate compliant clause language",
                    },
                  ].map((tool) => (
                    <div key={tool.name} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <Badge variant="secondary" className="font-mono text-xs">
                        {tool.name}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{tool.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">API Usage</h3>
                <Card>
                  <CardContent className="pt-4">
                    <pre className="text-sm bg-muted p-4 rounded-lg overflow-x-auto">
{`POST /api/ai/agent
Content-Type: application/json

{
  "query": "What are the main risks?",
  "contractText": "...",
  "agentType": "contract-reviewer", // optional
  "useConversationMemory": true
}`}
                    </pre>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

