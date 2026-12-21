import { z } from "zod"

import { iconNames } from "./icons"

const iconSchema = z.enum(iconNames)

const navMainItemSchema = z.object({
  title: z.string(),
  url: z.string(),
  icon: iconSchema.optional(),
  isActive: z.boolean().optional(),
  badge: z.number().int().nonnegative().optional(),
})

const headerActionSchema = z.object({
  label: z.string(),
  icon: iconSchema.optional(),
})

const navSecondaryItemSchema = z.object({
  title: z.string(),
  url: z.string(),
  icon: iconSchema.optional(),
})

const navUserMenuItemSchema = z.object({
  label: z.string(),
  icon: iconSchema.optional(),
  separatorBefore: z.boolean().optional(),
})

const wikiPersonSchema = z.object({
  id: z.string(),
  name: z.string(),
  avatarUrl: z.string().optional(),
})

const wikiSourceSchema = z.object({
  id: z.string(),
  title: z.string(),
  kind: z.enum(["document", "transcript", "text"]),
  scope: z.enum(["company", "department", "project"]).optional(),
})

const wikiBacklinkSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
})

const wikiPageTypeSchema = z.enum([
  "entity",
  "concept",
  "source",
  "analysis",
  "glossary",
  "guide",
])

const wikiScopeSchema = z.enum(["company", "department", "project"])

const wikiSnapshotSchema = z.object({
  title: z.string(),
  type: wikiPageTypeSchema,
  summary: z.string(),
  scope: wikiScopeSchema,
  body: z.string(),
  avoidTerms: z.array(z.string()).optional(),
})

const wikiRevisionSchema = z.object({
  id: z.string(),
  status: z.enum(["applied", "pending", "rejected"]),
  author: z.string(),
  createdAt: z.string(),
  version: z.number().int().positive().optional(),
  conflict: z.boolean().optional(),
  snapshot: wikiSnapshotSchema,
})

const wikiPageSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  type: wikiPageTypeSchema,
  summary: z.string(),
  scope: wikiScopeSchema,
  body: z.string(),
  avoidTerms: z.array(z.string()).optional(),
  updatedAt: z.string(),
  createdAt: z.string(),
  createdBy: z.string(),
  hasPending: z.boolean().optional(),
  pendingRevisionId: z.string().optional(),
  openIssueCount: z.number().int().nonnegative().optional(),
  canUpdate: z.boolean().optional(),
  sources: z.array(wikiSourceSchema),
  backlinks: z.array(wikiBacklinkSchema),
  revisions: z.array(wikiRevisionSchema),
})

export const wiki01DataSchema = z.object({
  brand: z.object({
    name: z.string(),
    url: z.string(),
    icon: iconSchema,
  }),
  user: z.object({
    name: z.string(),
    email: z.string(),
    avatar: z.string(),
  }),
  userMenu: z
    .object({
      items: z.array(navUserMenuItemSchema),
    })
    .optional(),
  navMain: z
    .object({
      items: z.array(navMainItemSchema),
    })
    .optional(),
  navWork: z
    .object({
      label: z.string().optional(),
      items: z.array(navMainItemSchema),
    })
    .optional(),
  navSecondary: z
    .object({
      items: z.array(navSecondaryItemSchema),
    })
    .optional(),
  header: z.object({
    title: z.string(),
    action: headerActionSchema.optional(),
  }),
  wiki: z.object({
    people: z.array(wikiPersonSchema),
    page: wikiPageSchema,
  }),
})

export type Wiki01Data = z.infer<typeof wiki01DataSchema>
export type WikiPageRecord = Wiki01Data["wiki"]["page"]
export type WikiRevisionRecord = WikiPageRecord["revisions"][number]
export type WikiSnapshotRecord = z.infer<typeof wikiSnapshotSchema>
export type WikiSourceRecord = WikiPageRecord["sources"][number]
export type WikiBacklinkRecord = WikiPageRecord["backlinks"][number]
export type WikiPerson = Wiki01Data["wiki"]["people"][number]
export type WikiPageType = WikiPageRecord["type"]
export type WikiScope = WikiPageRecord["scope"]
export type WikiSourceKind = WikiSourceRecord["kind"]
export type WikiRevisionStatus = WikiRevisionRecord["status"]
