import type { CSSProperties } from "react"
import { CirclePlusIcon } from "lucide-react"
import { expect } from "storybook/test"

import { Button } from "@/components/ui/button"
import preview from "../../../.storybook/preview"
import { PageHeader } from "./page-header"

const headerStyle = { "--header-height": "3rem" } as CSSProperties

const meta = preview.meta({
  title: "Component/Application/Page Header",
  component: PageHeader,
  decorators: [
    (Story) => (
      <div className="w-full" style={headerStyle}>
        <Story />
      </div>
    ),
  ],
})

export const Default = meta.story({
  args: {
    title: "Documents",
  },
  play: async ({ canvas }) => {
    expect(
      canvas.getByRole("heading", { name: "Documents", level: 1 }),
    ).toBeVisible()
    expect(canvas.queryByRole("button")).toBeNull()
  },
})

export const WithAction = meta.story({
  name: "With action",
  args: {
    title: "Issues",
    actions: (
      <Button type="button">
        <CirclePlusIcon />
        New issue
      </Button>
    ),
  },
  play: async ({ canvas }) => {
    const action = canvas.getByRole("button", { name: "New issue" })
    expect(action).toBeVisible()
    expect(action.closest("header")).not.toBeNull()
  },
})

export const CustomTitle = meta.story({
  name: "Custom title",
  args: {
    title: (
      <span className="inline-flex items-center gap-2">
        Documents
        <span data-testid="title-badge">Beta</span>
      </span>
    ),
  },
  play: async ({ canvas }) => {
    expect(
      canvas.getByRole("heading", { name: "Documents Beta", level: 1 }),
    ).toBeVisible()
    expect(canvas.getByTestId("title-badge")).toHaveTextContent("Beta")
  },
})

export const MobileViewport = meta.story({
  name: "Mobile viewport",
  globals: {
    viewport: { value: "mobile" },
  },
  args: {
    title: "Issues",
    actions: (
      <Button type="button">
        <CirclePlusIcon />
        New issue
      </Button>
    ),
  },
  play: async ({ canvas }) => {
    expect(
      canvas.getByRole("heading", { name: "Issues", level: 1 }),
    ).toBeVisible()
    expect(canvas.getByRole("button", { name: "New issue" })).toBeVisible()
  },
})
