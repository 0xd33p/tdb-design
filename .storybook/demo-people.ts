import type { IssuePerson } from "../registry/components/issue-metadata/types"

export const demoPeople: IssuePerson[] = [
  { id: "luyen-bui", name: "Luyen Bui", avatarUrl: "/avatars/person-1.webp" },
  { id: "eddie-lake", name: "Eddie Lake", avatarUrl: "/avatars/person-2.webp" },
  {
    id: "jamik-tashpulatov",
    name: "Jamik Tashpulatov",
    avatarUrl: "/avatars/person-3.webp",
  },
  {
    id: "emily-whalen",
    name: "Emily Whalen",
    avatarUrl: "/avatars/person-4.webp",
  },
  {
    id: "maya-johnson",
    name: "Maya Johnson",
    avatarUrl: "/avatars/person-5.webp",
  },
  {
    id: "carlos-rodriguez",
    name: "Carlos Rodriguez",
    avatarUrl: "/avatars/person-6.webp",
  },
  {
    id: "sarah-chen",
    name: "Sarah Chen",
    avatarUrl: "/avatars/person-7.webp",
  },
  { id: "linear", name: "Linear", kind: "bot" },
]

export const demoPhotos = demoPeople.flatMap((person) =>
  person.avatarUrl
    ? [{ name: person.name, avatarUrl: person.avatarUrl }]
    : [],
)

export const demoAvatarByName = Object.fromEntries(
  demoPhotos.map((person) => [person.name, person.avatarUrl]),
) as Record<string, string>
