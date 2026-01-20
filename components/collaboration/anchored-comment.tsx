"use client"

interface AnchoredCommentProps {
  text: string
  onClick?: () => void
}

export function AnchoredComment({ text, onClick }: AnchoredCommentProps) {
  return (
    <button onClick={onClick} className="rounded-md border bg-muted/40 px-2 py-1 text-xs">
      {text}
    </button>
  )
}

