import type { IssueOption } from "../types"

export function optionLabel(
  options: IssueOption[],
  value: string,
  fallback: string,
) {
  return options.find((option) => option.value === value)?.label ?? fallback
}
