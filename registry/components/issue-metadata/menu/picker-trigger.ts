export type PickerVariant = "pill" | "row"

export function pickerTriggerProps(variant: PickerVariant) {
  return variant === "row"
    ? {
        variant: "ghost" as const,
        className: "w-fit max-w-full justify-start",
      }
    : {
        variant: "outline" as const,
      }
}
