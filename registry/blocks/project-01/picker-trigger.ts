export type PickerVariant = "pill" | "row"

export function triggerProps(variant: PickerVariant) {
  return variant === "row"
    ? {
        variant: "ghost" as const,
        className: "w-fit max-w-full justify-start",
      }
    : {
        variant: "outline" as const,
      }
}
