import { useId, type FormEvent } from "react"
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
import type { IssueLink } from "@/registry/components/issue-form/types"

type AddLinkDialogProps = {
  open: boolean
  issueKey: string
  url: string
  title: string
  onOpenChange: (open: boolean) => void
  onUrlChange: (value: string) => void
  onTitleChange: (value: string) => void
  onAdd: (link: IssueLink) => void
}

export function AddLinkDialog({
  open,
  issueKey,
  url,
  title,
  onOpenChange,
  onUrlChange,
  onTitleChange,
  onAdd,
}: AddLinkDialogProps) {
  const urlId = useId()
  const titleId = useId()
  const trimmedUrl = url.trim()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!trimmedUrl) {
      return
    }
    onAdd({ url: trimmedUrl, title: title.trim() })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <LinkIcon className="size-4" />
            Add link to {issueKey}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Add a link related to this issue.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid gap-2">
            <Label htmlFor={urlId}>URL</Label>
            <Input
              id={urlId}
              type="url"
              placeholder="https://..."
              autoComplete="off"
              autoFocus
              value={url}
              onChange={(event) => onUrlChange(event.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={titleId}>
              Title <span className="font-normal text-muted-foreground">(optional)</span>
            </Label>
            <Input
              id={titleId}
              placeholder="Title"
              autoComplete="off"
              value={title}
              onChange={(event) => onTitleChange(event.target.value)}
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="secondary"
              className="rounded-full"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="rounded-full"
              disabled={trimmedUrl.length === 0}
            >
              Add link
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
