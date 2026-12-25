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

const issueOptionSchema = z.object({
  value: z.string(),
  label: z.string(),
  group: z.string().optional(),
  color: z.enum(["accent", "danger", "muted"]).optional(),
})

const issuePersonSchema = z.object({
  id: z.string(),
  name: z.string(),
  avatarUrl: z.string().optional(),
  kind: z.enum(["person", "bot"]).optional(),
})

const issueAttachmentSchema = z.object({
  id: z.string(),
  filename: z.string(),
  size: z.number().optional(),
  src: z.string().optional(),
  contentType: z.string().nullable().optional(),
})

const issueCommentSchema = z.object({
  id: z.string(),
  author: z.string(),
  body: z.string(),
  createdAt: z.string(),
  attachments: z
    .array(z.union([z.string(), issueAttachmentSchema]))
    .optional(),
})

const issueSubIssueSchema = z.object({
  id: z.number(),
  title: z.string(),
  status: z.string(),
  assignee: z.string().nullable(),
})

const issueActivityEventSchema = z.discriminatedUnion("type", [
  z.object({
    id: z.string(),
    type: z.literal("created"),
    actor: z.string().nullable(),
    createdAt: z.string(),
  }),
  z.object({
    id: z.string(),
    type: z.literal("priority"),
    actor: z.string().nullable(),
    priority: z.string(),
    createdAt: z.string(),
  }),
  z.object({
    id: z.string(),
    type: z.literal("status"),
    actor: z.string().nullable(),
    from: z.string(),
    to: z.string(),
    createdAt: z.string(),
  }),
  z.object({
    id: z.string(),
    type: z.literal("attachment"),
    actor: z.string().nullable(),
    attachment: issueAttachmentSchema,
    createdAt: z.string(),
  }),
])

const issueDetailSchema = z.object({
  description: z.string().optional(),
  project: z.string().nullable().optional(),
  milestone: z.string().nullable().optional(),
  dueDate: z.string().nullable().optional(),
  events: z.array(issueActivityEventSchema).optional(),
  subIssues: z.array(issueSubIssueSchema).optional(),
  comments: z.array(issueCommentSchema).optional(),
  createdBy: z.string().nullable().optional(),
  createdAt: z.string().optional(),
})

const issueListItemSchema = z.object({
  id: z.string(),
  key: z.string(),
  title: z.string(),
  status: z.string(),
  priority: z.string().nullable().optional(),
  assignee: z.string().nullable().optional(),
  department: z.string().nullable().optional(),
  labels: z.array(z.string()).optional(),
  dueDate: z.string().nullable().optional(),
  detail: issueDetailSchema.optional(),
})

export const issues01DataSchema = z.object({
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
  issueList: z.object({
    statuses: z.array(issueOptionSchema),
    priorities: z.array(issueOptionSchema),
    projects: z.array(issueOptionSchema),
    milestones: z.array(issueOptionSchema),
    labelOptions: z.array(issueOptionSchema),
    departments: z.array(issueOptionSchema).optional(),
    people: z.array(issuePersonSchema),
    issues: z.array(issueListItemSchema),
  }),
})

export type Issues01Data = z.infer<typeof issues01DataSchema>
