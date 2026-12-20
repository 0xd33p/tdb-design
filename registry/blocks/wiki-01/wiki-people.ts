import type { WikiPerson } from "./schema"

export function findWikiPerson(
  people: WikiPerson[],
  currentUser: WikiPerson,
  id: string,
  fallbackName = "Someone",
): WikiPerson {
  if (id === currentUser.id) {
    return currentUser
  }
  return (
    people.find((person) => person.id === id) ?? { id, name: fallbackName }
  )
}
