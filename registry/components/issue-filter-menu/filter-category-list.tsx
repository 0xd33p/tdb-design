import {
  BotIcon,
  Building2Icon,
  ChevronRightIcon,
  CircleDashedIcon,
  UserRoundIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"

export type FilterCategory = "status" | "assignee" | "agent" | "department"

export type FilterCategoryOption = {
  value: FilterCategory
  label: string
}

type FilterCategoryListProps = {
  categories: FilterCategoryOption[]
  onSelect: (category: FilterCategory) => void
}

export function FilterCategoryList({
  categories,
  onSelect,
}: FilterCategoryListProps) {
  return (
    <>
      {categories.map((category) => {
        const Icon =
          category.value === "status"
            ? CircleDashedIcon
            : category.value === "assignee"
              ? UserRoundIcon
              : category.value === "agent"
                ? BotIcon
                : Building2Icon
        return (
          <Button
            key={category.value}
            type="button"
            variant="ghost"
            className="w-full justify-start"
            onClick={() => onSelect(category.value)}
          >
            <Icon className="text-muted-foreground" />
            <span>{category.label}</span>
            <ChevronRightIcon className="ml-auto text-muted-foreground" />
          </Button>
        )
      })}
      {categories.length === 0 ? (
        <div className="py-2 text-center text-muted-foreground">
          No filters found.
        </div>
      ) : null}
    </>
  )
}
