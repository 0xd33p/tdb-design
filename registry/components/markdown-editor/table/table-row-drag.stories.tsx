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

const rowsValue = `| Name | Value |
| --- | --- |
| A | 1 |
| B | 2 |
| C | 3 |
`

function lastMarkdown(onChange: unknown) {
  const calls = (
    onChange as {
      mock: { calls: [string][] }
    }
  ).mock.calls
  return calls[calls.length - 1]?.[0]
}

function rowOf(element: Element) {
  const row = element.closest("tr")
  if (!(row instanceof HTMLTableRowElement)) {
    throw new Error("Missing table row")
  }
  return row
}

function bodyRowLabels(table: HTMLTableElement) {
  return Array.from(table.rows)
    .slice(1)
    .filter((row) => row.cells[0]?.tagName === "TD")
    .map((row) => row.cells[0].textContent?.trim() ?? "")
}

function tableOf(canvas: { getByRole: (role: string) => HTMLElement }) {
  const table = canvas.getByRole("table")
  if (!(table instanceof HTMLTableElement)) {
    throw new Error("Missing table")
  }
  return table
}

export const TableRowDragHandle = meta.story({
  args: {
    value: rowsValue,
  },
  play: async ({ args, canvas }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    const table = tableOf(canvas)
    const headerRow = rowOf(
      canvas.getByRole("columnheader", { name: "Name" }),
    )
    const headerRect = headerRow.getBoundingClientRect()
    await fireEvent.pointerMove(editor, {
      pointerType: "mouse",
      pointerId: 1,
      clientX: headerRect.left + 4,
      clientY: headerRect.top + headerRect.height / 2,
    })
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="table-row-drag-handle"]'),
      ).toBeNull(),
    )

    const rowC = rowOf(canvas.getByRole("cell", { name: "C" }))
    const cRect = rowC.getBoundingClientRect()
    await fireEvent.pointerMove(editor, {
      pointerType: "mouse",
      pointerId: 1,
      clientX: cRect.left + 4,
      clientY: cRect.top + cRect.height / 2,
    })
    const handle = await screen.findByRole("button", {
      name: "Drag row to reorder",
    })
    await expect(handle).toBeVisible()
    const handleRect = handle.getBoundingClientRect()
    expect(
      Math.abs(
        handleRect.top +
          handleRect.height / 2 -
          (cRect.top + cRect.height / 2),
      ),
    ).toBeLessThan(1)
    expect(handleRect.left).toBeLessThan(cRect.left)
    expect(handleRect.right).toBeLessThanOrEqual(cRect.left + 12)

    const rowA = rowOf(canvas.getByRole("cell", { name: "A" }))
    const aRect = rowA.getBoundingClientRect()
    const startX = handleRect.left + handleRect.width / 2
    const startY = handleRect.top + handleRect.height / 2
    await fireEvent.pointerDown(handle, {
      pointerType: "mouse",
      pointerId: 7,
      button: 0,
      clientX: startX,
      clientY: startY,
    })
    await waitFor(() =>
      expect(handle).toHaveAttribute("data-dragging", "true"),
    )
    await fireEvent.pointerMove(editor, {
      pointerType: "mouse",
      pointerId: 7,
      clientX: startX,
      clientY: aRect.top + 2,
    })
    await waitFor(() =>
      expect(bodyRowLabels(table)).toEqual(["C", "A", "B"]),
    )
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="table-row-drag-outline"]'),
      ).toBeVisible(),
    )
    const movedCRect = rowOf(
      canvas.getByRole("cell", { name: "C" }),
    ).getBoundingClientRect()
    await waitFor(() => {
      const movedHandleRect = handle.getBoundingClientRect()
      expect(
        Math.abs(
          movedHandleRect.top +
            movedHandleRect.height / 2 -
            (movedCRect.top + movedCRect.height / 2),
        ),
      ).toBeLessThan(1)
    })
    await fireEvent.pointerUp(editor, {
      pointerType: "mouse",
      pointerId: 7,
      button: 0,
      clientX: startX,
      clientY: aRect.top + 2,
    })
    const markdown = lastMarkdown(args.onChange) ?? ""
    expect(markdown.indexOf("| C")).toBeGreaterThan(-1)
    expect(markdown.indexOf("| C")).toBeLessThan(
      markdown.indexOf("| A"),
    )
    expect(markdown.indexOf("| A")).toBeLessThan(markdown.indexOf("| B"))

    const farRect = rowOf(
      canvas.getByRole("cell", { name: "A" }),
    ).getBoundingClientRect()
    await fireEvent.pointerMove(editor, {
      pointerType: "mouse",
      pointerId: 1,
      clientX: farRect.left + 120,
      clientY: farRect.top + farRect.height / 2,
    })
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="table-row-drag-handle"]'),
      ).toBeNull(),
    )
  },
})

