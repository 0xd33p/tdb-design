export type AttachmentItem = {
  id: string
  filename: string
  size?: number
  src?: string
  contentType?: string | null
}

export type AttachmentGridProps = {
  attachments: AttachmentItem[]
  onOpenImage?: (attachment: AttachmentItem) => void
  onDownload?: (attachment: AttachmentItem) => void
  onDelete?: (attachment: AttachmentItem) => void
  className?: string
}
