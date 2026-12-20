import { expect, fn, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { expectWorkspaceViewportLocked } from "../../../.storybook/workspace-layout"
import rawData from "./data.json"
import { wiki01DataSchema } from "./schema"
import { Wiki01 } from "./wiki-01"

const pendingData = wiki01DataSchema.parse({
  ...rawData,
  wiki: {
    ...rawData.wiki,
    page: {
      ...rawData.wiki.page,
      hasPending: true,
      pendingRevisionId: "rev-pending",
      revisions: [
        {
          id: "rev-pending",
          status: "pending",
          author: "maya-johnson",
          createdAt: "3h ago",
          reason: "Update the eligibility section",
          conflict: false,
        },
        ...rawData.wiki.page.revisions,
      ],
    },
  },
})

const glossaryData = wiki01DataSchema.parse({
  ...rawData,
  wiki: {
    ...rawData.wiki,
    page: {
      ...rawData.wiki.page,
      id: "page-refund",
      slug: "refund",
      title: "Refund",
      type: "glossary",
      summary:
        "Glossary term for money returned to a customer after a cancelled plan.",
      body: "Money returned to a customer after a plan is cancelled. Use **refund** in customer-facing writing.",
      avoidTerms: ["money back", "reimbursement"],
      updatedAt: "10 Dec 2026",
      createdBy: "luyen-bui",
      sources: [],
      backlinks: [],
      revisions: [
        {
          id: "rev-glossary-1",
          status: "applied",
          author: "luyen-bui",
          createdAt: "5d ago",
          reason: "Add preferred term and avoided alternatives",
          conflict: false,
        },
      ],
    },
  },
})

const readOnlyData = wiki01DataSchema.parse({
  ...rawData,
  wiki: {
    ...rawData.wiki,
    page: {
      ...rawData.wiki.page,
      canUpdate: false,
    },
  },
})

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

export const WikiPage = meta.story({
  name: "Wiki page",
  play: async ({ args, canvas, userEvent }) => {
    expect(
      canvas.getByRole("heading", { name: "Wiki", level: 1 }),
    ).toBeVisible()
    const newPage = canvas.getByRole("button", { name: "New page" })
    expect(newPage.closest("header")).not.toBeNull()
    await userEvent.click(newPage)
    expect(args.onCreatePage).toHaveBeenCalledTimes(1)
    const breadcrumb = canvas.getByRole("navigation", { name: "breadcrumb" })
    expect(breadcrumb).toHaveTextContent("Wiki")
    expect(breadcrumb).toHaveTextContent("Customer refund policy")
    expect(
      canvas.getByRole("button", { name: "Luyen Bui account menu" }),
    ).toBeVisible()
    if (!window.matchMedia("(max-width: 767px)").matches) {
      expect(
        canvas.getByRole("button", { name: /luyen@example\.com/i }),
      ).toBeVisible()
      expectWorkspaceViewportLocked()
      const sidebar = document.querySelector(
        '[data-slot="sidebar"][data-state]',
      )
      const wikiLink = canvas
        .getAllByRole("link", { name: "Wiki" })
        .find(
          (item) => item.getAttribute("data-slot") === "sidebar-menu-button",
        )
      expect(wikiLink).toHaveAttribute("data-active")
      const rail = document.querySelector<HTMLButtonElement>(
        '[data-slot="sidebar-rail"]',
      )
      expect(sidebar).toHaveAttribute("data-state", "expanded")
      expect(rail).not.toBeNull()
      if (rail) {
        await userEvent.click(rail)
        await waitFor(() =>
          expect(sidebar).toHaveAttribute("data-state", "collapsed"),
        )
        await userEvent.click(rail)
        await waitFor(() =>
          expect(sidebar).toHaveAttribute("data-state", "expanded"),
        )
      }
    }

    const title = canvas.getByRole("textbox", { name: "Wiki page title" })
    expect(title).toHaveValue("Customer refund policy")
    expect(canvas.getByRole("textbox", { name: "Page summary" })).toHaveValue(
      "When a customer can get a refund and who approves it.",
    )
    const bodyEditor = canvas.getByRole("textbox", { name: "Wiki page body" })
    expect(bodyEditor).toBeVisible()
    await waitFor(() => expect(bodyEditor).toHaveTextContent("Eligibility"))
    await waitFor(() =>
      expect(bodyEditor).toHaveTextContent(
        "Finance replies within two business days.",
      ),
    )
    expect(
      canvas.getByText(
        "Link another page with [[slug]] and cite a source with [^src:<id>].",
      ),
    ).toBeVisible()

    const properties = canvas.getByRole("complementary", {
      name: "Wiki page properties",
    })
    expect(properties).toHaveTextContent("Guide")
    expect(properties).toHaveTextContent("Company")
    expect(properties).toHaveTextContent("18 Dec 2026")
    expect(properties).toHaveTextContent("Maya Johnson")
    expect(properties).toHaveTextContent("/customer-refund-policy")
    expect(canvas.getByRole("region", { name: "Sources" })).toHaveTextContent(
      "Finance handbook 2026",
    )
    expect(canvas.getByRole("region", { name: "Sources" })).toHaveTextContent(
      "Support call — 14 Nov",
    )
    expect(
      canvas.getByRole("region", { name: "Linked from" }),
    ).toHaveTextContent("Support escalation matrix")

    const history = canvas.getByRole("region", { name: "History" })
    expect(history).toHaveTextContent("2 revisions")
    expect(history).toHaveTextContent("Clarify refund window and eligibility")
    expect(history).toHaveTextContent("Applied")
    expect(canvas.getByRole("button", { name: "Save page" })).toBeDisabled()
    expect(
      canvas.getByRole("textbox", { name: "Revision reason" }),
    ).toBeVisible()
    expect(
      canvas.queryByText("A change to this page is waiting for review"),
    ).toBeNull()
  },
})

export const SaveRevision = meta.story({
  name: "Save revision",
  play: async ({ canvas, userEvent }) => {
    const title = canvas.getByRole("textbox", { name: "Wiki page title" })
    const history = canvas.getByRole("region", { name: "History" })
    const save = canvas.getByRole("button", { name: "Save page" })
    expect(save).toBeDisabled()
    const reason = canvas.getByRole("textbox", { name: "Revision reason" })
    await userEvent.type(reason, "Update title for clarity")
    await waitFor(() => expect(save).toBeEnabled())
    await userEvent.clear(title)
    await userEvent.type(title, "Customer refund policy updated")
    await userEvent.click(save)
    await waitFor(() =>
      expect(history).toHaveTextContent("Update title for clarity"),
    )
    expect(history).toHaveTextContent("3 revisions")
    expect(history).toHaveTextContent("Luyen Bui edited")
    expect(reason).toHaveValue("")
    expect(
      canvas.getByRole("complementary", { name: "Wiki page properties" }),
    ).toHaveTextContent("Just now")
    expect(
      canvas.queryByText("A change to this page is waiting for review"),
    ).toBeNull()
  },
})

export const PendingReview = meta.story({
  name: "Pending review",
  args: {
    data: pendingData,
    onReviewPending: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    const banner = canvas.getByRole("alert")
    expect(banner).toHaveTextContent(
      "A change to this page is waiting for review",
    )
    expect(banner).toHaveTextContent(
      "The content below is the approved version.",
    )
    expect(
      canvas.getByRole("textbox", { name: "Wiki page title" }),
    ).toHaveValue("Customer refund policy")
    expect(
      canvas.getByRole("complementary", { name: "Wiki page properties" }),
    ).toHaveTextContent("Waiting for review")
    const history = canvas.getByRole("region", { name: "History" })
    expect(history).toHaveTextContent("Maya Johnson edited")
    expect(history).toHaveTextContent("Update the eligibility section")
    expect(history).toHaveTextContent("Waiting")
    await userEvent.click(canvas.getByRole("button", { name: "Review" }))
    expect(args.onReviewPending).toHaveBeenCalledWith("rev-pending")
  },
})

export const Glossary = meta.story({
  name: "Glossary",
  args: {
    data: glossaryData,
  },
  play: async ({ canvas }) => {
    expect(canvas.getByRole("textbox", { name: "Wiki page title" })).toHaveValue(
      "Refund",
    )
    const avoidTerms = canvas.getByRole("region", { name: "Terms to avoid" })
    expect(avoidTerms).toHaveTextContent("money back")
    expect(avoidTerms).toHaveTextContent("reimbursement")
    expect(
      canvas.getByRole("complementary", { name: "Wiki page properties" }),
    ).toHaveTextContent("Glossary")
    expect(canvas.getByRole("region", { name: "Sources" })).toHaveTextContent(
      "No source is cited yet.",
    )
    expect(
      canvas.getByRole("region", { name: "Linked from" }),
    ).toHaveTextContent("No page links here yet.")
  },
})

export const ConflictReview = meta.story({
  name: "Conflict review",
  play: async ({ args, canvas, userEvent }) => {
    const title = canvas.getByRole("textbox", { name: "Wiki page title" })
    const conflict = canvas.getByRole("checkbox", {
      name: "Mark as a conflict",
    })
    await userEvent.click(conflict)
    await expect(conflict).toBeChecked()
    await userEvent.clear(title)
    await userEvent.type(title, "Draft refund policy")
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Revision reason" }),
      "Rewrite eligibility section",
    )
    await userEvent.click(canvas.getByRole("button", { name: "Save page" }))
    await waitFor(() =>
      expect(canvas.getByRole("alert")).toHaveTextContent(
        "A change to this page is waiting for review",
      ),
    )
    expect(title).toHaveValue("Customer refund policy")
    const history = canvas.getByRole("region", { name: "History" })
    expect(history).toHaveTextContent("Rewrite eligibility section")
    expect(history).toHaveTextContent("Waiting")
    expect(history).toHaveTextContent("Conflict")
    expect(
      canvas.getByRole("complementary", { name: "Wiki page properties" }),
    ).toHaveTextContent("Waiting for review")
    await userEvent.click(canvas.getByRole("button", { name: "Review" }))
    expect(args.onReviewPending).toHaveBeenCalledWith("revision-3")
  },
})

export const ReadOnly = meta.story({
  name: "Read only",
  args: {
    data: readOnlyData,
  },
  play: async ({ canvas }) => {
    const title = canvas.getByRole("textbox", { name: "Wiki page title" })
    expect(title).toHaveAttribute("readonly")
    expect(
      canvas.getByRole("textbox", { name: "Wiki page body" }),
    ).toHaveAttribute("contenteditable", "false")
    expect(
      canvas.queryByRole("textbox", { name: "Revision reason" }),
    ).toBeNull()
    expect(canvas.queryByRole("button", { name: "Save page" })).toBeNull()
    expect(
      canvas.getByRole("region", { name: "History" }),
    ).toHaveTextContent("Clarify refund window and eligibility")
  },
})
