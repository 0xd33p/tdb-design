import rawData from "./data.json"
import { wiki01DataSchema } from "./schema"

export const defaultData = wiki01DataSchema.parse(rawData)

const pendingBody = rawData.wiki.page.body
  .replace("**30 days**", "**14 days**")
  .replace(
    "- The request comes from the account owner.",
    "- The request comes from the account owner.\n- The original invoice number is included.",
  )

const glossarySummary =
  "Glossary term for money returned to a customer after a cancelled plan."
const glossaryBody =
  "Money returned to a customer after a plan is cancelled. Use **refund** in customer-facing writing."
const glossaryAvoidTerms = ["money back", "reimbursement"]
const glossarySnapshot = {
  title: "Refund",
  type: "glossary",
  summary: glossarySummary,
  scope: "company",
  body: glossaryBody,
  avoidTerms: glossaryAvoidTerms,
}

export const pendingData = wiki01DataSchema.parse({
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
          snapshot: {
            title: rawData.wiki.page.title,
            type: rawData.wiki.page.type,
            summary: rawData.wiki.page.summary,
            scope: rawData.wiki.page.scope,
            body: pendingBody,
          },
        },
        ...rawData.wiki.page.revisions,
      ],
    },
  },
})

export const glossaryData = wiki01DataSchema.parse({
  ...rawData,
  wiki: {
    ...rawData.wiki,
    page: {
      ...rawData.wiki.page,
      id: "page-refund",
      slug: "refund",
      title: "Refund",
      type: "glossary",
      summary: glossarySummary,
      body: glossaryBody,
      avoidTerms: glossaryAvoidTerms,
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
          snapshot: glossarySnapshot,
        },
      ],
    },
  },
})

export const readOnlyData = wiki01DataSchema.parse({
  ...rawData,
  wiki: {
    ...rawData.wiki,
    page: {
      ...rawData.wiki.page,
      canUpdate: false,
    },
  },
})

export const compareGlossaryData = wiki01DataSchema.parse({
  ...glossaryData,
  wiki: {
    ...glossaryData.wiki,
    page: {
      ...glossaryData.wiki.page,
      revisions: [
        {
          id: "rev-glossary-2",
          status: "applied",
          author: "maya-johnson",
          createdAt: "5d ago",
          reason: "Make refund the preferred glossary term",
          conflict: false,
          snapshot: glossarySnapshot,
        },
        {
          id: "rev-glossary-old",
          status: "applied",
          author: "luyen-bui",
          createdAt: "2w ago",
          reason: "Add the first glossary entry",
          conflict: false,
          snapshot: {
            title: "Refund",
            type: "concept",
            summary: "Money returned to a customer after a cancelled plan.",
            scope: "department",
            body: "Money returned to a customer after a plan is cancelled.",
            avoidTerms: ["money back"],
          },
        },
      ],
    },
  },
})

const unchangedSnapshot = rawData.wiki.page.revisions[0].snapshot

export const noChangesData = wiki01DataSchema.parse({
  ...rawData,
  wiki: {
    ...rawData.wiki,
    page: {
      ...rawData.wiki.page,
      revisions: [
        {
          id: "rev-same-2",
          status: "applied",
          author: "luyen-bui",
          createdAt: "2d ago",
          reason: "Keep the approved wording",
          conflict: false,
          snapshot: unchangedSnapshot,
        },
        {
          id: "rev-same-1",
          status: "applied",
          author: "maya-johnson",
          createdAt: "1w ago",
          reason: "Add process steps and Finance source",
          conflict: false,
          snapshot: unchangedSnapshot,
        },
      ],
    },
  },
})
