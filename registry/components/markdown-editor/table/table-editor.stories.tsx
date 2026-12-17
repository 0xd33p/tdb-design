import { expect, fireEvent, fn, screen, waitFor } from "storybook/test"

import preview from "../../../../.storybook/preview"
import { MarkdownEditor } from "../markdown-editor"

const meta = preview.meta({
  title: "Component/Application/Markdown Editor",
  component: MarkdownEditor,
  args: {
    value: "",
    onChange: fn(),
    className: "max-w-2xl rounded-xl border bg-card p-3",
  },
})

const tableValue = `| Name | Value |
| --- | --- |
| A | 1 |
`

async function openTableMenu(element: HTMLElement) {
  const rect = element.getBoundingClientRect()
  await fireEvent.contextMenu(element, {
    clientX: rect.left + rect.width / 2,
    clientY: rect.top + rect.height / 2,
  })
  const menu = await screen.findByRole("menu")
  await waitFor(() => expect(menu).toBeVisible())
  return menu
}

export const TableContextMenu = meta.story({
  args: {
    value: tableValue,
  },
  play: async ({ canvas, userEvent }) => {
    const cell = canvas.getByRole("cell", { name: "1" })
    const menu = await openTableMenu(cell)
    await waitFor(() => expect(menu).toBeVisible())
    for (const name of [
      "Insert row above",
      "Insert row below",
      "Insert column before",
      "Insert column after",
      "Move",
      "Format",
      "Copy table",
      "Select table",
      "Delete row",
      "Delete column",
      "Remove table",
    ]) {
      await waitFor(() =>
        expect(screen.getByRole("menuitem", { name })).toBeVisible(),
      )
    }
    await userEvent.click(
      screen.getByRole("menuitem", { name: "Insert row above" }),
    )
    await waitFor(() =>
      expect(canvas.getByRole("table").querySelectorAll("tr")).toHaveLength(3),
    )
  },
})

export const TableFormatting = meta.story({
  args: {
    value: tableValue,
  },
  play: async ({ canvas, userEvent }) => {
    const cell = canvas.getByRole("cell", { name: "A" })
    await userEvent.click(cell)
    const paragraph = cell.querySelector("p")
    if (!paragraph) {
      throw new Error("Missing table cell paragraph")
    }
    const range = document.createRange()
    range.selectNodeContents(paragraph)
    const selection = window.getSelection()
    selection?.removeAllRanges()
    selection?.addRange(range)
    document.dispatchEvent(new Event("selectionchange"))
    await new Promise((resolve) => setTimeout(resolve, 50))
    const selectionRect = selection?.getRangeAt(0).getBoundingClientRect()
    await fireEvent.contextMenu(cell, {
      clientX: (selectionRect?.left ?? 0) + 1,
      clientY:
        (selectionRect?.top ?? 0) + (selectionRect?.height ?? 0) / 2,
    })
    const menu = await screen.findByRole("menu")
    await waitFor(() => expect(menu).toBeVisible())
    await userEvent.hover(screen.getByRole("menuitem", { name: "Format" }))
    const boldItem = await screen.findByRole("menuitem", { name: "Bold" })
    await waitFor(() => expect(boldItem).toBeVisible())
    await waitFor(() =>
      expect(
        screen.getByRole("menuitem", { name: "Clear formatting" }),
      ).toBeVisible(),
    )
    await fireEvent.click(boldItem)
    await waitFor(() =>
      expect(cell.querySelector("strong")?.textContent).toBe("A"),
    )

    const writeText = fn(async (_text: string) => {})
    const originalClipboard = Object.getOwnPropertyDescriptor(
      navigator,
      "clipboard",
    )
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    })
    try {
      await openTableMenu(cell)
      await userEvent.click(
        screen.getByRole("menuitem", { name: "Copy table" }),
      )
      await waitFor(() =>
        expect(writeText).toHaveBeenCalledWith(
          "| Name  | Value |\n| ----- | ----- |\n| **A** | 1     |",
        ),
      )
    } finally {
      if (originalClipboard) {
        Object.defineProperty(navigator, "clipboard", originalClipboard)
      } else {
        Reflect.deleteProperty(navigator, "clipboard")
      }
    }
  },
})

const rowsTableValue = `| Name | Value |
| --- | --- |
| A | 1 |
| B | 2 |
`

export const TableMoveAndSelect = meta.story({
  args: {
    value: rowsTableValue,
  },
  play: async ({ canvas, userEvent }) => {
    const cell = canvas.getByRole("cell", { name: "2" })
    await openTableMenu(cell)
    await userEvent.hover(
      screen.getByRole("menuitem", { name: "Move" }),
    )
    const moveRowUp = await screen.findByRole("menuitem", {
      name: "Move row up",
    })
    await waitFor(() => expect(moveRowUp).toBeVisible())
    await waitFor(() =>
      expect(
        screen.getByRole("menuitem", { name: "Move row down" }),
      ).toHaveAttribute("aria-disabled", "true"),
    )
    await expect(moveRowUp).not.toHaveAttribute("aria-disabled", "true")
    await fireEvent.click(moveRowUp)
    await waitFor(() =>
      expect(
        canvas.getByRole("table").querySelectorAll("tr")[1]?.textContent,
      ).toContain("B"),
    )
    await expect(
      canvas.getByRole("columnheader", { name: "Name" }),
    ).toBeVisible()

    await openTableMenu(canvas.getByRole("cell", { name: "B" }))
    await userEvent.click(
      screen.getByRole("menuitem", { name: "Select table" }),
    )
    await waitFor(() =>
      expect(canvas.getByRole("table").parentElement?.className).toContain(
        "ProseMirror-selectednode",
      ),
    )
  },
})

export const TableDelete = meta.story({
  args: {
    value: tableValue,
  },
  play: async ({ canvas, userEvent }) => {
    await openTableMenu(canvas.getByRole("cell", { name: "1" }))
    await userEvent.click(screen.getByRole("menuitem", { name: "Delete row" }))
    await waitFor(() =>
      expect(canvas.getByRole("table").querySelectorAll("tr")).toHaveLength(1),
    )

    await openTableMenu(
      canvas.getByRole("columnheader", { name: "Value" }),
    )
    await userEvent.click(
      screen.getByRole("menuitem", { name: "Delete column" }),
    )
    await waitFor(() =>
      expect(
        canvas
          .getByRole("table")
          .querySelector("tr")
          ?.querySelectorAll("th, td"),
      ).toHaveLength(1),
    )

    await openTableMenu(canvas.getByRole("columnheader", { name: "Name" }))
    await userEvent.click(
      screen.getByRole("menuitem", { name: "Remove table" }),
    )
    await waitFor(() => expect(canvas.queryByRole("table")).toBeNull())
  },
})
