export type IssueOption = {
  value: string
  label: string
  group?: string
  color?: "accent" | "danger" | "muted"
}

export type IssueLabelCreator = (
  name: string,
) => IssueOption | null | Promise<IssueOption | null>

export type IssuePerson = {
  id: string
  name: string
  avatarUrl?: string
  kind?: "person" | "bot"
}
