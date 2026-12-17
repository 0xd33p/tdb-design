import { expect, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { Sidebar07 } from "./sidebar-07"

const meta = preview.meta({
  title: "Block/Application/Sidebar 07",
  component: Sidebar07,
  parameters: {
    layout: "fullscreen",
  },
})

export const Sidebar07Page = meta.story({
  name: "Sidebar 07",
  render: () => <Sidebar07 />,
  play: async ({ canvas, userEvent }) => {
    expect(
      canvas.getByRole("navigation", { name: "breadcrumb" }),
    ).toBeVisible()
    expect(canvas.getByText("Build Your Application")).toBeInTheDocument()
    expect(canvas.getByText("Data Fetching")).toBeVisible()
    expect(
      canvas.getAllByRole("button", { name: "Toggle Sidebar" })[0],
    ).toBeVisible()
    if (window.matchMedia("(max-width: 767px)").matches) {
      return
    }
    expect(canvas.getByRole("button", { name: /Acme Inc/i })).toBeVisible()
    expect(canvas.getByRole("link", { name: "History" })).toBeVisible()
    expect(canvas.queryByRole("link", { name: "Genesis" })).toBeNull()
    await userEvent.click(canvas.getByRole("button", { name: "Models" }))
    expect(await canvas.findByRole("link", { name: "Genesis" })).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Models" }))
    await waitFor(() =>
      expect(canvas.queryByRole("link", { name: "Genesis" })).toBeNull(),
    )
  },
})
