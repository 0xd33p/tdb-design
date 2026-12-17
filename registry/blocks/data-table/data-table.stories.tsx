import { expect, fn, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { demoAvatarByName } from "../../../.storybook/demo-people"
import type { DataTableData } from "./schema"
import { DataTable } from "./data-table"

const data: DataTableData = {
  columns: [
    { key: "name", header: "Document", cell: "detail", hideable: false },
    {
      key: "category",
      header: "Category",
      cell: "badge",
      options: ["Narrative", "Planning", "Visual"],
    },
    {
      key: "status",
      header: "Status",
      cell: "status",
      options: ["In Process", "Done"],
      doneValues: ["Done"],
    },
    { key: "score", header: "Score", cell: "input" },
    {
      key: "owner",
      header: "Owner",
      cell: "select",
      placeholder: "Assign owner",
      options: ["Eddie Lake", "Jamik Tashpulatov", "Emily Whalen"],
      avatars: demoAvatarByName,
    },
  ],
  rows: [
    { id: 1, name: "Cover page", category: "Narrative", status: "Done", score: "18", owner: "Eddie Lake" },
    { id: 2, name: "Executive summary", category: "Narrative", status: "In Process", score: "10", owner: "Assign owner" },
    { id: 3, name: "Technical approach", category: "Planning", status: "Done", score: "27", owner: "Jamik Tashpulatov" },
    { id: 4, name: "Design system", category: "Visual", status: "In Process", score: "2", owner: "Assign owner" },
    { id: 5, name: "Release plan", category: "Planning", status: "Done", score: "14", owner: "Emily Whalen" },
  ],
  views: [
    { value: "outline", label: "Outline" },
    { value: "archive", label: "Archive", count: 2 },
  ],
  actions: [
    { label: "Edit" },
    { label: "Duplicate" },
    { label: "Delete", destructive: true, separatorBefore: true },
  ],
  detail: {
    description: "Showing total visitors for the last 6 months",
    trend: "Trending up by 5.2% this month",
    summary: "Visits across desktop and mobile for the current document.",
    chart: {
      xKey: "month",
      series: [
        { key: "mobile", label: "Mobile" },
        { key: "desktop", label: "Desktop" },
      ],
      data: [
        { month: "January", desktop: 186, mobile: 80 },
        { month: "February", desktop: 305, mobile: 200 },
        { month: "March", desktop: 237, mobile: 120 },
      ],
    },
  },
}

const meta = preview.meta({
  title: "Block/Application/Data Table",
  component: DataTable,
})

export const Default = meta.story({
  args: { data },
  play: async ({ canvas, userEvent }) => {
    const scoreHeader = canvas.getByRole("columnheader", { name: "Score" })
    const scoreInput = canvas.getAllByRole("textbox", { name: "Score" })[0]
    const headerRange = document.createRange()
    headerRange.selectNodeContents(scoreHeader)
    expect(
      Math.abs(
        headerRange.getBoundingClientRect().left -
          scoreInput.getBoundingClientRect().left,
      ),
    ).toBeLessThan(1)
    expect(getComputedStyle(scoreInput).textAlign).not.toBe("right")
    expect(canvas.getAllByRole("button", { name: "Drag to reorder" })).toHaveLength(
      5,
    )
    expect(await canvas.findByAltText("Eddie Lake")).toBeVisible()
    expect(canvas.getByText("Eddie Lake")).toBeVisible()
    const ownerSelects = canvas.getAllByRole("combobox", { name: "Owner" })
    expect(ownerSelects).toHaveLength(2)
    for (const ownerSelect of ownerSelects) {
      const value = ownerSelect.querySelector('[data-slot="select-value"]')
      expect(value ? getComputedStyle(value).display : null).toBe("flex")
      expect(
        ownerSelect.querySelector('[data-slot="assignee-placeholder-icon"]'),
      ).toBeInTheDocument()
    }
    const rowsSelect = canvas.getByRole("combobox", { name: "rows" })
    const rowsLabel = canvas.getByText("rows")
    expect(
      rowsSelect.compareDocumentPosition(rowsLabel) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    const rowCheckbox = canvas.getAllByRole("checkbox")[1]
    await userEvent.click(rowCheckbox)
    expect(rowCheckbox).toBeChecked()
    await userEvent.click(
      canvas.getByRole("button", { name: "Executive summary" }),
    )
    expect(
      await screen.findByText("Showing total visitors for the last 6 months"),
    ).toBeVisible()
    const drawerOwner = screen.getByRole("combobox", { name: "Owner" })
    expect(
      drawerOwner.querySelector('[data-slot="assignee-placeholder-icon"]'),
    ).toBeInTheDocument()
    expect(drawerOwner).toHaveTextContent("Assign owner")
    expect(screen.queryByText("AO")).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: "Done" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    )
  },
})

export const QuickChange = meta.story({
  args: { data, onCellChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getAllByRole("button", { name: "In Process" })[0],
    )
    const statusSearch = await screen.findByRole("textbox", {
      name: "Change status",
    })
    await userEvent.type(statusSearch, "missing")
    await waitFor(() =>
      expect(screen.getByText("No options found.")).toBeVisible(),
    )
    await userEvent.clear(statusSearch)
    await userEvent.type(statusSearch, "Done")
    await userEvent.click(
      await screen.findByRole("button", { name: "Set status to Done" }),
    )
    await expect(args.onCellChange).toHaveBeenCalledWith(
      expect.objectContaining({ id: 2, status: "Done" }),
      "status",
      "Done",
    )
    await waitFor(() =>
      expect(
        screen.queryByRole("textbox", { name: "Change status" }),
      ).toBeNull(),
    )
    expect(canvas.getAllByRole("button", { name: "Done" })).toHaveLength(4)

    await userEvent.click(
      canvas.getAllByRole("button", { name: "Narrative" })[0],
    )
    const categorySearch = await screen.findByRole("textbox", {
      name: "Change category",
    })
    await userEvent.type(categorySearch, "Visual")
    await userEvent.click(
      await screen.findByRole("button", { name: "Set category to Visual" }),
    )
    await expect(args.onCellChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: 1, category: "Visual" }),
      "category",
      "Visual",
    )
    await waitFor(() =>
      expect(
        screen.queryByRole("textbox", { name: "Change category" }),
      ).toBeNull(),
    )
    expect(canvas.getAllByRole("button", { name: "Visual" })).toHaveLength(2)
  },
})

