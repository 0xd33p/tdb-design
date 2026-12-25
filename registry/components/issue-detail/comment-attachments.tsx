"use client"

import { AttachmentGrid } from "@/registry/components/attachment-grid/attachment-grid"
import type { IssueDetailAttachment } from "./types"

type IssueDetailCommentAttachmentsProps = {
  commentId: string
  attachments: Array<string | IssueDetailAttachment>
  onOpenAttachment?: (id: string) => void
}

export function IssueDetailCommentAttachments({
  commentId,
  attachments,
  onOpenAttachment,
}: IssueDetailCommentAttachmentsProps) {
  const items = attachments.map(
    (attachment, index): IssueDetailAttachment =>
      typeof attachment === "string"
        ? {
            id: `${commentId}-attachment-${index}`,
            filename: attachment,
          }
        : attachment,
  )
  if (!onOpenAttachment) {
    return (
      <p className="text-xs text-muted-foreground">
        {items.map((attachment) => attachment.filename).join(", ")}
      </p>
    )
  }
  return (
    <AttachmentGrid
      attachments={items}
      onOpenImage={(attachment) => onOpenAttachment(attachment.id)}
      className="mt-1"
    />
  )
}
