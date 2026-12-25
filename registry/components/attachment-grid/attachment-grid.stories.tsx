import { useState } from "react"
import { expect, fn } from "storybook/test"

import preview from "../../../.storybook/preview"
import { ImageLightbox } from "@/registry/components/image-lightbox/image-lightbox"
import type { ImageLightboxItem } from "@/registry/components/image-lightbox/types"
import { AttachmentGrid } from "./attachment-grid"
import { isImageAttachment } from "./is-image-attachment"
import type { AttachmentItem, AttachmentGridProps } from "./types"

const attachments: AttachmentItem[] = [
  {
    id: "image-1",
    filename: "evidence-1.png",
    size: 184320,
    src: "/avatars/person-1.webp",
    contentType: "image/png",
  },
  {
    id: "image-2",
    filename: "evidence-2.png",
    size: 245760,
    src: "/avatars/person-2.webp",
    contentType: "image/png",
  },
  {
    id: "image-3",
    filename: "photo-3.JPG",
    size: 512000,
    src: "/avatars/person-3.webp",
    contentType: "image/jpeg",
  },
  {
    id: "image-4",
    filename: "animation.gif",
    size: 1048576,
    src: "/avatars/person-4.webp",
    contentType: "image/gif",
  },
  {
    id: "image-5",
    filename: "capture.webp",
    size: 786432,
    src: "/avatars/person-5.webp",
    contentType: "image/webp",
  },
  {
    id: "image-6",
    filename: "photo-6.jpeg",
    size: 327680,
    src: "/avatars/person-6.webp",
    contentType: "image/jpeg",
  },
  {
    id: "file-pdf",
    filename: "guidelines.pdf",
    size: 524288,
    contentType: "application/pdf",
  },
  {
    id: "file-log",
    filename: "build.log",
    size: 18432,
    contentType: "text/plain",
  },
  {
    id: "file-svg",
    filename: "diagram.svg",
    size: 9216,
    src: "/avatars/person-7.webp",
    contentType: "image/svg+xml",
  },
]

function GridWithLightbox({
  attachments: items,
  onOpenImage,
  onDownload,
  onDelete,
}: AttachmentGridProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const images: ImageLightboxItem[] = items
    .filter((item) => isImageAttachment(item) && item.src)
    .map((item) => ({
      id: item.id,
      src: item.src ?? "",
      filename: item.filename,
      size: item.size ?? 0,
    }))
  return (
    <div className="mx-auto w-full max-w-3xl">
      <AttachmentGrid
        attachments={items}
        onOpenImage={(attachment) => {
          onOpenImage?.(attachment)
          const index = images.findIndex((item) => item.id === attachment.id)
          if (index >= 0) {
            setOpenIndex(index)
          }
        }}
        onDownload={onDownload}
        onDelete={onDelete}
      />
      <ImageLightbox
        images={images}
        openIndex={openIndex}
        onOpenChange={(open) => {
          if (!open) {
            setOpenIndex(null)
          }
        }}
        onIndexChange={setOpenIndex}
        onDownload={(image) =>
          onDownload?.({
            id: image.id,
            filename: image.filename,
            size: image.size,
            src: image.src,
          })
        }
      />
    </div>
  )
}

const meta = preview.meta({
  title: "Component/Application/Attachment Grid",
  component: AttachmentGrid,
  args: {
    attachments,
    onOpenImage: fn(),
    onDownload: fn(),
    onDelete: fn(),
  },
})

export const Gallery = meta.story({
  render: (args) => <GridWithLightbox {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    expect(
      canvas.getAllByRole("button", { name: /^Open / }),
    ).toHaveLength(6)
    await expect(
      canvas.queryByRole("button", { name: "Open diagram.svg" }),
    ).toBeNull()
    await expect(canvas.getByText("diagram.svg")).toBeVisible()
    await expect(canvas.getByText("guidelines.pdf")).toBeVisible()
    await expect(canvas.getByText("build.log")).toBeVisible()
    await expect(canvas.getByText("512 KB")).toBeVisible()

    await userEvent.click(canvas.getByText("diagram.svg"))
    await expect(canvas.queryByRole("dialog")).toBeNull()
    await expect(args.onOpenImage).not.toHaveBeenCalled()

    await userEvent.click(
      canvas.getByRole("button", { name: "Open evidence-1.png" }),
    )
    await expect(canvas.getByRole("dialog")).toHaveTextContent("1 / 6")
    await expect(args.onOpenImage).toHaveBeenCalledWith(
      expect.objectContaining({ id: "image-1" }),
    )

    await userEvent.keyboard("{Escape}")
    await expect(canvas.queryByRole("dialog")).toBeNull()

    await userEvent.click(
      canvas.getByRole("button", { name: "Download guidelines.pdf" }),
    )
    await expect(args.onDownload).toHaveBeenCalledWith(
      expect.objectContaining({ id: "file-pdf" }),
    )
    await userEvent.click(
      canvas.getByRole("button", { name: "Delete guidelines.pdf" }),
    )
    await expect(args.onDelete).toHaveBeenCalledWith(
      expect.objectContaining({ id: "file-pdf" }),
    )
  },
})

export const WithoutDelete = meta.story({
  name: "Without delete callback",
  args: {
    onDelete: undefined,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.queryByRole("button", { name: /^Delete / }),
    ).toBeNull()
    await expect(
      canvas.getByRole("button", { name: "Download guidelines.pdf" }),
    ).toBeVisible()
  },
})
