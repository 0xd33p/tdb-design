import preview from "../../../.storybook/preview"
import { expect, waitFor } from "storybook/test"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./resizable"

const meta = preview.meta({
  component: ResizablePanelGroup,
  parameters: { layout: "centered" },
})

export const Horizontal = meta.story({
  render: () => (
    <div className="h-64 w-[36rem] max-w-full overflow-hidden rounded-xl border">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize="25%" minSize="15%">
          <div className="flex h-full flex-col gap-1 p-4">
            <p className="text-sm font-medium">Files</p>
            <p className="text-xs text-muted-foreground">src/components/ui</p>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize files panel" />
        <ResizablePanel defaultSize="50%" minSize="30%">
          <div className="flex h-full flex-col gap-1 p-4">
            <p className="text-sm font-medium">Editor</p>
            <p className="font-mono text-xs text-muted-foreground">
              format-currency.ts
            </p>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize inspector panel" />
        <ResizablePanel defaultSize="25%" minSize="15%">
          <div className="flex h-full flex-col gap-1 p-4">
            <p className="text-sm font-medium">Inspector</p>
            <p className="text-xs text-muted-foreground">No selection</p>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const handle = canvas.getByRole("separator", {
      name: "Resize files panel",
    })
    const before = handle.getAttribute("aria-valuenow")

    handle.focus()
    await userEvent.keyboard("{ArrowRight}")

    await waitFor(() =>
      expect(handle.getAttribute("aria-valuenow")).not.toBe(before),
    )
    expect(canvas.getByText("Editor")).toBeVisible()
  },
})

export const Vertical = meta.story({
  render: () => (
    <div className="h-80 w-[36rem] max-w-full overflow-hidden rounded-xl border">
      <ResizablePanelGroup orientation="vertical">
        <ResizablePanel defaultSize="65%" minSize="30%">
          <div className="flex h-full flex-col gap-2 p-4">
            <p className="text-sm font-medium">Preview</p>
            <div className="flex-1 rounded-lg bg-muted" />
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize preview panel" />
        <ResizablePanel defaultSize="35%" minSize="20%">
          <div className="flex h-full flex-col gap-1 p-4">
            <p className="text-sm font-medium">Console</p>
            <p className="font-mono text-xs text-muted-foreground">
              Build completed in 1.8s
            </p>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const handle = canvas.getByRole("separator", {
      name: "Resize preview panel",
    })
    const before = handle.getAttribute("aria-valuenow")

    handle.focus()
    await userEvent.keyboard("{ArrowDown}")

    await waitFor(() =>
      expect(handle.getAttribute("aria-valuenow")).not.toBe(before),
    )
    expect(canvas.getByText("Console")).toBeVisible()
  },
})
