import type { Editor, Range } from "@tiptap/core"
import type { LucideIcon } from "lucide-react"
import {
  ChevronsRightIcon,
  CodeXmlIcon,
  Heading1Icon,
  Heading2Icon,
  Heading3Icon,
  ImageIcon,
  LightbulbIcon,
  ListChecksIcon,
  ListIcon,
  ListOrderedIcon,
  MinusIcon,
  PaperclipIcon,
  QuoteIcon,
  TableIcon,
} from "lucide-react"

export type SlashItemGroup = "headings" | "lists" | "files" | "blocks"

export type SlashItem = {
  id: string
  title: string
  group: SlashItemGroup
  shortcut?: string
  icon: LucideIcon
  keywords: string[]
}

export const slashGroupOrder: SlashItemGroup[] = [
  "headings",
  "lists",
  "files",
  "blocks",
]

export const slashItems: SlashItem[] = [
  {
    id: "heading-1",
    title: "Heading 1",
    group: "headings",
    shortcut: "#",
    icon: Heading1Icon,
    keywords: ["h1", "title", "heading"],
  },
  {
    id: "heading-2",
    title: "Heading 2",
    group: "headings",
    shortcut: "##",
    icon: Heading2Icon,
    keywords: ["h2", "subtitle", "heading"],
  },
  {
    id: "heading-3",
    title: "Heading 3",
    group: "headings",
    shortcut: "###",
    icon: Heading3Icon,
    keywords: ["h3", "heading"],
  },
  {
    id: "bullet-list",
    title: "Bulleted list",
    group: "lists",
    shortcut: "-",
    icon: ListIcon,
    keywords: ["bullet", "unordered", "list"],
  },
  {
    id: "numbered-list",
    title: "Numbered list",
    group: "lists",
    shortcut: "1.",
    icon: ListOrderedIcon,
    keywords: ["ordered", "number", "list"],
  },
  {
    id: "checklist",
    title: "Checklist",
    group: "lists",
    shortcut: "[]",
    icon: ListChecksIcon,
    keywords: ["task", "todo", "checkbox", "checklist"],
  },
  {
    id: "media",
    title: "Insert media...",
    group: "files",
    icon: ImageIcon,
    keywords: ["image", "picture", "media", "photo"],
  },
  {
    id: "attach",
    title: "Attach files...",
    group: "files",
    icon: PaperclipIcon,
    keywords: ["file", "upload", "attachment", "attach"],
  },
  {
    id: "blockquote",
    title: "Blockquote",
    group: "blocks",
    shortcut: ">",
    icon: QuoteIcon,
    keywords: ["quote", "blockquote"],
  },
  {
    id: "callout",
    title: "Callout",
    group: "blocks",
    shortcut: "!!",
    icon: LightbulbIcon,
    keywords: ["note", "info", "tip", "callout"],
  },
  {
    id: "collapsible",
    title: "Collapsible section",
    group: "blocks",
    shortcut: ">>>",
    icon: ChevronsRightIcon,
    keywords: ["details", "toggle", "collapse", "section"],
  },
  {
    id: "code-block",
    title: "Code block",
    group: "blocks",
    shortcut: "```",
    icon: CodeXmlIcon,
    keywords: ["code", "pre", "snippet"],
  },
  {
    id: "table",
    title: "Table",
    group: "blocks",
    shortcut: "|--",
    icon: TableIcon,
    keywords: ["grid", "columns", "rows", "table"],
  },
  {
    id: "divider",
    title: "Divider",
    group: "blocks",
    shortcut: "---",
    icon: MinusIcon,
    keywords: ["hr", "line", "separator", "divider"],
  },
]

export function filterSlashItems(query: string) {
  const normalized = query.trim().toLowerCase()
  if (!normalized) {
    return slashItems
  }
  return slashItems.filter((item) => {
    const haystack = [item.title, ...item.keywords].join(" ").toLowerCase()
    return haystack.includes(normalized)
  })
}

type RunSlashItemOptions = {
  editor: Editor
  range: Range
  item: SlashItem
  onOpenMedia?: () => void
  onOpenFiles?: () => void
}

export function runSlashItem({
  editor,
  range,
  item,
  onOpenMedia,
  onOpenFiles,
}: RunSlashItemOptions) {
  editor.chain().focus().deleteRange(range).run()
  switch (item.id) {
    case "heading-1":
      editor.chain().focus().setHeading({ level: 1 }).run()
      return
    case "heading-2":
      editor.chain().focus().setHeading({ level: 2 }).run()
      return
    case "heading-3":
      editor.chain().focus().setHeading({ level: 3 }).run()
      return
    case "bullet-list":
      editor.chain().focus().toggleBulletList().run()
      return
    case "numbered-list":
      editor.chain().focus().toggleOrderedList().run()
      return
    case "checklist":
      editor.chain().focus().toggleTaskList().run()
      return
    case "media":
      onOpenMedia?.()
      return
    case "attach":
      onOpenFiles?.()
      return
    case "blockquote":
      editor.chain().focus().toggleBlockquote().run()
      return
    case "callout":
      editor.chain().focus().setCallout().run()
      return
    case "collapsible":
      editor.chain().focus().setCollapsibleSection().run()
      return
    case "code-block":
      editor.chain().focus().toggleCodeBlock().run()
      return
    case "table":
      editor
        .chain()
        .focus()
        .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
        .run()
      return
    case "divider":
      editor.chain().focus().setHorizontalRule().run()
      return
  }
}
