import { Extension } from "@tiptap/core"
import { Plugin, PluginKey } from "@tiptap/pm/state"

export interface TrackChange {
  id: string
  type: "insertion" | "deletion" | "modification"
  author: { id: string; name: string }
  timestamp: Date
  from: number
  to: number
  originalText?: string
  newText?: string
}

export const TrackChanges = Extension.create({
  name: "trackChanges",

  addOptions() {
    return {
      currentUser: null as null | { id: string; name: string },
      enabled: true,
      onTrackChange: (_change: TrackChange) => {},
    }
  },

  addStorage() {
    return {
      changes: [] as TrackChange[],
    }
  },

  addCommands() {
    return {
      acceptChange:
        (_changeId: string) =>
        () =>
          true,
      rejectChange:
        (_changeId: string) =>
        () =>
          true,
      acceptAllChanges:
        () =>
        () =>
          true,
      rejectAllChanges:
        () =>
        () =>
          true,
    }
  },

  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: new PluginKey("trackChanges"),
      }),
    ]
  },
})

