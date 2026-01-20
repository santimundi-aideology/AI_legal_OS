import Highlight from "@tiptap/extension-highlight"
import StarterKit from "@tiptap/starter-kit"

import { CommentMark } from "./comments-extension"
import { TrackChanges } from "./track-changes-extension"

export const defaultExtensions = [
  StarterKit,
  Highlight.configure({ multicolor: true }),
  TrackChanges,
  CommentMark,
]

