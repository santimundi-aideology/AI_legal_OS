import { Mark } from "@tiptap/core"

export const CommentMark = Mark.create({
  name: "comment",

  addAttributes() {
    return {
      threadId: { default: null },
      resolved: { default: false },
    }
  },

  parseHTML() {
    return [{ tag: "span[data-comment]" }]
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "span",
      {
        ...HTMLAttributes,
        "data-comment": HTMLAttributes.threadId,
        class: HTMLAttributes.resolved ? "bg-muted/40" : "bg-amber-200/40 cursor-pointer",
      },
      0,
    ]
  },

  addCommands() {
    return {
      setComment:
        (threadId: string) =>
        ({ chain }) =>
          chain().setMark(this.name, { threadId, resolved: false }).run(),
      resolveComment:
        (threadId: string) =>
        ({ chain }) =>
          chain().setMark(this.name, { threadId, resolved: true }).run(),
      removeComment:
        () =>
        ({ chain }) =>
          chain().unsetMark(this.name).run(),
    }
  },
})

