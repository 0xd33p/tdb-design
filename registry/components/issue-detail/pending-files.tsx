"use client"

import { PaperclipIcon, XIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

type IssueDetailPendingFilesProps = {
  files: File[]
  onRemove: (index: number) => void
}

export function IssueDetailPendingFiles({
  files,
  onRemove,
}: IssueDetailPendingFilesProps) {
  if (files.length === 0) {
    return null
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {files.map((file, index) => (
        <Badge
          key={`${file.name}-${index}`}
          variant="secondary"
          className="h-6 gap-1 pr-0.5"
        >
          <PaperclipIcon />
          {file.name}
          <Button
            type="button"
            variant="ghost"
            className="size-4"
            aria-label={`Remove ${file.name}`}
            onClick={() => onRemove(index)}
          >
            <XIcon />
          </Button>
        </Badge>
      ))}
    </div>
  )
}
