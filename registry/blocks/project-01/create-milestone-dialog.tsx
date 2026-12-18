"use client"

import { useId, useState, type FormEvent } from "react"
import { DiamondIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { MarkdownEditor } from "@/registry/components/markdown-editor/markdown-editor"

export type MilestoneDraft = {
  name: string
  description: string
}

type CreateMilestoneDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAdd: (draft: MilestoneDraft) => void
}

export function CreateMilestoneDialog({
  open,
  onOpenChange,
  onAdd,
}: CreateMilestoneDialogProps) {
  const nameId = useId()
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")

  function reset() {
    setName("")
    setDescription("")
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      reset()
    }
    onOpenChange(nextOpen)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) {
      return
    }
    onAdd({ name: trimmedName, description: description.trim() })
    reset()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent showCloseButton={false} className="gap-0 p-0 sm:max-w-xl">
        <form onSubmit={handleSubmit} className="flex flex-col">
          <div className="flex flex-col gap-3 px-5 pt-5 pb-4">
            <DialogHeader>
              <DialogTitle>Create milestone</DialogTitle>
              <DialogDescription className="sr-only">
                Add a milestone with a name and optional description.
              </DialogDescription>
            </DialogHeader>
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
                className="h-8 border-0 bg-transparent px-0 font-medium shadow-none focus-visible:ring-0 dark:bg-transparent"
              />
            </div>
            <MarkdownEditor
              value={description}
              ariaLabel="Milestone description"
              placeholder="Add a description..."
              minHeightClassName="min-h-20"
              dragHandle={false}
              onChange={setDescription}
            />
          </div>
          <DialogFooter className="m-0 flex-row justify-end gap-2 border-t border-border px-5 py-3">
            <Button
              type="button"
              variant="ghost"
              onClick={() => handleOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={!name.trim()}>
              Add milestone
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
