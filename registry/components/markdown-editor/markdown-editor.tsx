"use client"

import {
  useId,
  useImperativeHandle,
  useState,
  type ChangeEvent,
} from "react"
import { EditorContent, useEditor, useEditorState } from "@tiptap/react"
import { BubbleMenu } from "@tiptap/react/menus"

import { ContextMenu, ContextMenuTrigger } from "@/components/ui/context-menu"
import { cn } from "@/lib/utils"
import { MarkdownEditorDragHandle } from "./drag-handle"
import { createMarkdownExtensions } from "./extensions"
import { prepareTableSelection } from "./table/table-actions"
import { TableContextMenu } from "./table/table-context-menu"
import { useTableRowDrag } from "./table/row-drag/use-table-row-drag"
import { BubbleToolbar } from "./toolbar/bubble-toolbar"
import { MediaDialog } from "./toolbar/media-dialog"
import type { MarkdownEditorProps } from "./types"
import "./markdown-editor.css"
import "./mermaid/code-block.css"
import "./mermaid/theme/tokens.css"
import "./mermaid/theme/graphs.css"
import "./mermaid/theme/charts.css"
import "./mermaid/theme/mindmap.css"

export type {
  MarkdownEditorHandle,
  MarkdownEditorProps,
} from "./types"

export function MarkdownEditor({
  value = "",
  onChange,
  placeholder = "Type / for commands...",
  ariaLabel = "Editor",
  className,
  minHeightClassName = "min-h-28",
  editable = true,
  dragHandle = true,
  onAttachFiles,
  onSubmitShortcut,
  ref,
}: MarkdownEditorProps) {
  const [mediaOpen, setMediaOpen] = useState(false)
  const fileInputId = useId()
  const [extensions] = useState(() =>
    createMarkdownExtensions({
      onOpenMedia: () => setMediaOpen(true),
      onOpenFiles: () => document.getElementById(fileInputId)?.click(),
    }),
  )
  const editor = useEditor({
    extensions,
    content: value,
    contentType: "markdown",
    editable,
    editorProps: {
      attributes: {
        role: "textbox",
        "aria-label": ariaLabel,
        "aria-multiline": "true",
        class: cn("markdown-editor-prose focus:outline-none", minHeightClassName),
      },
    },
    onUpdate: ({ editor }) => {
      onChange?.(editor.getMarkdown().trim())
    },
  })
  const editorState = useEditorState({
    editor,
    selector: ({ editor }) => ({
      isEmpty: editor.isEmpty,
    }),
  })
  const tableRowDrag = useTableRowDrag(
    editor,
    dragHandle && editor.isEditable,
  )

  useImperativeHandle(
    ref,
    () => ({
      focus: () => {
        editor.view.focus()
        editor.commands.focus()
      },
      setMarkdown: (markdown: string) => {
        editor.commands.setContent(markdown, { contentType: "markdown" })
      },
      getMarkdown: () => editor.getMarkdown().trim(),
    }),
    [editor],
  )

  function handleFilesChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? [])
    if (files.length > 0) {
      onAttachFiles?.(files)
    }
    event.target.value = ""
  }

  return (
    <div
      data-slot="markdown-editor"
      className={cn("markdown-editor relative", className)}
      onKeyDown={(event) => {
        if (
          event.key === "Enter" &&
          (event.ctrlKey || event.metaKey) &&
          onSubmitShortcut
        ) {
          event.preventDefault()
          onSubmitShortcut()
        }
      }}
    >
      <ContextMenu>
        <div
          className="relative"
          ref={tableRowDrag.wrapperRef}
          {...tableRowDrag.handlers}
        >
          <ContextMenuTrigger render={<div />}>
            <div
              onContextMenu={(event) => {
                if (
                  !(event.target instanceof Element) ||
                  !event.target.closest("table")
                ) {
                  event.stopPropagation()
                  return
                }
                prepareTableSelection(editor, event.clientX, event.clientY)
              }}
            >
              <EditorContent
                editor={editor}
                data-slot="markdown-editor-content"
                className="markdown-editor-content"
              />
            </div>
          </ContextMenuTrigger>
          {editorState.isEmpty && editor.isEditable ? (
            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center gap-1.5 text-sm leading-[1.65] text-muted-foreground">
              {placeholder.includes("/") ? (
                <>
                  <span>{placeholder.split("/")[0].trim()}</span>
                  <kbd className="inline-flex h-4 min-w-4 items-center justify-center rounded border border-border bg-muted px-1 text-[0.625rem] leading-none text-muted-foreground">
                    /
                  </kbd>
                  <span>
                    {placeholder.split("/").slice(1).join("/").trim()}
                  </span>
                </>
              ) : (
                <span>{placeholder}</span>
              )}
            </div>
          ) : null}
          <BubbleMenu
            editor={editor}
            className="z-50"
            updateDelay={0}
            shouldShow={({ editor: current, from, to }) =>
              current.isEditable &&
              from !== to &&
              !current.isActive("codeBlock")
            }
            options={{ placement: "top", offset: 8 }}
          >
            <BubbleToolbar editor={editor} />
          </BubbleMenu>
          {dragHandle && editor.isEditable ? (
            <MarkdownEditorDragHandle
              editor={editor}
              className={editorState.isEmpty ? "is-empty" : undefined}
            />
          ) : null}
          {tableRowDrag.overlay}
        </div>
        <TableContextMenu editor={editor} />
      </ContextMenu>
      <input
        id={fileInputId}
        type="file"
        multiple
        className="sr-only"
        aria-label="Editor attachments"
        onChange={handleFilesChange}
      />
      {mediaOpen ? (
        <MediaDialog
          open
          onOpenChange={(open) => {
            if (!open) {
              setMediaOpen(false)
            }
          }}
          onInsert={({ url, alt }) => {
            editor.chain().focus().setImage({ src: url, alt }).run()
            setMediaOpen(false)
          }}
        />
      ) : null}
    </div>
  )
}
