import { expect, fireEvent, fn, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { MarkdownEditor } from "./markdown-editor"

const meta = preview.meta({
  title: "Component/Application/Markdown Editor",
  component: MarkdownEditor,
  args: {
    value: "",
    onChange: fn(),
    className: "max-w-2xl rounded-xl border bg-card p-3",
  },
})

function lastMarkdown(onChange: unknown) {
  const calls = (
    onChange as {
      mock: { calls: [string][] }
    }
  ).mock.calls
  return calls[calls.length - 1]?.[0]
}

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    const placeholder = canvas.getByText("for commands...").parentElement
    await expect(canvas.getByText("for commands...")).toBeVisible()
    if (!placeholder) {
      throw new Error("Missing placeholder")
    }
    expect(parseFloat(getComputedStyle(placeholder).lineHeight)).toBeCloseTo(
      14 * 1.65,
      1,
    )
    await userEvent.click(editor)
    await userEvent.keyboard("Hello")
    await expect(editor).toHaveTextContent("Hello")
    await expect(canvas.queryByText("for commands...")).toBeNull()
    await expect(args.onChange).toHaveBeenCalledWith("Hello")
  },
})

export const SlashCommands = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    await userEvent.click(editor)
    await userEvent.keyboard("/")
    const menu = await screen.findByRole("listbox", {
      name: "Editor commands",
    })
    await expect(menu).toBeVisible()
    const headingOption = await screen.findByRole("option", {
      name: /Heading 1/,
    })
    await expect(headingOption).toBeVisible()
    await expect(
      await screen.findByRole("option", { name: /Collapsible section/ }),
    ).toBeVisible()
    await userEvent.click(headingOption)
    await userEvent.keyboard("Plan")
    await expect(
      canvas.getByRole("heading", { name: "Plan" }),
    ).toBeVisible()
    await expect(editor).not.toHaveTextContent("#")
    await waitFor(() =>
      expect(lastMarkdown(args.onChange)).toBe("# Plan"),
    )
  },
})

export const SlashKeyboardNavigation = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    await userEvent.click(editor)
    await userEvent.keyboard("/bullet")
    const option = await screen.findByRole("option", {
      name: /Bulleted list/,
    })
    await expect(option).toHaveAttribute("aria-selected", "true")
    await userEvent.keyboard("{Enter}")
    await userEvent.keyboard("Item")
    await expect(canvas.getByRole("list")).toHaveTextContent("Item")
    await expect(editor).not.toHaveTextContent("-")
    await waitFor(() =>
      expect(lastMarkdown(args.onChange)).toBe("- Item"),
    )
  },
})

export const FormattingToolbar = meta.story({
  args: {
    value: "Make this bold",
  },
  play: async ({ args, canvas, userEvent }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    await userEvent.click(editor)
    await userEvent.keyboard("{Control>}a{/Control}")
    const toolbar = await screen.findByRole("toolbar", {
      name: "Text formatting",
    })
    await expect(toolbar).toBeVisible()
    const bold = screen.getByRole("button", { name: "Bold" })
    await userEvent.click(bold)
    await expect(bold).toHaveAttribute("aria-pressed", "true")
    await expect(editor).not.toHaveTextContent("*")
    await waitFor(() =>
      expect(lastMarkdown(args.onChange)).toBe("**Make this bold**"),
    )
  },
})

export const MarkdownContent = meta.story({
  args: {
    value: `# Release notes

Some **bold** text and ==highlighted== text.

- First item
- Second item

- [ ] Open task
- [x] Done task

> Quoted note

:::callout {tone="info"}
Callout body
:::

:::details
Checklist details

Hidden section body
:::

\`\`\`ts
const ready = true
\`\`\`

| Name | Value |
| --- | --- |
| A | 1 |
`,
  },
  play: async ({ canvas }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    await expect(
      canvas.getByRole("heading", { name: "Release notes" }),
    ).toBeVisible()
    await expect(canvas.getByText("Callout body")).toBeVisible()
    await expect(canvas.getByText("Checklist details")).toBeVisible()
    await expect(canvas.getByRole("table")).toBeVisible()
    await expect(canvas.getByText("const ready = true")).toBeVisible()
    await expect(editor).not.toHaveTextContent("**")
    await expect(editor).not.toHaveTextContent(":::callout")
    await expect(editor).not.toHaveTextContent("# Release")
  },
})

