import type { CreateIssueDialogOption } from "../types"

export function optionLabel(
  options: CreateIssueDialogOption[],
  value: string,
  fallback: string,
) {
  return options.find((option) => option.value === value)?.label ?? fallback
}
