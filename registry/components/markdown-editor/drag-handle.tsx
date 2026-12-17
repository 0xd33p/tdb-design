"use client"

import type { Editor } from "@tiptap/core"
import DragHandle from "@tiptap/extension-drag-handle-react"
import { GripVerticalIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export function MarkdownEditorDragHandle({
  editor,
  className,
}: {
  editor: Editor
  className?: string
}) {
  return (
    <DragHandle
      editor={editor}
      className={cn("markdown-editor-drag-handle", className)}
    >
      <GripVerticalIcon aria-label="Drag to reorder" />
    </DragHandle>
  )
}
