import OpenAI from "openai"

import { createClient } from "@/lib/supabase/server"

let cachedOpenAI: OpenAI | null = null
function getOpenAI(): OpenAI {
  if (cachedOpenAI) return cachedOpenAI
  const key = process.env.OPENAI_API_KEY
  if (!key) {
    throw new Error("OPENAI_API_KEY is not configured")
  }
  cachedOpenAI = new OpenAI({ apiKey: key })
  return cachedOpenAI
}

export async function generateEmbedding(text: string): Promise<number[]> {
  const openai = getOpenAI()
  const response = await openai.embeddings.create({
    model: "text-embedding-ada-002",
    input: text,
  })

  return response.data[0]?.embedding ?? []
}

export async function embedClause(clauseId: string) {
  const supabase = await createClient()
  const { data: clause, error } = await supabase
    .from("clauses")
    .select("text, clause_type, jurisdiction")
    .eq("id", clauseId)
    .single()

  if (error || !clause) {
    throw new Error(error?.message || "Clause not found")
  }

  const textToEmbed = `${clause.clause_type} | ${clause.jurisdiction} | ${clause.text}`
  const embedding = await generateEmbedding(textToEmbed)

  const { error: updateError } = await supabase.from("clauses").update({ embedding }).eq("id", clauseId)

  if (updateError) {
    throw new Error(updateError.message)
  }
}

export async function embedAllClauses() {
  const supabase = await createClient()
  const { data: clauses, error } = await supabase.from("clauses").select("id").is("embedding", null)

  if (error) {
    throw new Error(error.message)
  }

  for (const clause of clauses ?? []) {
    await embedClause(clause.id)
  }
}

