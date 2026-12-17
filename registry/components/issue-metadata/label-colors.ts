export function labelDotClassName(color?: "accent" | "danger" | "muted") {
  if (color === "accent") {
    return "bg-sidebar-primary"
  }
  if (color === "danger") {
    return "bg-destructive"
  }
  return "bg-chart-2"
}
