import { useState } from "react"
import { expect, fn, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { AttachmentGrid } from "@/registry/components/attachment-grid/attachment-grid"
import { ImageLightbox } from "./image-lightbox"
import type { ImageLightboxItem } from "./types"

const images: ImageLightboxItem[] = [
  {
    id: "image-1",
    src: "/avatars/person-1.webp",
    filename: "evidence-1.png",
    size: 184320,
  },
  {
    id: "image-2",
    src: "/avatars/person-2.webp",
    filename: "evidence-2.png",
    size: 245760,
  },
  {
    id: "image-3",
    src: "/avatars/person-3.webp",
    filename: "evidence-3.png",
    size: 512000,
  },
  {
    id: "image-4",
    src: "/avatars/person-4.webp",
    filename: "evidence-4.png",
    size: 1048576,
  },
  {
    id: "image-5",
    src: "/avatars/person-5.webp",
    filename: "evidence-5.png",
    size: 786432,
  },
  {
    id: "image-6",
    src: "/avatars/person-6.webp",
    filename: "evidence-6.png",
    size: 327680,
  },
]

function LightboxGallery({
  items,
  onDownload,
}: {
  items: ImageLightboxItem[]
  onDownload?: (image: ImageLightboxItem) => void
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  return (
    <div className="mx-auto w-full max-w-3xl">
      <AttachmentGrid
        attachments={items.map((item) => ({
          id: item.id,
          filename: item.filename,
          size: item.size,
          src: item.src,
        }))}
        onOpenImage={(attachment) => {
          const index = items.findIndex((item) => item.id === attachment.id)
          if (index >= 0) {
            setOpenIndex(index)
          }
        }}
        onDownload={(attachment) => {
          const image = items.find((item) => item.id === attachment.id)
          if (image) {
            onDownload?.(image)
          }
        }}
      />
      <ImageLightbox
        images={items}
        openIndex={openIndex}
        onOpenChange={(open) => {
          if (!open) {
            setOpenIndex(null)
          }
        }}
        onIndexChange={setOpenIndex}
        onDownload={onDownload}
      />
    </div>
  )
}

const meta = preview.meta({
  title: "Component/Application/Image Lightbox",
  component: ImageLightbox,
  args: {
    images,
    openIndex: null,
    onOpenChange: fn(),
    onIndexChange: fn(),
    onDownload: fn(),
  },
})

export const Lightbox = meta.story({
  render: (args) => (
    <LightboxGallery items={args.images} onDownload={args.onDownload} />
  ),
  play: async ({ canvas, userEvent }) => {
    const opener = canvas.getByRole("button", { name: "Open evidence-1.png" })
    await userEvent.click(opener)
    const dialog = canvas.getByRole("dialog")
    await expect(dialog).toBeVisible()
    await expect(dialog).toHaveTextContent("1 / 6")
    await expect(dialog).toHaveTextContent("evidence-1.png")

    await userEvent.click(
      canvas.getByRole("button", { name: "Next image" }),
    )
    await expect(canvas.getByRole("dialog")).toHaveTextContent("2 / 6")
    await expect(canvas.getByRole("dialog")).toHaveTextContent(
      "evidence-2.png",
    )

    await userEvent.keyboard("{ArrowRight}")
    await expect(canvas.getByRole("dialog")).toHaveTextContent("3 / 6")
    await expect(canvas.getByRole("dialog")).toHaveTextContent(
      "evidence-3.png",
    )

    await userEvent.keyboard("{Escape}")
    await expect(canvas.queryByRole("dialog")).toBeNull()
    await expect(opener).toHaveFocus()
  },
})

export const BrokenImage = meta.story({
  name: "Broken image",
  args: {
    images: [
      {
        id: "broken-image",
        src: "/avatars/missing-evidence.png",
        filename: "broken-evidence.png",
        size: 128000,
      },
    ],
    openIndex: 0,
  },
  play: async ({ args, canvas, userEvent }) => {
    await waitFor(() =>
      expect(canvas.getByRole("alert")).toHaveTextContent(
        "Couldn't load this image.",
      ),
    )
    const download = canvas.getByRole("button", { name: "Download" })
    await expect(download).toBeEnabled()
    await userEvent.click(download)
    await expect(args.onDownload).toHaveBeenCalledWith(args.images[0])
  },
})
