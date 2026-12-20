import { createContext, useContext } from "react"

import type {
  WikiPageType,
  WikiRevisionStatus,
  WikiScope,
  WikiSourceKind,
} from "./schema"

export type WikiLabels = {
  common: {
    someone: string
    pageType: Record<WikiPageType, string>
    scope: Record<WikiScope, string>
    sourceKind: Record<WikiSourceKind, string>
    revisionStatus: Record<WikiRevisionStatus, string>
    conflict: string
    waitingForReview: string
    justNow: string
    now: string
  }
  page: {
    pendingTitle: string
    pendingDescription: string
    pendingReview: string
    editPage: string
    savePage: string
    cancelEdit: string
    titleAria: string
    titlePlaceholder: string
    summaryAria: string
    summaryPlaceholder: string
    bodyAria: string
    bodyPlaceholder: string
    bodyHint: string
    termsToAvoid: string
    reasonAria: string
    reasonPlaceholder: string
    conflictLabel: string
    conflictHint: string
  }
  properties: {
    ariaLabel: string
    heading: string
    updated: string
    createdBy: string
    slug: string
    health: string
    openIssueOne: string
    openIssueMany: string
    sources: string
    noSources: string
    linkedFrom: string
    noBacklinks: string
  }
  history: {
    heading: string
    revisionCountOne: string
    revisionCountMany: string
    compare: string
    noRevisions: string
    edited: string
    changesIn: string
    changesButton: string
    restore: string
    restoreAria: string
  }
  compare: {
    backToPage: string
    heading: string
    description: string
    noRevisionsTitle: string
    noRevisionsDescription: string
    pendingDescription: string
    reviewChange: string
    base: string
    compare: string
    createdVersion: string
    swap: string
    diffView: string
    split: string
    unified: string
    noSectionsChanged: string
    sectionsChangedOne: string
    sectionsChangedMany: string
    additionsCount: string
    removalsCount: string
    changeCountsAria: string
    changes: string
    unchanged: string
    noContentChangesTitle: string
    noContentChangesDescription: string
    title: string
    summary: string
    body: string
    properties: string
    termsToAvoid: string
    type: string
    scope: string
    added: string
    modified: string
    removed: string
    removedPrefix: string
    addedPrefix: string
    showUnchangedOne: string
    showUnchangedMany: string
    hideUnchangedOne: string
    hideUnchangedMany: string
  }
}

export const defaultWikiLabels: WikiLabels = {
  common: {
    someone: "Someone",
    pageType: {
      entity: "Entity",
      concept: "Concept",
      source: "Source",
      analysis: "Analysis",
      glossary: "Glossary",
      guide: "Guide",
    },
    scope: {
      company: "Company",
      department: "Department",
      project: "Project",
    },
    sourceKind: {
      document: "Document",
      transcript: "Transcript",
      text: "Pasted text",
    },
    revisionStatus: {
      applied: "Applied",
      pending: "Waiting",
      rejected: "Rejected",
    },
    conflict: "Conflict",
    waitingForReview: "Waiting for review",
    justNow: "Just now",
    now: "now",
  },
  page: {
    pendingTitle: "A change to this page is waiting for review",
    pendingDescription: "The content below is the approved version.",
    pendingReview: "Review",
    editPage: "Edit page",
    savePage: "Save page",
    cancelEdit: "Cancel",
    titleAria: "Wiki page title",
    titlePlaceholder: "Page title",
    summaryAria: "Page summary",
    summaryPlaceholder: "One line that describes the page",
    bodyAria: "Wiki page body",
    bodyPlaceholder: "Write the page, or type / for commands...",
    bodyHint:
      "Link another page with [[slug]] and cite a source with [^src:<id>].",
    termsToAvoid: "Terms to avoid",
    reasonAria: "Revision reason",
    reasonPlaceholder: "Why does this page change?",
    conflictLabel: "Mark as a conflict",
    conflictHint:
      "Every save adds a revision. A conflict waits for a reviewer instead of changing the page.",
  },
  properties: {
    ariaLabel: "Wiki page properties",
    heading: "Properties",
    updated: "Updated",
    createdBy: "Created by",
    slug: "Slug",
    health: "Health",
    openIssueOne: "1 open issue",
    openIssueMany: "{{count}} open issues",
    sources: "Sources",
    noSources: "No source is cited yet.",
    linkedFrom: "Linked from",
    noBacklinks: "No page links here yet.",
  },
  history: {
    heading: "History",
    revisionCountOne: "1 revision",
    revisionCountMany: "{{count}} revisions",
    compare: "Compare",
    noRevisions: "No revisions yet.",
    edited: "edited",
    changesIn: "Changes in {{reason}}",
    changesButton: "Changes",
    restore: "Restore this revision",
    restoreAria: "Restore this revision from {{date}}",
  },
  compare: {
    backToPage: "Back to page",
    heading: "Compare revisions",
    description: "{{title}} · Choose two revisions to see what changed.",
    noRevisionsTitle: "No revisions to compare",
    noRevisionsDescription:
      "Save this page once to start keeping comparable revisions.",
    pendingDescription:
      "You are comparing the approved page with the pending revision.",
    reviewChange: "Review change",
    base: "Base",
    compare: "Compare",
    createdVersion: "Created version",
    swap: "Swap",
    diffView: "Diff view",
    split: "Split",
    unified: "Unified",
    noSectionsChanged: "No sections changed",
    sectionsChangedOne: "1 section changed",
    sectionsChangedMany: "{{count}} sections changed",
    additionsCount: "{{count}} additions",
    removalsCount: "{{count}} removals",
    changeCountsAria: "{{additions}} additions, {{removals}} removals",
    changes: "Changes",
    unchanged: "Unchanged: {{sections}}",
    noContentChangesTitle: "No content changes",
    noContentChangesDescription:
      "These revisions have the same title, summary, body and properties. The revision reason or review status may differ.",
    title: "Title",
    summary: "Summary",
    body: "Body",
    properties: "Properties",
    termsToAvoid: "Terms to avoid",
    type: "Type",
    scope: "Scope",
    added: "Added",
    modified: "Modified",
    removed: "Removed",
    removedPrefix: "Removed: ",
    addedPrefix: "Added: ",
    showUnchangedOne: "Show {{count}} unchanged block",
    showUnchangedMany: "Show {{count}} unchanged blocks",
    hideUnchangedOne: "Hide {{count}} unchanged block",
    hideUnchangedMany: "Hide {{count}} unchanged blocks",
  },
}

export const WikiLabelsContext = createContext<WikiLabels>(defaultWikiLabels)

export function useWikiLabels() {
  return useContext(WikiLabelsContext)
}

export function formatWikiLabel(
  template: string,
  values: Record<string, string | number>,
) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  )
}
