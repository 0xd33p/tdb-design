import { useState } from "react"
import { DiamondIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import {
  IssuePicker,
  PickerEmpty,
  PickerGroupLabel,
  PickerItem,
  PickerList,
  PickerSearch,
} from "./issue-menu"
import { NoAssigneeIcon, ProjectIcon } from "../issue-icons"
import { optionLabel } from "./option-label"
import type { IssueOption, IssuePerson } from "../types"

type PickerVariant = "pill" | "row"

const rowTriggerClassName =
  "h-7 w-fit max-w-full justify-start gap-2 rounded-full border-0 px-1 font-normal text-foreground"

function pickerTriggerProps(variant: PickerVariant) {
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

export function AssigneePicker({
  assignee,
  people,
  variant = "pill",
  onChange,
}: {
  assignee: string | null
  people: IssuePerson[]
  variant?: PickerVariant
  onChange: (value: string | null) => void
}) {
  const [query, setQuery] = useState("")
  const normalized = query.trim().toLowerCase()
  const person = people.find((candidate) => candidate.id === assignee)
  const filteredPeople = people.filter((candidate) =>
    candidate.name.toLowerCase().includes(normalized),
  )
  const showNoAssignee = "no assignee".includes(normalized)

  return (
    <IssuePicker
      trigger={
        <Button type="button" size="sm" {...pickerTriggerProps(variant)}>
          {person ? <PersonAvatar person={person} /> : <NoAssigneeIcon />}
          {variant === "row"
            ? (person?.name ?? "No assignee")
            : (person?.name ?? "Assignee")}
        </Button>
      }
    >
      {(close) => (
        <>
          <PickerSearch
            label="Assign to"
            placeholder="Assign to..."
            shortcut="A"
            value={query}
            onChange={setQuery}
          />
          <PickerList>
            {showNoAssignee ? (
              <PickerItem
                icon={<NoAssigneeIcon />}
                label="No assignee"
                selected={assignee === null}
                shortcut="0"
                onSelect={() => {
                  onChange(null)
                  setQuery("")
                  close()
                }}
              />
            ) : null}
            {filteredPeople.map((candidate) => (
              <PickerItem
                key={candidate.id}
                icon={<PersonAvatar person={candidate} />}
                label={candidate.name}
                selected={candidate.id === assignee}
                shortcut={String(people.indexOf(candidate) + 1)}
                onSelect={() => {
                  onChange(candidate.id)
                  setQuery("")
                  close()
                }}
              />
            ))}
            {!showNoAssignee && filteredPeople.length === 0 ? (
              <PickerEmpty>No people found.</PickerEmpty>
            ) : null}
          </PickerList>
        </>
      )}
    </IssuePicker>
  )
}

export function ProjectPicker({
  teamName,
  project,
  projects,
  variant = "pill",
  onChange,
}: {
  teamName: string
  project: string
  projects: IssueOption[]
  variant?: PickerVariant
  onChange: (value: string) => void
}) {
  return (
    <IssuePicker
      width="w-60"
      trigger={
        <Button type="button" size="sm" {...pickerTriggerProps(variant)}>
          <ProjectIcon />
          {variant === "row"
            ? optionLabel(projects, project, "No project")
            : project
              ? optionLabel(projects, project, "Project")
              : "Project"}
        </Button>
      }
    >
      {(close) => (
        <PickerList>
          <PickerItem
            icon={<ProjectIcon />}
            label="No project"
            selected={project === ""}
            shortcut="0"
            onSelect={() => {
              onChange("")
              close()
            }}
          />
          {projects.length > 0 ? (
            <>
              <PickerGroupLabel>Projects in {teamName}</PickerGroupLabel>
              {projects.map((option) => (
                <PickerItem
                  key={option.value}
                  icon={<ProjectIcon highlighted />}
                  label={option.label}
                  selected={option.value === project}
                  onSelect={() => {
                    onChange(option.value)
                    close()
                  }}
                />
              ))}
            </>
          ) : null}
        </PickerList>
      )}
    </IssuePicker>
  )
}

export function MilestonePicker({
  milestone,
  milestones,
  onChange,
}: {
  milestone: string | null
  milestones: IssueOption[]
  onChange: (value: string | null) => void
}) {
  const [query, setQuery] = useState("")
  const normalized = query.trim().toLowerCase()
  const filtered = milestones.filter((option) =>
    option.label.toLowerCase().includes(normalized),
  )
  const showNoMilestone = "no milestone".includes(normalized)

  return (
    <IssuePicker
      trigger={
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className={rowTriggerClassName}
        >
          <DiamondIcon className="text-warning" />
          {milestone
            ? optionLabel(milestones, milestone, "Milestone")
            : "Milestone"}
        </Button>
      }
    >
      {(close) => (
        <>
          <PickerSearch
            label="Set milestone"
            placeholder="Set milestone..."
            shortcut="M"
            value={query}
            onChange={setQuery}
          />
          <PickerList>
            {showNoMilestone ? (
              <PickerItem
                icon={<DiamondIcon className="text-muted-foreground" />}
                label="No milestone"
                selected={milestone === null}
                shortcut="0"
                onSelect={() => {
                  onChange(null)
                  setQuery("")
                  close()
                }}
              />
            ) : null}
            {filtered.map((option) => (
              <PickerItem
                key={option.value}
                icon={<DiamondIcon className="text-warning" />}
                label={option.label}
                selected={option.value === milestone}
                onSelect={() => {
                  onChange(option.value)
                  setQuery("")
                  close()
                }}
              />
            ))}
            {!showNoMilestone && filtered.length === 0 ? (
              <PickerEmpty>No milestones found.</PickerEmpty>
            ) : null}
          </PickerList>
        </>
      )}
    </IssuePicker>
  )
}
