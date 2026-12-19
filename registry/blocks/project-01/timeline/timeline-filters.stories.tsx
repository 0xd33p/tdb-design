import { expect, screen, waitFor } from "storybook/test"

import preview from "../../../../.storybook/preview"
import { Project01 } from "../project-01"

const meta = preview.meta({
  title: "Block/Application/Projects",
  component: Project01,
  parameters: {
    layout: "fullscreen",
  },
})

export const TimelineFilterAndSearch = meta.story({
  name: "Filter and search timeline",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "Timeline" }),
    )
    await waitFor(() =>
      expect(
        document.querySelectorAll('[data-slot="project-timeline-row"]'),
      ).toHaveLength(5),
    )

    const search = canvas.getByRole("textbox", { name: "Search projects" })
    await userEvent.type(search, "offline")
    await waitFor(() =>
      expect(
        document.querySelectorAll('[data-slot="project-timeline-row"]'),
      ).toHaveLength(1),
    )
    expect(canvas.getByText("Mobile offline mode")).toBeVisible()
    expect(canvas.queryByText("Orbit analytics redesign")).toBeNull()
    expect(canvas.getByText("Mar 2026")).toBeVisible()
    expect(canvas.queryByText("Jan 2026")).toBeNull()

    await userEvent.click(canvas.getByRole("button", { name: "Clear search" }))
    await waitFor(() =>
      expect(
        document.querySelectorAll('[data-slot="project-timeline-row"]'),
      ).toHaveLength(5),
    )

    await userEvent.type(search, "no-such-project")
    await waitFor(() => expect(canvas.getByText("No projects")).toBeVisible())
    expect(
      document.querySelectorAll('[data-slot="project-timeline-row"]'),
    ).toHaveLength(0)

    await userEvent.click(canvas.getByRole("button", { name: "Clear search" }))
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter projects" }),
    )
    await userEvent.click(await screen.findByRole("button", { name: "Status" }))
    await userEvent.click(
      await screen.findByRole("button", { name: /^Completed/ }),
    )
    await waitFor(() =>
      expect(
        document.querySelectorAll('[data-slot="project-timeline-row"]'),
      ).toHaveLength(1),
    )
    expect(canvas.getByText("Design system tokens")).toBeVisible()
    expect(canvas.queryByText("Orbit analytics redesign")).toBeNull()
    expect(canvas.getByText("Jan 2026")).toBeVisible()
    expect(canvas.queryByText("Jun 2026")).toBeNull()
  },
})

export const TimelineLeadHealthFilters = meta.story({
  name: "Filter timeline by lead and health",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "Timeline" }),
    )
    await waitFor(() =>
      expect(
        document.querySelectorAll('[data-slot="project-timeline-row"]'),
      ).toHaveLength(5),
    )

    await userEvent.click(
      canvas.getByRole("button", { name: "Filter projects" }),
    )
    await userEvent.click(await screen.findByRole("button", { name: "Lead" }))
    await userEvent.click(
      await screen.findByRole("button", { name: /^Maya Johnson/ }),
    )
    await waitFor(() =>
      expect(
        document.querySelectorAll('[data-slot="project-timeline-row"]'),
      ).toHaveLength(1),
    )
    expect(canvas.getByText("Orbit analytics redesign")).toBeVisible()
    expect(canvas.queryByText("Billing usage alerts")).toBeNull()
    expect(canvas.getByText("Mar 2026")).toBeVisible()
    expect(canvas.queryByText("Apr 2026")).toBeNull()

    await userEvent.click(
      canvas.getByRole("button", { name: "Filter projects" }),
    )
    await userEvent.click(
      await screen.findByRole("button", { name: "Lead" }),
    )
    await userEvent.click(
      await screen.findByRole("button", { name: /^Maya Johnson/ }),
    )
    await waitFor(() =>
      expect(
        document.querySelectorAll('[data-slot="project-timeline-row"]'),
      ).toHaveLength(5),
    )

    await userEvent.click(
      canvas.getByRole("button", { name: "Filter projects" }),
    )
    await userEvent.click(
      await screen.findByRole("button", { name: "Health" }),
    )
    await userEvent.click(
      await screen.findByRole("button", { name: /^At risk/ }),
    )
    await waitFor(() =>
      expect(
        document.querySelectorAll('[data-slot="project-timeline-row"]'),
      ).toHaveLength(2),
    )
    expect(canvas.getByText("Billing usage alerts")).toBeVisible()
    expect(canvas.getByText("Mobile offline mode")).toBeVisible()
    expect(canvas.queryByText("Orbit analytics redesign")).toBeNull()
  },
})
