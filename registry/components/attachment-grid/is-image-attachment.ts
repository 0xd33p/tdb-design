import type { AttachmentItem } from "./types"

const imageExtensions = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp"])
const imageContentTypes = new Set([
  "image/png",
  "image/jpeg",
  "image/gif",
  "image/webp",
])

export function isImageAttachment(
  attachment: Pick<AttachmentItem, "filename" | "contentType">,
) {
  const filename = attachment.filename.toLowerCase()
  const dotIndex = filename.lastIndexOf(".")
  if (dotIndex >= 0) {
    return imageExtensions.has(filename.slice(dotIndex))
  }
  return imageContentTypes.has((attachment.contentType ?? "").toLowerCase())
}
