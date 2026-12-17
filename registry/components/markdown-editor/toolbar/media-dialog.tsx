import { useId, useState, type FormEvent } from "react"
import { ImageIcon } from "lucide-react"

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

type MediaDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onInsert: (media: { url: string; alt: string }) => void
}

export function MediaDialog({
  open,
  onOpenChange,
  onInsert,
}: MediaDialogProps) {
  const urlId = useId()
  const altId = useId()
  const [url, setUrl] = useState("")
  const [alt, setAlt] = useState("")
  const trimmedUrl = url.trim()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!trimmedUrl) {
      return
    }
    onInsert({ url: trimmedUrl, alt: alt.trim() })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ImageIcon className="size-4" />
            Insert media
          </DialogTitle>
          <DialogDescription>
            Add an image from a URL to the editor.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid gap-2">
            <Label htmlFor={urlId}>Media URL</Label>
            <Input
              id={urlId}
              type="url"
              placeholder="https://..."
              autoComplete="off"
              autoFocus
              value={url}
              onChange={(event) => setUrl(event.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={altId}>
              Alt text{" "}
              <span className="font-normal text-muted-foreground">
                (optional)
              </span>
            </Label>
            <Input
              id={altId}
              placeholder="Describe the image"
              autoComplete="off"
              value={alt}
              onChange={(event) => setAlt(event.target.value)}
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="secondary"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={trimmedUrl.length === 0}>
              Insert image
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
