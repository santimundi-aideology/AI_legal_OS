"use client"

import { useCallback } from "react"
import { Mention, MentionsInput } from "react-mentions"

import { createClient } from "@/lib/supabase/client"
import { users } from "@/lib/mock-data"

interface MentionsTextareaProps {
  value: string
  onChange: (value: string, mentions: string[]) => void
  placeholder?: string
}

export function MentionsTextarea({ value, onChange, placeholder }: MentionsTextareaProps) {
  const supabase = createClient()

  const fetchUsers = useCallback(
    async (query: string, callback: (data: { id: string; display: string }[]) => void) => {
      if (!supabase) {
        const normalized = query.trim().toLowerCase()
        const matches = users
          .filter((user) => user.name.toLowerCase().includes(normalized))
          .slice(0, 5)
          .map((user) => ({ id: user.id, display: user.name }))
        callback(matches)
        return
      }

      const { data } = await supabase
        .from("profiles")
        .select("id, name, email")
        .ilike("name", `%${query}%`)
        .limit(5)

      callback(data?.map((user) => ({ id: user.id, display: user.name })) || [])
    },
    [supabase],
  )

  const handleChange = (
    _event: unknown,
    newValue: string,
    _newPlainTextValue: string,
    mentions: { id: string }[],
  ) => {
    const userIds = mentions.map((mention) => mention.id)
    onChange(newValue ?? "", userIds)
  }

  return (
    <MentionsInput
      value={value ?? ""}
      onChange={handleChange}
      placeholder={placeholder}
      className="mentions-input"
      allowSuggestionsAboveCursor
    >
      <Mention
        trigger="@"
        data={fetchUsers}
        className="mention"
        displayTransform={(id, display) => `@${display}`}
      />
    </MentionsInput>
  )
}

