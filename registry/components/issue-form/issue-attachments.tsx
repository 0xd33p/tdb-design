import { useRef, type ChangeEvent } from "react"
import { PaperclipIcon, XIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

type IssueAttachmentsProps = {
  attachments: File[]
  createMore: boolean
  createMoreId: string
  submitDisabled: boolean
  onFilesChange: (files: File[]) => void
  onRemoveAttachment: (index: number) => void
  onCreateMoreChange: (value: boolean) => void
}

export function IssueAttachments({
  attachments,
  createMore,
  createMoreId,
  submitDisabled,
  onFilesChange,
  onRemoveAttachment,
  onCreateMoreChange,
}: IssueAttachmentsProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleFilesChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? [])
    if (files.length > 0) {
      onFilesChange(files)
    }
    event.target.value = ""
  }

  return (
    <>
      {attachments.length > 0 ? (
        <div className="flex flex-wrap gap-2 px-5 pb-3">
          {attachments.map((file, index) => (
            <Badge
              key={`${file.name}-${file.lastModified}-${index}`}
              variant="secondary"
              className="h-6 gap-1 pr-0.5"
            >
              <PaperclipIcon />
              {file.name}
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                className="size-4"
                aria-label={`Remove ${file.name}`}
                onClick={() => onRemoveAttachment(index)}
              >
                <XIcon />
              </Button>
            </Badge>
          ))}
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-3 px-5 pt-2 pb-5">
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="sr-only"
            aria-label="Attachments"
            onChange={handleFilesChange}
          />
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Attach files"
            onClick={() => fileInputRef.current?.click()}
          >
            <PaperclipIcon />
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Switch
              id={createMoreId}
              checked={createMore}
              onCheckedChange={onCreateMoreChange}
            />
            <Label htmlFor={createMoreId}>Create more</Label>
          </div>
          <Button type="submit" disabled={submitDisabled}>
            Create Issue
          </Button>
        </div>
      </div>
    </>
  )
}
