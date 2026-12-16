import preview from "../../../.storybook/preview"
import {
  CircleAlertIcon,
  DownloadIcon,
  FileTextIcon,
  ImageIcon,
  PaperclipIcon,
} from "lucide-react"
import { expect, fn } from "storybook/test"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "./attachment"

const imagePreview =
  "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2080%2080'%3E%3Crect%20width='80'%20height='80'%20fill='%23c7d2fe'/%3E%3Ccircle%20cx='40'%20cy='30'%20r='14'%20fill='%23eef2ff'/%3E%3Cpath%20d='M10%2072l22-26%2014%2016%2010-12%2014%2022z'%20fill='%236366f1'/%3E%3C/svg%3E"

const onPreview = fn()
const onDownload = fn()

const meta = preview.meta({
  component: Attachment,
  parameters: { layout: "centered" },
  args: {
    state: "done",
    size: "default",
    orientation: "horizontal",
  },
})

export const Default = meta.story({
  render: (args) => (
    <Attachment {...args}>
      <AttachmentMedia>
        <FileTextIcon strokeWidth={2} />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>Quarterly-report.pdf</AttachmentTitle>
        <AttachmentDescription>2.4 MB · PDF</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Download Quarterly report">
          <DownloadIcon strokeWidth={2} />
        </AttachmentAction>
      </AttachmentActions>
      <AttachmentTrigger aria-label="Preview Quarterly report" />
    </Attachment>
  ),
})

export const ImagePreview = meta.story({
  render: (args) => (
    <Attachment {...args}>
      <AttachmentMedia variant="image">
        <img src={imagePreview} alt="Mountain illustration" />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>Cover-art.png</AttachmentTitle>
        <AttachmentDescription>1440 × 900 · PNG</AttachmentDescription>
      </AttachmentContent>
      <AttachmentTrigger aria-label="Preview Cover art" />
    </Attachment>
  ),
})

export const States = meta.story({
  render: () => (
    <AttachmentGroup className="w-[34rem] px-1">
      <Attachment state="idle">
        <AttachmentMedia>
          <PaperclipIcon strokeWidth={2} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Brand-guidelines.pdf</AttachmentTitle>
          <AttachmentDescription>Waiting to upload</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="uploading">
        <AttachmentMedia>
          <ImageIcon strokeWidth={2} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Team-photo.png</AttachmentTitle>
          <AttachmentDescription>Uploading · 64%</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="processing">
        <AttachmentMedia>
          <PaperclipIcon strokeWidth={2} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Research-notes.docx</AttachmentTitle>
          <AttachmentDescription>Processing document</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="error">
        <AttachmentMedia>
          <CircleAlertIcon strokeWidth={2} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Contract-draft.pdf</AttachmentTitle>
          <AttachmentDescription>
            Upload failed · Try again
          </AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="done">
        <AttachmentMedia>
          <FileTextIcon strokeWidth={2} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Roadmap.pdf</AttachmentTitle>
          <AttachmentDescription>1.2 MB · PDF</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </AttachmentGroup>
  ),
})

export const Sizes = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Attachment size="xs">
        <AttachmentMedia>
          <FileTextIcon strokeWidth={2} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Notes.pdf</AttachmentTitle>
          <AttachmentDescription>320 KB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment size="sm">
        <AttachmentMedia>
          <FileTextIcon strokeWidth={2} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Brief.pdf</AttachmentTitle>
          <AttachmentDescription>860 KB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment size="default">
        <AttachmentMedia>
          <FileTextIcon strokeWidth={2} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Quarterly-report.pdf</AttachmentTitle>
          <AttachmentDescription>2.4 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </div>
  ),
})

export const Vertical = meta.story({
  render: () => (
    <Attachment orientation="vertical">
      <AttachmentMedia variant="image">
        <img src={imagePreview} alt="Mountain illustration" />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>Cover-art.png</AttachmentTitle>
        <AttachmentDescription>640 KB · PNG</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Download Cover art">
          <DownloadIcon strokeWidth={2} />
        </AttachmentAction>
      </AttachmentActions>
      <AttachmentTrigger aria-label="Preview Cover art" />
    </Attachment>
  ),
})

export const Interactive = meta.story({
  render: () => (
    <Attachment>
      <AttachmentMedia>
        <FileTextIcon strokeWidth={2} />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>Quarterly-report.pdf</AttachmentTitle>
        <AttachmentDescription>2.4 MB · PDF</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction
          aria-label="Download Quarterly report"
          onClick={onDownload}
        >
          <DownloadIcon strokeWidth={2} />
        </AttachmentAction>
      </AttachmentActions>
      <AttachmentTrigger
        aria-label="Preview Quarterly report"
        onClick={onPreview}
      />
    </Attachment>
  ),
  play: async ({ canvas, userEvent }) => {
    onPreview.mockClear()
    onDownload.mockClear()
    await userEvent.click(
      canvas.getByRole("button", { name: "Download Quarterly report" }),
    )
    await expect(onDownload).toHaveBeenCalledTimes(1)
    await userEvent.click(
      canvas.getByRole("button", { name: "Preview Quarterly report" }),
    )
    await expect(onPreview).toHaveBeenCalledTimes(1)
  },
})
