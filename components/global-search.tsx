"use client"

import { SemanticSearch } from "@/components/semantic-search"

interface GlobalSearchProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function GlobalSearch({ open, onOpenChange }: GlobalSearchProps) {
  return <SemanticSearch open={open} onOpenChange={onOpenChange} />
}