export const ReadOnly = meta.story({
  args: {
    value: "Read-only issue description",
    editable: false,
  },
  play: async ({ canvas }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    await expect(editor).toHaveAttribute("contenteditable", "false")
    await expect(editor).toHaveTextContent("Read-only issue description")
    await expect(canvas.queryByText("for commands...")).toBeNull()
  },
})

async function hoverBlock(editor: HTMLElement, block: HTMLElement) {
  const rect = block.getBoundingClientRect()
  await fireEvent.mouseMove(editor, {
    clientX: rect.left + 24,
    clientY: rect.top + rect.height / 2,
  })
  return waitFor(() => {
    const handle = document.querySelector<HTMLElement>(
      ".markdown-editor-drag-handle",
    )
    if (!handle || getComputedStyle(handle).visibility === "hidden") {
      throw new Error("Drag handle is not visible")
    }
    return handle
  })
}

function dropBlock(handle: HTMLElement, target: HTMLElement, clientY: number) {
  const rect = target.getBoundingClientRect()
  const dataTransfer = new DataTransfer()
  const init = {
    bubbles: true,
    cancelable: true,
    clientX: rect.left + 24,
    clientY,
    dataTransfer,
  }
  handle.dispatchEvent(new DragEvent("dragstart", init))
  target.dispatchEvent(new DragEvent("dragover", init))
  target.dispatchEvent(new DragEvent("drop", init))
  handle.dispatchEvent(new DragEvent("dragend", init))
}

export const BlockDragHandle = meta.story({
  args: {
    value: "Alpha\n\nBeta\n\nGamma",
  },
  play: async ({ args, canvas }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    const alpha = canvas.getByText("Alpha")
    const gamma = canvas.getByText("Gamma")
    const handle = await hoverBlock(editor, gamma)
    await expect(handle).toBeVisible()
    await expect(handle).toHaveAttribute("draggable", "true")
    const handleRect = handle.getBoundingClientRect()
    const gammaRect = gamma.getBoundingClientRect()
    await expect(handleRect.right).toBeLessThanOrEqual(gammaRect.left)

    const alphaRect = alpha.getBoundingClientRect()
    dropBlock(handle, alpha, alphaRect.top + 2)
    await waitFor(() => {
      const blocks = [...editor.children].map((child) => child.textContent)
      expect(blocks).toEqual(["Alpha", "Gamma", "Beta"])
    })
    const markdown = lastMarkdown(args.onChange) ?? ""
    expect(markdown.indexOf("Gamma")).toBeGreaterThan(
      markdown.indexOf("Alpha"),
    )
    expect(markdown.indexOf("Gamma")).toBeLessThan(markdown.indexOf("Beta"))
  },
})

export const ToolbarTooltips = meta.story({
  args: {
    value: "Make this bold",
  },
  play: async ({ canvas, userEvent }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    await userEvent.click(editor)
    await userEvent.keyboard("{Control>}a{/Control}")
    await screen.findByRole("toolbar", { name: "Text formatting" })
    const labels = [
      "Text style",
      "List style",
      "Bold",
      "Italic",
      "Inline code",
      "Highlight",
      "Link",
      "More formatting",
    ]
    for (const label of labels) {
      await userEvent.hover(screen.getByRole("button", { name: label }))
      const tooltip = await screen.findByText(label)
      await waitFor(() => expect(tooltip).toBeVisible())
    }
  },
})
