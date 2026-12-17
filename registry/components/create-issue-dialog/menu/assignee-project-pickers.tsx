import { useState } from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  IssuePicker,
  PickerEmpty,
  PickerGroupLabel,
  PickerItem,
  PickerList,
  PickerSearch,
} from "./issue-menu"
import { NoAssigneeIcon, PersonIcon, ProjectIcon } from "./issue-icons"
import { optionLabel } from "./option-label"
import { initials } from "../initials"
import type { CreateIssueDialogOption, CreateIssueDialogPerson } from "../types"

function PersonAvatar({ person }: { person: CreateIssueDialogPerson }) {
  return (
    <Avatar className="size-4" aria-hidden="true">
      <AvatarFallback className="text-foreground">
        <PersonIcon
          kind={person.kind}
          avatarUrl={person.avatarUrl}
          initials={initials(person.name)}
        />
      </AvatarFallback>
    </Avatar>
  )
}

export function AssigneePicker({
  assignee,
  people,
  onChange,
}: {
  assignee: string | null
  people: CreateIssueDialogPerson[]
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
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="rounded-full"
        >
          {person ? <PersonAvatar person={person} /> : <NoAssigneeIcon />}
          {person ? person.name : "Assignee"}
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
  onChange,
}: {
  teamName: string
  project: string
  projects: CreateIssueDialogOption[]
  onChange: (value: string) => void
}) {
  return (
    <IssuePicker
      width="w-60"
      trigger={
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="rounded-full"
        >
          <ProjectIcon />
          {project ? optionLabel(projects, project, "Project") : "Project"}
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
