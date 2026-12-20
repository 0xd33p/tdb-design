import { expect, fn, waitFor } from "storybook/test"

import preview from "../../../../.storybook/preview"
import { Wiki01 } from "../wiki-01"
import {
  compareGlossaryData,
  defaultData,
  noChangesData,
  pendingData,
} from "../wiki-fixtures"

const meta = preview.meta({
  title: "Block/Application/Wiki",
  component: Wiki01,
  parameters: {
    layout: "fullscreen",
  },
  args: {
    onCreatePage: fn(),
    onReviewPending: fn(),
  },
})

export const CompareApplied = meta.story({
  name: "Compare applied revisions",
  args: {
    data: defaultData,
    defaultView: "compare",
  },
  play: async ({ canvas, userEvent }) => {
    const breadcrumb = canvas.getByRole("navigation", { name: "breadcrumb" })
    expect(breadcrumb).toHaveTextContent("Compare revisions")
    expect(
      canvas.getByRole("heading", { name: "Compare revisions", level: 2 }),
    ).toBeVisible()
    expect(canvas.getByText("2 sections changed")).toBeVisible()
    expect(canvas.getByText("Unchanged: Title, Properties")).toBeVisible()

    const summary = canvas.getByRole("region", { name: "Summary" })
    expect(summary).toHaveTextContent(
      "How and when customers can get a refund.",
    )
    expect(summary).toHaveTextContent(
      "When a customer can get a refund and who approves it.",
    )
    expect(summary.querySelector("del")).not.toBeNull()
    expect(summary.querySelector("ins")).not.toBeNull()

    const body = canvas.getByRole("region", { name: "Body" })
    expect(body).toHaveTextContent("Eligibility")
    expect(body).toHaveTextContent(
      "The invoice is still open or was paid in the current quarter.",
    )
    expect(body).toHaveTextContent("two business days.")
    expect(body).toHaveTextContent("five business days.")

    const showUnchanged = canvas.getAllByRole("button", {
      name: /Show \d+ unchanged block/,
    })
    await userEvent.click(showUnchanged[0])
    await waitFor(() =>
      expect(
        canvas.getAllByRole("button", { name: /Hide \d+ unchanged block/ })
          .length,
      ).toBeGreaterThan(0),
    )
    const hideUnchanged = canvas.getAllByRole("button", {
      name: /Hide \d+ unchanged block/,
    })
    await userEvent.click(hideUnchanged[0])
    await waitFor(() =>
      expect(
        canvas.getAllByRole("button", { name: /Show \d+ unchanged block/ })
          .length,
      ).toBe(2),
    )

    const base = canvas.getByRole("combobox", { name: "Base" })
    expect(base).toHaveTextContent("1w ago · Maya Johnson")
    await userEvent.click(canvas.getByRole("button", { name: "Swap" }))
    await waitFor(() =>
      expect(
        canvas.getByRole("combobox", { name: "Base" }),
      ).toHaveTextContent("2d ago · Luyen Bui"),
    )
    await userEvent.click(canvas.getByRole("button", { name: "Swap" }))
    await waitFor(() =>
      expect(
        canvas.getByRole("combobox", { name: "Base" }),
      ).toHaveTextContent("1w ago · Maya Johnson"),
    )
  },
})

export const ComparePending = meta.story({
  name: "Compare pending change",
  args: {
    data: pendingData,
    defaultView: "compare",
  },
  play: async ({ args, canvas, userEvent }) => {
    const alert = canvas.getByRole("alert")
    expect(alert).toHaveTextContent(
      "A change to this page is waiting for review",
    )
    expect(alert).toHaveTextContent(
      "You are comparing the approved page with the pending revision.",
    )
    expect(canvas.getByText("Waiting for review")).toBeVisible()
    expect(canvas.getByText("1 section changed")).toBeVisible()

    const body = canvas.getByRole("region", { name: "Body" })
    expect(body).toHaveTextContent("14 days")
    expect(body).toHaveTextContent("30 days")
    expect(body).toHaveTextContent(
      "The original invoice number is included.",
    )

    await userEvent.click(
      canvas.getByRole("button", { name: "Review change" }),
    )
    expect(args.onReviewPending).toHaveBeenCalledWith("rev-pending")
  },
})

export const CompareGlossary = meta.story({
  name: "Compare glossary and properties",
  args: {
    data: compareGlossaryData,
    defaultView: "compare",
  },
  play: async ({ canvas }) => {
    expect(canvas.getByText("4 sections changed")).toBeVisible()

    const properties = canvas.getByRole("region", { name: "Properties" })
    expect(properties).toHaveTextContent("Concept")
    expect(properties).toHaveTextContent("Glossary")
    expect(properties).toHaveTextContent("Department")
    expect(properties).toHaveTextContent("Company")

    const terms = canvas.getByRole("region", { name: "Terms to avoid" })
    expect(terms).toHaveTextContent("reimbursement")
    expect(terms).not.toHaveTextContent("money back")
  },
})

export const CompareNoChanges = meta.story({
  name: "Compare with no changes",
  args: {
    data: noChangesData,
    defaultView: "compare",
  },
  play: async ({ canvas }) => {
    expect(canvas.getByText("No sections changed")).toBeVisible()
    expect(canvas.getByText("No content changes")).toBeVisible()
    expect(
      canvas.getByText(
        "These revisions have the same title, summary, body and properties. The revision reason or review status may differ.",
      ),
    ).toBeVisible()
    expect(canvas.queryByRole("region", { name: "Body" })).toBeNull()
  },
})

export const OpenFromHistory = meta.story({
  name: "Open compare from history",
  args: {
    data: pendingData,
  },
  play: async ({ canvas, userEvent }) => {
    const history = canvas.getByRole("region", { name: "History" })
    await userEvent.click(
      canvas.getByRole("button", {
        name: "Changes in Update the eligibility section",
      }),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("heading", { name: "Compare revisions", level: 2 }),
      ).toBeVisible(),
    )
    expect(history).not.toBeInTheDocument()

    await userEvent.click(
      canvas.getByRole("button", { name: "Back to page" }),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("textbox", { name: "Wiki page title" }),
      ).toHaveValue("Customer refund policy"),
    )

    const restoredHistory = canvas.getByRole("region", { name: "History" })
    await userEvent.click(
      canvas.getByRole("button", { name: "Compare" }),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("heading", { name: "Compare revisions", level: 2 }),
      ).toBeVisible(),
    )
    expect(restoredHistory).not.toBeInTheDocument()
    expect(canvas.getByText("Waiting for review")).toBeVisible()
  },
})
