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

function toIsoDate(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

const today = new Date()
const todayStart = new Date(
  today.getFullYear(),
  today.getMonth(),
  today.getDate() - 15,
)
const todayTarget = new Date(
  today.getFullYear(),
  today.getMonth(),
  today.getDate() + 20,
)
const todayData = {
  ...baseData,
  projectList: {
    ...baseData.projectList,
    projects: baseData.projectList.projects.map((project) =>
      project.id === "orbit-analytics"
        ? {
            ...project,
            startDate: toIsoDate(todayStart),
            targetDate: toIsoDate(todayTarget),
            milestones: [],
          }
        : project,
    ),
  },
}

const pastData = {
  ...baseData,
  projectList: {
    ...baseData.projectList,
    projects: baseData.projectList.projects.map((project) => ({
      ...project,
      startDate: "2020-01-01",
      targetDate: "2020-06-30",
      milestones: [],
    })),
  },
}

export const TimelineTodayMarker = meta.story({
  name: "Timeline today marker",
  render: () => <Project01 data={todayData} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "Timeline" }),
    )
    await waitFor(() =>
      expect(
        screen.queryByRole("menuitemradio", { name: "Timeline" }),
      ).toBeNull(),
    )
    await waitFor(() =>
      expect(
        document.querySelectorAll('[data-slot="project-timeline-today"]')
          .length,
      ).toBeGreaterThan(0),
    )
    const header = document.querySelector(
      '[data-slot="project-timeline-header"]',
    )
    expect(header).toHaveTextContent("Today")
  },
})

export const TimelineTodayOutsideRange = meta.story({
  name: "Timeline without today marker",
  render: () => <Project01 data={pastData} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "Timeline" }),
    )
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
    expect(
      document.querySelectorAll('[data-slot="project-timeline-today"]'),
    ).toHaveLength(0)
    const header = document.querySelector(
      '[data-slot="project-timeline-header"]',
    )
    expect(header).not.toHaveTextContent("Today")
  },
})
