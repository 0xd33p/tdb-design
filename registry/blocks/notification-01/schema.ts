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

const headerActionSchema = z.object({
  label: z.string(),
  icon: iconSchema.optional(),
})

const notificationPersonSchema = z.object({
  id: z.string(),
  name: z.string(),
  avatarUrl: z.string().optional(),
  kind: z.enum(["person", "bot"]).optional(),
})

const notificationBaseFields = {
  id: z.string(),
  actor: z.string(),
  createdAt: z.string(),
  group: z.string(),
  unread: z.boolean().optional(),
}

const notificationIssueSchema = z.object({
  key: z.string().optional(),
  title: z.string(),
})

const notificationBaseSchema = z.object({
  ...notificationBaseFields,
  issue: notificationIssueSchema,
})

const notificationItemSchema = z.discriminatedUnion("type", [
  notificationBaseSchema.extend({
    type: z.literal("mention"),
    comment: z.string(),
  }),
  notificationBaseSchema.extend({
    type: z.literal("comment"),
    comment: z.string(),
  }),
  notificationBaseSchema.extend({
    type: z.literal("assigned"),
  }),
  notificationBaseSchema.extend({
    type: z.literal("status"),
    from: z.string(),
    to: z.string(),
  }),
  z.object({
    ...notificationBaseFields,
    type: z.literal("notice"),
    title: z.string(),
    body: z.string().optional(),
  }),
])

const notificationFilterSchema = z.enum([
  "all",
  "mention",
  "comment",
  "assigned",
  "status",
  "notice",
])

export const notification01DataSchema = z.object({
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
  notifications: z.object({
    people: z.array(notificationPersonSchema),
    filters: z.array(
      z.object({
        value: notificationFilterSchema,
        label: z.string(),
      }),
    ),
    groups: z.array(
      z.object({
        id: z.string(),
        label: z.string(),
        icon: iconSchema.optional(),
      }),
    ),
    items: z.array(notificationItemSchema),
    labels: z.object({
      unreadOnly: z.string(),
      emptyTitle: z.string(),
      emptyDescription: z.string(),
      emptyFilterTitle: z.string(),
      emptyFilterDescription: z.string(),
      clearFilters: z.string(),
      someone: z.string(),
      markRead: z.string(),
      markUnread: z.string(),
      expand: z.string(),
      collapse: z.string(),
      searchPlaceholder: z.string(),
      searchLabel: z.string(),
      filterLabel: z.string(),
      allNotifications: z.string(),
      actions: z.object({
        mention: z.string(),
        comment: z.string(),
        assigned: z.string(),
        status: z.string(),
      }),
    }),
  }),
})

export type NotificationFilter = z.infer<typeof notificationFilterSchema>
export type NotificationItem = z.infer<typeof notificationItemSchema>
export type NotificationPerson = z.infer<typeof notificationPersonSchema>
export type Notification01Data = z.infer<typeof notification01DataSchema>
