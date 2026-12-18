import { z } from "zod"

import { dataTableDataSchema } from "../data-table/schema"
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

const sectionCardSchema = z.object({
  label: z.string(),
  value: z.string(),
  trend: z.object({
    value: z.string(),
    direction: z.enum(["up", "down"]),
  }),
  footer: z.object({
    title: z.string(),
    description: z.string(),
  }),
})

const chartAreaSchema = z.object({
  title: z.string(),
  description: z.string(),
  compactDescription: z.string().optional(),
  selectLabel: z.string(),
  xKey: z.string(),
  series: z.array(
    z.object({
      key: z.string(),
      label: z.string(),
    }),
  ),
  ranges: z.array(
    z.object({
      value: z.string(),
      label: z.string(),
      days: z.number(),
    }),
  ),
  defaultRange: z.string(),
  data: z.array(z.record(z.string(), z.union([z.string(), z.number()]))),
})

export const dashboardDataSchema = z.object({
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
  cards: z.array(sectionCardSchema),
  chart: chartAreaSchema,
  table: dataTableDataSchema,
})

export type DashboardData = z.infer<typeof dashboardDataSchema>
