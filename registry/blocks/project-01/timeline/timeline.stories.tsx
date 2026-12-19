import { expect, screen, waitFor } from "storybook/test"

import preview from "../../../../.storybook/preview"
import {
  expectWorkspaceViewportLocked,
  findWorkspaceScrollViewport,
} from "../../../../.storybook/workspace-layout"
import { Project01 } from "../project-01"

const meta = preview.meta({
  title: "Block/Application/Projects",
  component: Project01,
  parameters: {
    layout: "fullscreen",
  },
})

export const TimelineView = meta.story({
  name: "Timeline view",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    const timelineOption = await screen.findByRole("menuitemradio", {
      name: "Timeline",
    })
    expect(
      screen.getByRole("menuitemradio", { name: "List" }),
    ).toHaveAttribute("aria-checked", "true")
    await userEvent.click(timelineOption)
    await waitFor(() =>
      expect(
        screen.queryByRole("menuitemradio", { name: "Timeline" }),
      ).toBeNull(),
    )
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="project-timeline"]'),
      ).not.toBeNull(),
    )
    if (!window.matchMedia("(max-width: 767px)").matches) {
      expectWorkspaceViewportLocked()
    }
    expect(getComputedStyle(findWorkspaceScrollViewport()).overflowX).toBe(
      "hidden",
    )
    expect(canvas.queryByRole("checkbox")).toBeNull()
    expect(document.querySelector('[data-slot="selection-bar"]')).toBeNull()
    expect(
      document.querySelectorAll('[data-slot="project-timeline-row"]'),
    ).toHaveLength(5)
    expect(
      document.querySelectorAll('[data-slot="project-timeline-bar"]'),
    ).toHaveLength(5)
    expect(
      document.querySelectorAll('[data-slot="project-timeline-milestone"]'),
    ).toHaveLength(9)
    expect(canvas.getByText("Jan 2026")).toBeVisible()
    expect(canvas.getByText("Jun 2026")).toBeVisible()
    expect(
      canvas.getByRole("button", {
        name: "Orbit analytics redesign timeline, 20 Jan 2026 to 31 Mar 2026, 40% complete",
      }),
    ).toBeVisible()
    const row = canvas
      .getByRole("button", { name: "Orbit analytics redesign" })
      .closest("li")
    expect(row).toHaveTextContent("Dashboard builder on 15 Feb 2026")
    expect(row).toHaveTextContent("Shared views on 10 Mar 2026")

    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "List" }),
    )
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="project-timeline"]'),
      ).toBeNull(),
    )
    expect(
      canvas.getByRole("region", { name: "In Progress" }),
    ).toHaveTextContent("Orbit analytics redesign")
  },
})

export const TimelineOpenProject = meta.story({
  name: "Open project from timeline",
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
        document.querySelector('[data-slot="project-timeline"]'),
      ).not.toBeNull(),
    )

    await userEvent.click(
      canvas.getByRole("button", { name: "Orbit analytics redesign" }),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("textbox", { name: "Project name" }),
      ).toHaveValue("Orbit analytics redesign"),
    )
    const backLink = canvas
      .getAllByRole("link", { name: "Projects" })
      .find((link) => link.getAttribute("data-slot") === "breadcrumb-link")
    await userEvent.click(backLink as HTMLElement)
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="project-timeline"]'),
      ).not.toBeNull(),
    )

    await userEvent.click(
      canvas.getByRole("button", { name: /^Billing usage alerts timeline/ }),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("textbox", { name: "Project name" }),
      ).toHaveValue("Billing usage alerts"),
    )
  },
})

export const TimelineMobile = meta.story({
  name: "Timeline on mobile",
  globals: {
    viewport: { value: "mobile" },
  },
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    const filterProjects = canvas.getByRole("button", {
      name: "Filter projects",
    })
    const displayOptions = canvas.getByRole("button", {
      name: "Display options",
    })
    expect(displayOptions).toHaveTextContent("List")
    expect(getComputedStyle(canvas.getByText("List")).position).toBe(
      "absolute",
    )
    expect(displayOptions.getBoundingClientRect().width).toBeLessThanOrEqual(40)
    expect(filterProjects).toHaveTextContent("Filter")
    expect(getComputedStyle(canvas.getByText("Filter")).position).toBe(
      "absolute",
    )
    expect(filterProjects.getBoundingClientRect().width).toBeLessThanOrEqual(40)
    await userEvent.click(displayOptions)
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "Timeline" }),
    )
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="project-timeline"]'),
      ).not.toBeNull(),
    )
    const timeline = document.querySelector(
      '[data-slot="project-timeline"]',
    ) as HTMLElement
    const scroller = timeline.querySelector(":scope > div") as HTMLElement
    const stickyHeader = document.querySelector(
      '[data-slot="project-timeline-header"] > div',
    ) as HTMLElement
    expect(getComputedStyle(stickyHeader).position).toBe("sticky")
    expect(scroller.scrollWidth).toBeGreaterThan(scroller.clientWidth)
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
      window.innerWidth,
    )
    const stickyLeft = stickyHeader.getBoundingClientRect().left
    scroller.scrollLeft = 120
    await waitFor(() => expect(scroller.scrollLeft).toBeGreaterThan(0))
    expect(
      Math.abs(stickyHeader.getBoundingClientRect().left - stickyLeft),
    ).toBeLessThan(1)
  },
})
