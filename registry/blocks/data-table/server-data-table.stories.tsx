import type { ColumnDef } from "@tanstack/react-table"
import { expect, fn, screen } from "storybook/test"

import preview from "../../../.storybook/preview"
import {
  ServerDataTable,
  type ServerDataTableFeatures,
  type ServerDataTableProps,
} from "./server-data-table"

type Person = {
  id: number
  name: string
  email: string
}

const people: Person[] = [
  { id: 1, name: "Ada Lovelace", email: "ada@example.com" },
  { id: 2, name: "Grace Hopper", email: "grace@example.com" },
  { id: 3, name: "Alan Turing", email: "alan@example.com" },
]

const columns: ColumnDef<ServerDataTableFeatures, Person>[] = [
  { accessorKey: "name", header: "Name" },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => (
      <button type="button">Open {row.original.name}</button>
    ),
  },
]

function PersonTable(props: ServerDataTableProps<Person>) {
  return <ServerDataTable<Person> {...props} />
}

const meta = preview.meta({
  title: "Block/Application/Server Data Table",
  component: PersonTable,
})

export const Controlled = meta.story({
  args: {
    columns,
    data: people,
    labels: { empty: "Nothing here" },
    pagination: {
      page: 2,
      size: 10,
      count: 30,
      pages: 3,
      onPageChange: fn(),
      onSizeChange: fn(),
    },
    pageSizes: [10, 25],
    sort: {
      value: "name",
      columns: ["name"],
      onChange: fn(),
    },
    onRowClick: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    expect(canvas.getByText("Page 2 of 3")).toBeVisible()

    await userEvent.click(canvas.getByText("Ada Lovelace"))
    expect(args.onRowClick).toHaveBeenCalledTimes(1)

    await userEvent.click(
      canvas.getByRole("button", { name: "Open Ada Lovelace" }),
    )
    expect(args.onRowClick).toHaveBeenCalledTimes(1)

    await userEvent.click(canvas.getByRole("button", { name: "Name" }))
    expect(args.sort?.onChange).toHaveBeenCalledWith("-name")

    await userEvent.click(
      canvas.getByRole("button", { name: "Go to next page" }),
    )
    expect(args.pagination?.onPageChange).toHaveBeenLastCalledWith(3)

    await userEvent.click(
      canvas.getByRole("button", { name: "Go to previous page" }),
    )
    expect(args.pagination?.onPageChange).toHaveBeenLastCalledWith(1)

    await userEvent.click(
      canvas.getByRole("button", { name: "Go to last page" }),
    )
    expect(args.pagination?.onPageChange).toHaveBeenLastCalledWith(3)

    await userEvent.click(
      canvas.getByRole("button", { name: "Go to first page" }),
    )
    expect(args.pagination?.onPageChange).toHaveBeenLastCalledWith(1)

    await userEvent.click(canvas.getByRole("combobox", { name: "rows" }))
    await userEvent.click(await screen.findByRole("option", { name: "25" }))
    expect(args.pagination?.onSizeChange).toHaveBeenCalledWith(25)
  },
})

export const Empty = meta.story({
  args: {
    columns,
    data: [],
    labels: { empty: "Nothing here" },
  },
  play: async ({ canvas }) => {
    expect(canvas.getByText("Nothing here")).toBeVisible()
  },
})
