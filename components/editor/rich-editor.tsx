"use client"

import { useMemo } from "react"
import { EditorContent, useEditor } from "@tiptap/react"

import { EditorToolbar } from "@/components/editor/editor-toolbar"
import { defaultExtensions } from "@/lib/editor/extensions"

interface RichEditorProps {
  content: string
  onChange?: (html: string) => void
  readOnly?: boolean
}

export function RichEditor({ content, onChange, readOnly = false }: RichEditorProps) {
  const extensions = useMemo(() => defaultExtensions, [])

  const editor = useEditor({
    extensions,
    content,
    editable: !readOnly,
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML())
    },
  })

  return (
    <div className="flex h-full min-h-0 flex-col">
      {!readOnly && <EditorToolbar editor={editor} />}
      <div className="flex-1 min-h-0 overflow-auto bg-card">
        <EditorContent
          editor={editor}
          className="prose prose-sm dark:prose-invert max-w-none p-6"
        />
      </div>
    </div>
  )
}

