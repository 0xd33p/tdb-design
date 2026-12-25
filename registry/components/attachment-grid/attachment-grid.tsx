"use client"

import { DownloadIcon, FileTextIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { isImageAttachment } from "./is-image-attachment"
import type { AttachmentGridProps, AttachmentItem } from "./types"

function formatFileSize(size?: number) {
  if (size === undefined || !Number.isFinite(size) || size <= 0) {
    return ""
  }
  if (size < 1024) {
    return `${Math.round(size)} B`
  }
  const kilobytes = size / 1024
  if (kilobytes < 1024) {
    const value = kilobytes >= 10 ? Math.round(kilobytes) : Number(kilobytes.toFixed(1))
    return `${value} KB`
  }
  const megabytes = kilobytes / 1024
  const value = megabytes >= 10 ? Math.round(megabytes) : Number(megabytes.toFixed(1))
  return `${value} MB`
}

function AttachmentActions({
  attachment,
  onDownload,
  onDelete,
}: {
  attachment: AttachmentItem
  onDownload?: (attachment: AttachmentItem) => void
  onDelete?: (attachment: AttachmentItem) => void
}) {
  if (!onDownload && !onDelete) {
    return null
  }
  return (
    <>
      {onDownload ? (
        <Button
          type="button"
          variant="secondary"
          aria-label={`Download ${attachment.filename}`}
          onClick={() => onDownload(attachment)}
        >
          <DownloadIcon />
        </Button>
      ) : null}
      {onDelete ? (
        <Button
          type="button"
          variant="secondary"
          aria-label={`Delete ${attachment.filename}`}
          onClick={() => onDelete(attachment)}
        >
          <XIcon />
        </Button>
      ) : null}
    </>
  )
}

function ImageAttachmentCell({
  attachment,
  onOpenImage,
  onDownload,
  onDelete,
}: {
  attachment: AttachmentItem
  onOpenImage?: (attachment: AttachmentItem) => void
  onDownload?: (attachment: AttachmentItem) => void
  onDelete?: (attachment: AttachmentItem) => void
}) {
  const src = attachment.src ?? ""
  return (
    <div className="group relative overflow-hidden rounded-lg border border-border bg-muted/40">
      {onOpenImage ? (
        <button
          type="button"
          aria-label={`Open ${attachment.filename}`}
          onClick={() => onOpenImage(attachment)}
          className="block aspect-square w-full overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          <img
            src={src}
            alt={attachment.filename}
            loading="lazy"
            className="size-full object-cover transition-transform duration-200 group-hover:scale-105"
          />
        </button>
      ) : (
        <div className="aspect-square w-full overflow-hidden">
          <img
            src={src}
            alt={attachment.filename}
            loading="lazy"
            className="size-full object-cover"
          />
        </div>
      )}
      <div className="absolute top-1 right-1 flex items-center gap-1">
        <AttachmentActions
          attachment={attachment}
          onDownload={onDownload}
          onDelete={onDelete}
        />
      </div>
    </div>
  )
}

function FileAttachmentCard({
  attachment,
  onDownload,
  onDelete,
}: {
  attachment: AttachmentItem
  onDownload?: (attachment: AttachmentItem) => void
  onDelete?: (attachment: AttachmentItem) => void
}) {
  const sizeLabel = formatFileSize(attachment.size)
  return (
    <div className="flex h-full min-h-20 items-center gap-2 rounded-lg border border-border bg-card p-2 text-card-foreground">
      <span
        aria-hidden="true"
        className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground [&_svg]:size-4"
      >
        <FileTextIcon />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-medium" title={attachment.filename}>
          {attachment.filename}
        </p>
        {sizeLabel ? (
          <p className="text-[0.625rem] text-muted-foreground">{sizeLabel}</p>
        ) : null}
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <AttachmentActions
          attachment={attachment}
          onDownload={onDownload}
          onDelete={onDelete}
        />
      </div>
    </div>
  )
}

export function AttachmentGrid({
  attachments,
  onOpenImage,
  onDownload,
  onDelete,
  className,
}: AttachmentGridProps) {
  if (attachments.length === 0) {
    return null
  }
  return (
    <ul
      className={cn(
        "grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4",
        className,
      )}
    >
      {attachments.map((attachment) => {
        const showThumbnail =
          isImageAttachment(attachment) && Boolean(attachment.src)
        return (
          <li key={attachment.id} className="min-w-0">
            {showThumbnail ? (
              <ImageAttachmentCell
                attachment={attachment}
                onOpenImage={onOpenImage}
                onDownload={onDownload}
                onDelete={onDelete}
              />
            ) : (
              <FileAttachmentCard
                attachment={attachment}
                onDownload={onDownload}
                onDelete={onDelete}
              />
            )}
          </li>
        )
      })}
    </ul>
  )
}
