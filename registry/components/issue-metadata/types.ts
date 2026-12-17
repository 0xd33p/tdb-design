export type IssueOption = {
  value: string
  label: string
  group?: string
  color?: "accent" | "danger" | "muted"
}

export type IssuePerson = {
  id: string
  name: string
  avatarUrl?: string
  kind?: "person" | "bot"
}