export const DeleteSelected = meta.story({
  args: { data, onRowsDelete: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getAllByRole("checkbox")[1])
    const singleLabel = await canvas.findByText("1 row selected")
    expect(singleLabel).toBeVisible()
    const selectionBar = singleLabel.closest('[data-slot="table-selection-bar"]')
    expect(selectionBar).not.toBeNull()
    expect(selectionBar && getComputedStyle(selectionBar).position).toBe("fixed")

    await userEvent.click(
      canvas.getByRole("button", { name: "Clear selection" }),
    )
    await waitFor(() =>
      expect(canvas.queryByText("1 row selected")).toBeNull(),
    )
    expect(canvas.getAllByRole("checkbox")[1]).not.toBeChecked()

    await userEvent.click(canvas.getAllByRole("checkbox")[1])
    expect(await canvas.findByText("1 row selected")).toBeVisible()
    await userEvent.click(canvas.getAllByRole("checkbox")[2])
    expect(await canvas.findByText("2 rows selected")).toBeVisible()

    const deleteButton = canvas.getByRole("button", { name: "Delete" })
    expect(deleteButton).toHaveClass("bg-danger", "text-danger-foreground")
    await userEvent.click(deleteButton)
    await expect(args.onRowsDelete).toHaveBeenCalledWith([
      expect.objectContaining({ id: 1 }),
      expect.objectContaining({ id: 2 }),
    ])
    await waitFor(() =>
      expect(canvas.queryByText("2 rows selected")).toBeNull(),
    )
    expect(canvas.queryByRole("button", { name: "Cover page" })).toBeNull()
    expect(
      canvas.queryByRole("button", { name: "Executive summary" }),
    ).toBeNull()
    expect(canvas.getAllByRole("checkbox")).toHaveLength(4)
  },
})

export const WithoutReorder = meta.story({
  args: { data, reorderable: false },
  play: async ({ canvas, userEvent }) => {
    expect(
      canvas.queryByRole("button", { name: "Drag to reorder" }),
    ).toBeNull()
    const rowCheckbox = canvas.getAllByRole("checkbox")[1]
    await userEvent.click(rowCheckbox)
    expect(rowCheckbox).toBeChecked()
  },
})

export const Empty = meta.story({
  args: {
    data: {
      ...data,
      rows: [],
    },
  },
  play: async ({ canvas }) => {
    expect(canvas.getByText("No results.")).toBeVisible()
  },
})