export const TableRowDragTouch = meta.story({
  args: {
    value: rowsValue,
  },
  play: async ({ args, canvas }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    const table = tableOf(canvas)
    const cellC = canvas.getByRole("cell", { name: "C" })
    const cRect = rowOf(cellC).getBoundingClientRect()
    await fireEvent.pointerDown(cellC, {
      pointerType: "touch",
      pointerId: 11,
      button: 0,
      clientX: cRect.left + 6,
      clientY: cRect.top + cRect.height / 2,
    })
    const handle = await screen.findByRole("button", {
      name: "Drag row to reorder",
    })
    await waitFor(() =>
      expect(handle).toHaveAttribute("data-dragging", "true"),
    )
    const aRect = rowOf(
      canvas.getByRole("cell", { name: "A" }),
    ).getBoundingClientRect()
    await fireEvent.pointerMove(editor, {
      pointerType: "touch",
      pointerId: 11,
      clientX: cRect.left + 6,
      clientY: aRect.top + 2,
    })
    await waitFor(() =>
      expect(bodyRowLabels(table)).toEqual(["C", "A", "B"]),
    )
    await fireEvent.pointerUp(editor, {
      pointerType: "touch",
      pointerId: 11,
      button: 0,
      clientX: cRect.left + 6,
      clientY: aRect.top + 2,
    })
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="table-row-drag-handle"]'),
      ).toBeNull(),
    )
    const markdown = lastMarkdown(args.onChange) ?? ""
    expect(markdown.indexOf("| C")).toBeLessThan(markdown.indexOf("| A"))
    expect(markdown.indexOf("| A")).toBeLessThan(markdown.indexOf("| B"))

    const headerCell = canvas.getByRole("columnheader", { name: "Name" })
    const headerRect = rowOf(headerCell).getBoundingClientRect()
    const bRect = rowOf(
      canvas.getByRole("cell", { name: "B" }),
    ).getBoundingClientRect()
    await fireEvent.pointerDown(headerCell, {
      pointerType: "touch",
      pointerId: 12,
      button: 0,
      clientX: headerRect.left + 6,
      clientY: headerRect.top + headerRect.height / 2,
    })
    await fireEvent.pointerMove(editor, {
      pointerType: "touch",
      pointerId: 12,
      clientX: headerRect.left + 6,
      clientY: bRect.bottom + 20,
    })
    await fireEvent.pointerUp(editor, {
      pointerType: "touch",
      pointerId: 12,
      button: 0,
      clientX: headerRect.left + 6,
      clientY: bRect.bottom + 20,
    })
    await waitFor(() =>
      expect(bodyRowLabels(table)).toEqual(["C", "A", "B"]),
    )
    expect(
      document.querySelector('[data-slot="table-row-drag-handle"]'),
    ).toBeNull()
  },
})

export const TableRowDragDisabled = meta.story({
  args: {
    value: rowsValue,
    dragHandle: false,
  },
  play: async ({ canvas }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    const table = tableOf(canvas)
    const cellC = canvas.getByRole("cell", { name: "C" })
    const cRect = rowOf(cellC).getBoundingClientRect()
    await fireEvent.pointerMove(editor, {
      pointerType: "mouse",
      pointerId: 1,
      clientX: cRect.left + 4,
      clientY: cRect.top + cRect.height / 2,
    })
    await fireEvent.pointerDown(cellC, {
      pointerType: "touch",
      pointerId: 21,
      button: 0,
      clientX: cRect.left + 6,
      clientY: cRect.top + cRect.height / 2,
    })
    const aRect = rowOf(
      canvas.getByRole("cell", { name: "A" }),
    ).getBoundingClientRect()
    await fireEvent.pointerMove(editor, {
      pointerType: "touch",
      pointerId: 21,
      clientX: cRect.left + 6,
      clientY: aRect.top + 2,
    })
    await fireEvent.pointerUp(editor, {
      pointerType: "touch",
      pointerId: 21,
      button: 0,
      clientX: cRect.left + 6,
      clientY: aRect.top + 2,
    })
    expect(
      document.querySelector('[data-slot="table-row-drag-handle"]'),
    ).toBeNull()
    expect(bodyRowLabels(table)).toEqual(["A", "B", "C"])
  },
})
