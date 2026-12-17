import { z } from "zod"

import { iconNames } from "./icons"

const iconSchema = z.enum(iconNames)

const navMainItemSchema = z.object({
  title: z.string(),
  url: z.string(),
  icon: iconSchema.optional(),
  isActive: z.boolean().optional(),
})

const navMainActionSchema = z.object({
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

const issueListItemSchema = z.object({
  id: z.string(),
  key: z.string(),
  title: z.string(),
  status: z.string(),
  priority: z.string().nullable().optional(),
  assignee: z.string().nullable().optional(),
  labels: z.array(z.string()).optional(),
  dueDate: z.string().nullable().optional(),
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
  userMenu: z.object({
    items: z.array(navUserMenuItemSchema),
  }),
  navMain: z.object({
    createAction: navMainActionSchema.optional(),
    items: z.array(navMainItemSchema),
  }),
  navSecondary: z.object({
    items: z.array(navSecondaryItemSchema),
  }),
  header: z.object({
    title: z.string(),
  }),
  issueList: z.object({
    statuses: z.array(issueOptionSchema),
    priorities: z.array(issueOptionSchema),
    projects: z.array(issueOptionSchema),
    labelOptions: z.array(issueOptionSchema),
    people: z.array(issuePersonSchema),
    issues: z.array(issueListItemSchema),
  }),
})

export type Issues01Data = z.infer<typeof issues01DataSchema>
