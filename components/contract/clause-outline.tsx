"use client"

import { cn } from "@/lib/utils"
import { FileText, Hash } from "lucide-react"

interface ClauseOutlineProps {
  content: string
  selectedSection: string | null
  onSelectSection: (section: string | null) => void
}

interface Section {
  id: string
  title: string
  level: number
}

export function ClauseOutline({ content, selectedSection, onSelectSection }: ClauseOutlineProps) {
  // Parse sections from content
  const sections: Section[] = []
  const lines = content.split("\n")

  lines.forEach((line, index) => {
    const trimmed = line.trim()
    // Match numbered sections like "1. SERVICES" or "4.1 All work product"
    const numberedMatch = trimmed.match(/^(\d+(?:\.\d+)?)\.\s+(.+)/)
    if (numberedMatch) {
      const [, number, title] = numberedMatch
      const level = number.includes(".") ? 2 : 1
      sections.push({
        id: `section-${index}`,
        title: `${number}. ${title.split(/[.!?]/)[0]}`,
        level,
      })
    }
    // Match headers in caps
    else if (trimmed === trimmed.toUpperCase() && trimmed.length > 5 && trimmed.length < 50) {
      sections.push({
        id: `section-${index}`,
        title: trimmed,
        level: 0,
      })
    }
  })

  return (
    <div className="p-4">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="h-4 w-4 text-muted-foreground" />
        <h3 className="text-sm font-medium">Document Outline</h3>
      </div>

      <nav className="space-y-1">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => onSelectSection(section.id === selectedSection ? null : section.id)}
            className={cn(
              "flex w-full items-start gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors",
              "hover:bg-accent hover:text-accent-foreground",
              selectedSection === section.id && "bg-accent text-accent-foreground",
              section.level === 0 && "font-medium",
              section.level === 1 && "pl-4",
              section.level === 2 && "pl-6 text-muted-foreground",
            )}
          >
            <Hash className="h-3 w-3 mt-1 shrink-0 opacity-50" />
            <span className="line-clamp-2">{section.title}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
