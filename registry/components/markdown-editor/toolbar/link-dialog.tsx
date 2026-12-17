import { useId, useState, type FormEvent } from "react"
import type { Editor } from "@tiptap/core"
import { LinkIcon } from "lucide-react"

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
import { Label } from "@/components/ui/label"

type LinkDialogProps = {
  open: boolean
  editor: Editor
  onOpenChange: (open: boolean) => void
}

export function LinkDialog({ open, editor, onOpenChange }: LinkDialogProps) {
  const inputId = useId()
  const existingHref = String(editor.getAttributes("link").href ?? "")
  const [url, setUrl] = useState(existingHref)
  const trimmedUrl = url.trim()
  const hasLink = editor.isActive("link")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!trimmedUrl) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run()
    } else {
      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .setLink({ href: trimmedUrl })
        .run()
    }
    onOpenChange(false)
  }

  function removeLink() {
    editor.chain().focus().extendMarkRange("link").unsetLink().run()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <LinkIcon className="size-4" />
            {hasLink ? "Edit link" : "Add link"}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Link the selected text to a URL.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid gap-2">
            <Label htmlFor={inputId}>URL</Label>
            <Input
              id={inputId}
              type="url"
              placeholder="https://..."
              autoComplete="off"
              autoFocus
              value={url}
              onChange={(event) => setUrl(event.target.value)}
            />
          </div>
          <DialogFooter>
            {hasLink ? (
              <Button
                type="button"
                variant="ghost"
                className="mr-auto"
                onClick={removeLink}
              >
                Remove link
              </Button>
            ) : null}
            <Button
              type="button"
              variant="secondary"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={!hasLink && trimmedUrl.length === 0}>
              {hasLink ? "Update link" : "Add link"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
