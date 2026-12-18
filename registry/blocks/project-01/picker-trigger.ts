export type PickerVariant = "pill" | "row"

const rowTriggerClassName =
  "h-7 w-fit max-w-full justify-start gap-2 rounded-full border-0 px-1 font-normal text-foreground"

export function triggerProps(variant: PickerVariant) {
  return variant === "row"
    ? {
        variant: "ghost" as const,
        className: rowTriggerClassName,
      }
    : {
        variant: "outline" as const,
        className: "rounded-full",
      }
}
