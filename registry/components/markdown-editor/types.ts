import type { Ref } from "react"

export type MarkdownEditorHandle = {
  focus: () => void
  setMarkdown: (markdown: string) => void
  getMarkdown: () => string
}

export type MarkdownEditorProps = {
  value?: string
  onChange?: (markdown: string) => void
  placeholder?: string
  ariaLabel?: string
  className?: string
  minHeightClassName?: string
  editable?: boolean
  dragHandle?: boolean
  onAttachFiles?: (files: File[]) => void
  onSubmitShortcut?: () => void
  ref?: Ref<MarkdownEditorHandle>
}
