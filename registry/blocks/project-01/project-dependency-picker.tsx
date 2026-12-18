"use client"

import {
  CheckIcon,
  CircleMinusIcon,
  CirclePlusIcon,
  GitBranchIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ProjectIcon } from "@/registry/components/issue-metadata/issue-icons"
import type { IssueOption } from "@/registry/components/issue-metadata/types"
import { triggerProps, type PickerVariant } from "./picker-trigger"
import type { ProjectDependency } from "./schema"

const dependencyOptions = [
  { type: "blocked-by", label: "Blocked by...", icon: <CircleMinusIcon /> },
  { type: "blocking", label: "Blocking...", icon: <CirclePlusIcon /> },
] as const

export function DependencyPicker({
  dependencies,
  projects,
  variant = "pill",
  onChange,
}: {
  dependencies: ProjectDependency[]
  projects: IssueOption[]
  variant?: PickerVariant
  onChange: (value: ProjectDependency[]) => void
}) {
  const label =
    dependencies.length === 0
      ? "Dependencies"
      : `${dependencies.length} ${dependencies.length === 1 ? "dependency" : "dependencies"}`

  function toggle(type: ProjectDependency["type"], projectId: string) {
    const exists = dependencies.some(
      (dependency) =>
        dependency.type === type && dependency.projectId === projectId,
    )
    onChange(
      exists
        ? dependencies.filter(
            (dependency) =>
              dependency.type !== type || dependency.projectId !== projectId,
          )
        : [...dependencies, { type, projectId }],
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button type="button" size="sm" {...triggerProps(variant)} />}
      >
        <GitBranchIcon />
        {label}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" sideOffset={6} className="w-52">
        {dependencyOptions.map((option) => (
          <DropdownMenuSub key={option.type}>
            <DropdownMenuSubTrigger>
              {option.icon}
              {option.label}
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent className="w-64">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Your projects</DropdownMenuLabel>
                {projects.length === 0 ? (
                  <div className="px-2 py-4 text-center text-sm text-muted-foreground">
                    No other projects yet.
                  </div>
                ) : (
                  projects.map((project) => {
                    const selected = dependencies.some(
                      (dependency) =>
                        dependency.type === option.type &&
                        dependency.projectId === project.value,
                    )
                    return (
                      <DropdownMenuItem
                        key={project.value}
                        onClick={() => toggle(option.type, project.value)}
                      >
                        <ProjectIcon highlighted />
                        <span className="min-w-0 flex-1 truncate">
                          {project.label}
                        </span>
                        {selected ? <CheckIcon className="size-4" /> : null}
                      </DropdownMenuItem>
                    )
                  })
                )}
              </DropdownMenuGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
