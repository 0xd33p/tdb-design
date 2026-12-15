import { z } from "zod"

import { dataTableDataSchema } from "@/registry/components/data-table/schema"
import { iconNames } from "./icons"

const iconSchema = z.enum(iconNames)

const navMainItemSchema = z.object({
  title: z.string(),
  url: z.string(),
  icon: iconSchema.optional(),
})

const navMainActionSchema = z.object({
  label: z.string(),
  icon: iconSchema.optional(),
})

const navDocumentsItemSchema = z.object({
  name: z.string(),
  url: z.string(),
  icon: iconSchema.optional(),
})

const navDocumentsActionSchema = z.object({
  label: z.string(),
  icon: iconSchema.optional(),
  destructive: z.boolean().optional(),
  separatorBefore: z.boolean().optional(),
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
  userMenu: z.object({
    items: z.array(navUserMenuItemSchema),
  }),
  navMain: z.object({
    createAction: navMainActionSchema.optional(),
    secondaryAction: navMainActionSchema.optional(),
    items: z.array(navMainItemSchema),
  }),
  navDocuments: z.object({
    label: z.string(),
    moreLabel: z.string(),
    actions: z.array(navDocumentsActionSchema),
    items: z.array(navDocumentsItemSchema),
  }),
  navSecondary: z.object({
    items: z.array(navSecondaryItemSchema),
  }),
  header: z.object({
    title: z.string(),
  }),
  cards: z.array(sectionCardSchema),
  chart: chartAreaSchema,
  table: dataTableDataSchema,
})

export type DashboardData = z.infer<typeof dashboardDataSchema>
