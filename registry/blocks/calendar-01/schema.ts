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

export const calendarKindSchema = z.enum(["meeting", "visit", "event"])
export type CalendarKind = z.infer<typeof calendarKindSchema>

const calendarLabelsSchema = z.object({
  add: z.string(),
  addDescription: z.string(),
  edit: z.string(),
  editDescription: z.string(),
  delete: z.string(),
  deleteIntro: z.string(),
  deleteOutro: z.string(),
  previous: z.string(),
  next: z.string(),
  today: z.string(),
  week: z.string(),
  month: z.string(),
  rooms: z.string(),
  viewMode: z.string(),
  weekView: z.string(),
  monthView: z.string(),
  roomView: z.string(),
  allDay: z.string(),
  more: z.string(),
  onDay: z.string(),
  weekdays: z.object({
    mon: z.string(),
    tue: z.string(),
    wed: z.string(),
    thu: z.string(),
    fri: z.string(),
    sat: z.string(),
    sun: z.string(),
  }),
  kind: z.object({
    meeting: z.string(),
    visit: z.string(),
    event: z.string(),
  }),
  filters: z.object({
    filter: z.string(),
    clearFilters: z.string(),
    back: z.string(),
    kind: z.string(),
    allKinds: z.string(),
    branch: z.string(),
    allBranches: z.string(),
    room: z.string(),
    allRooms: z.string(),
  }),
  detail: z.object({
    time: z.string(),
    duration: z.string(),
    minutes: z.string(),
    place: z.string(),
    guest: z.string(),
    attendees: z.string(),
    createdBy: z.string(),
    project: z.string(),
    department: z.string(),
    note: z.string(),
  }),
  common: z.object({
    cancel: z.string(),
    save: z.string(),
    edit: z.string(),
    delete: z.string(),
    close: z.string(),
  }),
  form: z.object({
    kind: z.string(),
    title: z.string(),
    titleRequired: z.string(),
    allDay: z.string(),
    start: z.string(),
    end: z.string(),
    startTime: z.string(),
    endTime: z.string(),
    room: z.string(),
    noRoom: z.string(),
    location: z.string(),
    locationPlaceholder: z.string(),
    department: z.string(),
    noDepartment: z.string(),
    guestName: z.string(),
    guestOrg: z.string(),
    guestRequired: z.string(),
    project: z.string(),
    noProject: z.string(),
    attendees: z.string(),
    addAttendee: z.string(),
    removeAttendee: z.string(),
    searchPeople: z.string(),
    noPeople: z.string(),
    note: z.string(),
    notePlaceholder: z.string(),
    startDateRequired: z.string(),
    endDateRequired: z.string(),
    dateOrder: z.string(),
    startRequired: z.string(),
    endRequired: z.string(),
    timeOrder: z.string(),
    conflictTitle: z.string(),
    conflictBody: z.string(),
  }),
  sidebar: z.object({
    title: z.string(),
    titles: z.object({
      today: z.string(),
      tomorrow: z.string(),
      dayAfter: z.string(),
    }),
  }),
  roomBoard: z.object({
    room: z.string(),
    book: z.string(),
    noRoomsTitle: z.string(),
    noRoomsDescription: z.string(),
  }),
})

const branchSchema = z.object({
  id: z.string(),
  name: z.string(),
})

const roomSchema = z.object({
  id: z.string(),
  name: z.string(),
  branchId: z.string(),
  branchName: z.string(),
})

const departmentSchema = z.object({
  id: z.string(),
  name: z.string(),
})

const projectSchema = z.object({
  id: z.string(),
  name: z.string(),
  key: z.string().optional(),
})

const personSchema = z.object({
  id: z.string(),
  name: z.string(),
  avatarUrl: z.string().optional(),
})

const attendeeSchema = z.object({
  id: z.string(),
  name: z.string(),
  avatarUrl: z.string().optional(),
})

const entryCanSchema = z.object({
  update: z.boolean().optional(),
  delete: z.boolean().optional(),
})

const calendarEntrySchema = z.object({
  id: z.string(),
  kind: calendarKindSchema,
  title: z.string(),
  allDay: z.boolean(),
  startsAt: z.string(),
  endsAt: z.string(),
  roomId: z.string().nullable().optional(),
  roomName: z.string().nullable().optional(),
  branchId: z.string().nullable().optional(),
  branchName: z.string().nullable().optional(),
  location: z.string().nullable().optional(),
  departmentId: z.string().nullable().optional(),
  departmentName: z.string().nullable().optional(),
  guestName: z.string().nullable().optional(),
  guestOrg: z.string().nullable().optional(),
  projectId: z.string().nullable().optional(),
  projectKey: z.string().nullable().optional(),
  projectName: z.string().nullable().optional(),
  note: z.string().nullable().optional(),
  createdByName: z.string().nullable().optional(),
  attendees: z.array(attendeeSchema).optional(),
  can: entryCanSchema.optional(),
})

export const calendar01DataSchema = z.object({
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
  calendar: z.object({
    labels: calendarLabelsSchema,
    branches: z.array(branchSchema),
    rooms: z.array(roomSchema),
    departments: z.array(departmentSchema),
    projects: z.array(projectSchema),
    people: z.array(personSchema),
    entries: z.array(calendarEntrySchema),
  }),
})

export type CalendarEntry = z.infer<typeof calendarEntrySchema>
export type CalendarEntryCan = z.infer<typeof entryCanSchema>
export type CalendarKindOption = CalendarKind
export type Calendar01Data = z.infer<typeof calendar01DataSchema>
export type CalendarPerson = z.infer<typeof personSchema>
export type CalendarAttendee = z.infer<typeof attendeeSchema>
export type CalendarRoom = z.infer<typeof roomSchema>
export type CalendarBranch = z.infer<typeof branchSchema>
export type CalendarLabels = z.infer<typeof calendarLabelsSchema>

export const CALENDAR_KINDS: CalendarKind[] = ["meeting", "visit", "event"]
