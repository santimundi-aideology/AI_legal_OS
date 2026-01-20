// Base agent implementation with tool-calling loop

import { generateCompletion } from "@/lib/ai/llm-client"
import { logAIUsage } from "@/lib/ai/usage-logger"
import type {
  AgentConfig,
  AgentContext,
  AgentResponse,
  AgentThinkingStep,
  AgentTool,
  ToolCall,
} from "./types"

const MAX_ITERATIONS = 5

function buildToolDescriptions(tools: AgentTool[]): string {
  return tools
    .map(
      (tool) => `
<tool name="${tool.name}">
  <description>${tool.description}</description>
  <parameters>${JSON.stringify(tool.parameters, null, 2)}</parameters>
</tool>`,
    )
    .join("\n")
}

function buildPrompt(config: AgentConfig, context: AgentContext, userMessage: string): string {
  const toolDescriptions = buildToolDescriptions(config.tools)

  const conversationHistory = context.conversationHistory
    .map((msg) => `${msg.role.toUpperCase()}: ${msg.content}`)
    .join("\n")

  return `${config.systemPrompt}

## Available Tools
You have access to the following tools. Use them when you need information to answer the user's question.

${toolDescriptions}

## How to Use Tools
When you need to use a tool, respond with a tool call in this exact format:
<tool_call>
{"name": "tool_name", "arguments": {"param1": "value1", "param2": "value2"}}
</tool_call>

After receiving tool results, continue reasoning until you can provide a final answer.

## Response Format
When you have enough information to answer, provide your response in this format:
<final_answer>
Your complete answer to the user's question.
</final_answer>

<follow_ups>
- Suggested follow-up question 1
- Suggested follow-up question 2
</follow_ups>

<confidence>0.85</confidence>

${context.contractText ? `## Current Contract Context\n${context.contractText.slice(0, 3000)}...\n` : ""}

${conversationHistory ? `## Conversation History\n${conversationHistory}\n` : ""}

## Current User Query
${userMessage}

Think step by step. If you need information, call the appropriate tool. If you have enough information, provide your final answer.`
}

function parseToolCalls(response: string): ToolCall[] {
  const toolCalls: ToolCall[] = []
  const toolCallRegex = /<tool_call>\s*([\s\S]*?)\s*<\/tool_call>/g

  let match
  while ((match = toolCallRegex.exec(response)) !== null) {
    try {
      const parsed = JSON.parse(match[1])
      if (parsed.name && parsed.arguments) {
        toolCalls.push(parsed)
      }
    } catch {
      console.warn("Failed to parse tool call:", match[1])
    }
  }

  return toolCalls
}

function parseFinalAnswer(response: string): { answer: string; followUps: string[]; confidence: number } | null {
  const answerMatch = response.match(/<final_answer>\s*([\s\S]*?)\s*<\/final_answer>/)
  if (!answerMatch) {
    return null
  }

  const followUpsMatch = response.match(/<follow_ups>\s*([\s\S]*?)\s*<\/follow_ups>/)
  const confidenceMatch = response.match(/<confidence>\s*([\d.]+)\s*<\/confidence>/)

  const followUps: string[] = []
  if (followUpsMatch) {
    const lines = followUpsMatch[1].split("\n")
    for (const line of lines) {
      const cleaned = line.replace(/^[-*]\s*/, "").trim()
      if (cleaned) {
        followUps.push(cleaned)
      }
    }
  }

  return {
    answer: answerMatch[1].trim(),
    followUps,
    confidence: confidenceMatch ? parseFloat(confidenceMatch[1]) : 0.8,
  }
}

export async function runAgent(
  config: AgentConfig,
  context: AgentContext,
  userMessage: string,
): Promise<AgentResponse> {
  const thinkingSteps: AgentThinkingStep[] = []
  const toolsUsed: string[] = []
  const maxIterations = config.maxIterations ?? MAX_ITERATIONS

  let currentPrompt = buildPrompt(config, context, userMessage)
  let iteration = 0

  while (iteration < maxIterations) {
    iteration++

    // Get LLM response
    const startTime = Date.now()
    const response = await generateCompletion(currentPrompt, {
      maxTokens: 2000,
      temperature: config.temperature ?? 0.3,
    })
    const latencyMs = Date.now() - startTime

    // Log usage
    await logAIUsage({
      organizationId: context.organizationId,
      userId: context.userId,
      contractId: context.contractId,
      requestType: `agent_${config.type}`,
      provider: "openai",
      model: "gpt-4o-mini",
      tokensIn: Math.round(currentPrompt.length / 4), // Rough estimate
      tokensOut: Math.round(response.length / 4),
      latencyMs,
      success: true,
    })

    // Check for tool calls
    const toolCalls = parseToolCalls(response)

    if (toolCalls.length > 0) {
      // Execute tools
      for (const toolCall of toolCalls) {
        const tool = config.tools.find((t) => t.name === toolCall.name)

        thinkingSteps.push({
          type: "tool_call",
          content: `Calling tool: ${toolCall.name}`,
          timestamp: new Date().toISOString(),
          toolName: toolCall.name,
          toolInput: toolCall.arguments,
        })

        if (!tool) {
          thinkingSteps.push({
            type: "tool_result",
            content: `Tool not found: ${toolCall.name}`,
            timestamp: new Date().toISOString(),
            toolName: toolCall.name,
            toolOutput: { error: "Tool not found" },
          })
          continue
        }

        try {
          const result = await tool.execute(toolCall.arguments)
          toolsUsed.push(toolCall.name)

          thinkingSteps.push({
            type: "tool_result",
            content: `Tool ${toolCall.name} returned result`,
            timestamp: new Date().toISOString(),
            toolName: toolCall.name,
            toolOutput: result,
          })

          // Add tool result to prompt for next iteration
          currentPrompt += `\n\n<tool_result name="${toolCall.name}">\n${JSON.stringify(result, null, 2)}\n</tool_result>\n\nContinue reasoning with this information. Provide your final answer if you have enough information, or call another tool if needed.`
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : "Unknown error"
          thinkingSteps.push({
            type: "tool_result",
            content: `Tool ${toolCall.name} failed: ${errorMessage}`,
            timestamp: new Date().toISOString(),
            toolName: toolCall.name,
            toolOutput: { error: errorMessage },
          })

          currentPrompt += `\n\n<tool_result name="${toolCall.name}">\n{"error": "${errorMessage}"}\n</tool_result>\n\nThe tool failed. Continue with available information or try a different approach.`
        }
      }

      continue // Go to next iteration
    }

    // Check for final answer
    const finalAnswer = parseFinalAnswer(response)

    if (finalAnswer) {
      thinkingSteps.push({
        type: "final_answer",
        content: finalAnswer.answer,
        timestamp: new Date().toISOString(),
      })

      return {
        answer: finalAnswer.answer,
        thinkingSteps,
        toolsUsed: [...new Set(toolsUsed)],
        confidence: finalAnswer.confidence,
        suggestedFollowUps: finalAnswer.followUps,
      }
    }

    // No tool calls and no final answer - add reasoning step and prompt for conclusion
    thinkingSteps.push({
      type: "reasoning",
      content: response.slice(0, 500),
      timestamp: new Date().toISOString(),
    })

    currentPrompt += `\n\n${response}\n\nPlease provide your final answer using the <final_answer> format, or call a tool if you need more information.`
  }

  // Max iterations reached
  return {
    answer:
      "I was unable to complete the analysis within the allowed steps. Please try rephrasing your question or breaking it into smaller parts.",
    thinkingSteps,
    toolsUsed: [...new Set(toolsUsed)],
    confidence: 0.3,
    suggestedFollowUps: ["Can you ask about a specific clause?", "Would you like me to focus on one aspect?"],
  }
}

