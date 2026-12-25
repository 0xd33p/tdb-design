export function formatIssueCount(count: number) {
  return `${count} ${count === 1 ? "issue" : "issues"}`
}
