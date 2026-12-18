"use client"

import { useId, useRef, useState } from "react"
import { DiamondIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  MarkdownEditor,
  type MarkdownEditorHandle,
} from "@/registry/components/markdown-editor/markdown-editor"

export type MilestoneDraft = {
  name: string
  description: string
}

type CreateMilestoneEditorProps = {
  onAdd: (draft: MilestoneDraft) => void
  onCancel: () => void
}

export function CreateMilestoneEditor({
  onAdd,
  onCancel,
}: CreateMilestoneEditorProps) {
  const nameId = useId()
  const descriptionRef = useRef<MarkdownEditorHandle>(null)
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")

  function handleAdd() {
    const trimmedName = name.trim()
    if (!trimmedName) {
      return
    }
    onAdd({ name: trimmedName, description: description.trim() })
  }

  return (
    <div
      data-slot="create-milestone-editor"
      role="group"
      aria-label="Create milestone"
      className="flex flex-col gap-3 rounded-xl border border-border/60 bg-muted/40 p-4"
    >
      <span className="text-sm font-medium">Create milestone</span>
      <div className="flex items-center gap-2">
        <DiamondIcon className="size-4 shrink-0 text-muted-foreground" />
        <Input
          id={nameId}
          name="milestone-name"
          aria-label="Milestone name"
          placeholder="Milestone name"
          autoComplete="off"
          autoFocus
          value={name}
          onChange={(event) => setName(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter") {
              return
            }
            event.preventDefault()
            if (event.ctrlKey || event.metaKey) {
              handleAdd()
              return
            }
            descriptionRef.current?.focus()
          }}
          className="h-8 border-0 bg-transparent px-0 font-medium shadow-none focus-visible:ring-0 dark:bg-transparent"
        />
      </div>
      <MarkdownEditor
        ref={descriptionRef}
        value={description}
        ariaLabel="Milestone description"
        placeholder="Add a description..."
        minHeightClassName="min-h-20"
        dragHandle={false}
        onChange={setDescription}
        onSubmitShortcut={handleAdd}
      />
      <div className="flex items-center justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="button" disabled={!name.trim()} onClick={handleAdd}>
          Add milestone
        </Button>
      </div>
    </div>
  )
}
