import { expect, screen, waitFor } from "storybook/test"

import preview from "../../../../.storybook/preview"
import rawData from "../data.json"
import { Project01 } from "../project-01"
import { project01DataSchema } from "../schema"

const meta = preview.meta({
  title: "Block/Application/Projects",
  component: Project01,
  parameters: {
    layout: "fullscreen",
  },
})

const baseData = project01DataSchema.parse(rawData)

const missingStartData = {
  ...baseData,
  projectList: {
    ...baseData.projectList,
    projects: baseData.projectList.projects.map((project) =>
      project.id === "orbit-analytics" || project.id === "onboarding-checklist"
        ? { ...project, startDate: null }
        : project,
    ),
  },
}

const targetOnlyData = {
  ...baseData,
  projectList: {
    ...baseData.projectList,
    projects: baseData.projectList.projects.map((project) =>
      project.id === "onboarding-checklist"
        ? { ...project, startDate: null, milestones: [] }
        : project,
    ),
  },
}

const undatedData = {
  ...baseData,
  projectList: {
    ...baseData.projectList,
    projects: baseData.projectList.projects.map((project) =>
      project.id === "onboarding-checklist"
        ? { ...project, startDate: null, targetDate: null, milestones: [] }
        : project,
    ),
  },
}

export const TimelineFallbackDates = meta.story({
  name: "Timeline fallback dates",
  render: () => <Project01 data={missingStartData} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "Timeline" }),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("button", {
          name: "Orbit analytics redesign timeline, 15 Feb 2026 to 31 Mar 2026, 40% complete",
        }),
      ).toBeVisible(),
    )
    expect(
      canvas.getByRole("button", {
        name: "Onboarding checklist refresh timeline, 20 May 2026 to 1 Jun 2026, 0% complete",
      }),
    ).toBeVisible()
  },
})

export const TimelineTargetOnly = meta.story({
  name: "Timeline project with target date only",
  render: () => <Project01 data={targetOnlyData} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "Timeline" }),
    )
    const point = await canvas.findByRole("button", {
      name: "Onboarding checklist refresh, 1 Jun 2026",
    })
    expect(point).toHaveAttribute("data-slot", "project-timeline-point")
    const row = canvas
      .getByRole("button", { name: "Onboarding checklist refresh" })
      .closest("li")
    expect(row?.querySelector('[data-slot="project-timeline-bar"]')).toBeNull()
  },
})

export const TimelineNoDates = meta.story({
  name: "Timeline project without dates",
  render: () => <Project01 data={undatedData} />,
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
    const row = canvas
      .getByRole("button", { name: "Onboarding checklist refresh" })
      .closest("li")
    expect(row).toHaveTextContent("No dates")
    expect(row).toHaveTextContent("Onboarding checklist refresh has no dates.")
    expect(row?.querySelector('[data-slot="project-timeline-bar"]')).toBeNull()
  },
})
