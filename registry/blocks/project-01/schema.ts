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

const optionSchema = z.object({
  value: z.string(),
  label: z.string(),
  group: z.string().optional(),
  color: z.enum(["accent", "danger", "muted"]).optional(),
})

const personSchema = z.object({
  id: z.string(),
  name: z.string(),
  avatarUrl: z.string().optional(),
  kind: z.enum(["person", "bot"]).optional(),
})

const projectMilestoneSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().optional(),
  targetDate: z.string().nullable().optional(),
})

const projectDependencySchema = z.object({
  type: z.enum(["blocked-by", "blocking"]),
  projectId: z.string(),
})

const projectIssueSchema = z.object({
  id: z.string(),
  key: z.string(),
  title: z.string(),
  status: z.string(),
  priority: z.string().nullable().optional(),
  assignee: z.string().nullable().optional(),
  labels: z.array(z.string()).optional(),
  dueDate: z.string().nullable().optional(),
  milestone: z.string().nullable().optional(),
})

const projectAttachmentSchema = z.object({
  id: z.string(),
  filename: z.string(),
  size: z.number().optional(),
  src: z.string().optional(),
  contentType: z.string().nullable().optional(),
})

const projectEventSchema = z.discriminatedUnion("type", [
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
    attachment: projectAttachmentSchema,
    createdAt: z.string(),
  }),
])

const projectCommentSchema = z.object({
  id: z.string(),
  author: z.string(),
  body: z.string(),
  createdAt: z.string(),
  attachments: z
    .array(z.union([z.string(), projectAttachmentSchema]))
    .optional(),
})

const projectSchema = z.object({
  id: z.string(),
  name: z.string(),
  summary: z.string(),
  status: z.string(),
  priority: z.string().nullable().optional(),
  health: z.string(),
  lead: z.string().nullable().optional(),
  members: z.array(z.string()).optional(),
  startDate: z.string().nullable().optional(),
  targetDate: z.string().nullable().optional(),
  labels: z.array(z.string()).optional(),
  dependencies: z.array(projectDependencySchema).optional(),
  description: z.string().optional(),
  milestones: z.array(projectMilestoneSchema).optional(),
  issues: z.array(projectIssueSchema).optional(),
  events: z.array(projectEventSchema).optional(),
  comments: z.array(projectCommentSchema).optional(),
  subscribed: z.boolean().optional(),
  createdBy: z.string().nullable().optional(),
  createdAt: z.string().optional(),
})

const projectListSchema = z.object({
  projectStatuses: z.array(optionSchema),
  healthOptions: z.array(optionSchema),
  issueStatuses: z.array(optionSchema),
  priorities: z.array(optionSchema),
  labelOptions: z.array(optionSchema),
  people: z.array(personSchema),
  projects: z.array(projectSchema),
})

export const project01DataSchema = z.object({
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
  projectList: projectListSchema,
})

export type ProjectMilestone = z.infer<typeof projectMilestoneSchema>
export type ProjectDependency = z.infer<typeof projectDependencySchema>
export type ProjectIssue = z.infer<typeof projectIssueSchema>
export type ProjectEvent = z.infer<typeof projectEventSchema>
export type ProjectComment = z.infer<typeof projectCommentSchema>
export type Project = z.infer<typeof projectSchema>
export type Project01Data = z.infer<typeof project01DataSchema>
