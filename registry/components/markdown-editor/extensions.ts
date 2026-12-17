import StarterKit from "@tiptap/starter-kit"
import { Markdown } from "@tiptap/markdown"
import Image from "@tiptap/extension-image"
import Highlight from "@tiptap/extension-highlight"
import { TaskItem, TaskList } from "@tiptap/extension-list"
import { TableKit } from "@tiptap/extension-table"
import { Callout } from "./callout"
import {
  CollapsibleSection,
  CollapsibleTitle,
} from "./collapsible-section"
import { MermaidCodeBlock, MermaidDetection } from "./mermaid/extension"
import { SlashCommand } from "./slash/slash-command"

type MarkdownExtensionHandlers = {
  onOpenMedia?: () => void
  onOpenFiles?: () => void
}

export function createMarkdownExtensions({
  onOpenMedia,
  onOpenFiles,
}: MarkdownExtensionHandlers) {
  return [
    StarterKit.configure({
      heading: { levels: [1, 2, 3] },
      codeBlock: false,
      link: {
        openOnClick: false,
        autolink: true,
        HTMLAttributes: {
          rel: "noopener noreferrer",
          target: "_blank",
        },
      },
    }),
    Markdown.configure({
      indentation: { style: "space", size: 2 },
    }),
    TaskList,
    TaskItem.configure({ nested: true }),
    Highlight,
    Image,
    TableKit.configure({
      table: { resizable: false, allowTableNodeSelection: true },
    }),
    Callout,
    CollapsibleSection,
    CollapsibleTitle,
    MermaidCodeBlock,
    MermaidDetection,
    SlashCommand.configure({ onOpenMedia, onOpenFiles }),
  ]
}
