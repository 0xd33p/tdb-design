import { z } from "zod"

import { iconNames } from "./icons"

const iconSchema = z.enum(iconNames)

const teamSchema = z.object({
  name: z.string(),
  plan: z.string(),
  logo: iconSchema.optional(),
})

const navMainSubItemSchema = z.object({
  title: z.string(),
  url: z.string(),
})

const navMainItemSchema = z.object({
  title: z.string(),
  url: z.string(),
  icon: iconSchema.optional(),
  isActive: z.boolean().optional(),
  items: z.array(navMainSubItemSchema).optional(),
})

const projectActionSchema = z.object({
  label: z.string(),
  icon: iconSchema.optional(),
  destructive: z.boolean().optional(),
  separatorBefore: z.boolean().optional(),
})

const projectSchema = z.object({
  name: z.string(),
  url: z.string(),
  icon: iconSchema.optional(),
})

const navUserMenuItemSchema = z.object({
  label: z.string(),
  icon: iconSchema.optional(),
  separatorBefore: z.boolean().optional(),
})

export const sidebar07DataSchema = z.object({
  teams: z.array(teamSchema),
  navMain: z.object({
    label: z.string(),
    items: z.array(navMainItemSchema),
  }),
  projects: z.object({
    label: z.string(),
    moreLabel: z.string(),
    actions: z.array(projectActionSchema),
    items: z.array(projectSchema),
  }),
  user: z.object({
    name: z.string(),
    email: z.string(),
    avatar: z.string(),
  }),
  userMenu: z.object({
    items: z.array(navUserMenuItemSchema),
  }),
  header: z.object({
    breadcrumb: z.object({
      parent: z.object({
        label: z.string(),
        url: z.string(),
      }),
      current: z.string(),
    }),
  }),
})

export type Sidebar07Data = z.infer<typeof sidebar07DataSchema>
