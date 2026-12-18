"use client"

import { useId, useState } from "react"
import {
  CalendarIcon,
  ChevronDownIcon,
  PlayIcon,
  UserRoundIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { optionLabel } from "@/registry/components/issue-metadata/menu/option-label"
import {
  IssuePicker,
  PickerEmpty,
  PickerItem,
  PickerList,
  PickerSearch,
} from "@/registry/components/issue-metadata/menu/issue-menu"
import {
  PriorityPicker,
  StatusPicker,
} from "@/registry/components/issue-metadata/menu/status-priority-pickers"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import { HealthIcon } from "./project-shared"
import {
  formatTargetDate,
  parseProjectDate,
  toDateValue,
} from "./project-utils"
import type { Project } from "./schema"

const rowTriggerClassName =
  "h-7 w-fit max-w-full justify-start gap-2 rounded-full border-0 px-1 font-normal text-foreground"

function HealthPicker({
  health,
  healthOptions,
  onChange,
}: {
  health: string
  healthOptions: IssueOption[]
  onChange: (value: string) => void
}) {
  const [query, setQuery] = useState("")
  const normalized = query.trim().toLowerCase()
  const filtered = healthOptions.filter((option) =>
    option.label.toLowerCase().includes(normalized),
  )

  return (
    <IssuePicker
      trigger={
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className={rowTriggerClassName}
        >
          <HealthIcon value={health} />
          {optionLabel(healthOptions, health, "Health")}
        </Button>
      }
    >
      {(close) => (
        <>
          <PickerSearch
            label="Set health"
            placeholder="Set health..."
            shortcut="H"
            value={query}
            onChange={setQuery}
          />
          <PickerList>
            {filtered.length === 0 ? (
              <PickerEmpty>No health options found.</PickerEmpty>
            ) : (
              filtered.map((option) => (
                <PickerItem
                  key={option.value}
                  icon={<HealthIcon value={option.value} />}
                  label={option.label}
                  selected={option.value === health}
                  onSelect={() => {
                    onChange(option.value)
                    setQuery("")
                    close()
                  }}
                />
              ))
            )}
          </PickerList>
        </>
      )}
    </IssuePicker>
  )
}

function LeadPicker({
  lead,
  people,
  onChange,
}: {
  lead: string | null
  people: IssuePerson[]
  onChange: (value: string | null) => void
}) {
  const [query, setQuery] = useState("")
  const normalized = query.trim().toLowerCase()
  const person = people.find((candidate) => candidate.id === lead)
  const candidates = people.filter((candidate) => candidate.kind !== "bot")
  const filtered = candidates.filter((candidate) =>
    candidate.name.toLowerCase().includes(normalized),
  )
  const showNoLead = "no lead".includes(normalized)

  return (
    <IssuePicker
      trigger={
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className={rowTriggerClassName}
        >
          {person ? (
            <PersonAvatar person={person} />
          ) : (
            <UserRoundIcon className="text-muted-foreground" />
          )}
          {person?.name ?? "Lead"}
        </Button>
      }
    >
      {(close) => (
        <>
          <PickerSearch
            label="Set lead"
            placeholder="Set lead..."
            shortcut="L"
            value={query}
            onChange={setQuery}
          />
          <PickerList>
            {showNoLead ? (
              <PickerItem
                icon={<UserRoundIcon className="text-muted-foreground" />}
                label="No lead"
                selected={lead === null}
                shortcut="0"
                onSelect={() => {
                  onChange(null)
                  setQuery("")
                  close()
                }}
              />
            ) : null}
            {filtered.map((candidate) => (
              <PickerItem
                key={candidate.id}
                icon={<PersonAvatar person={candidate} />}
                label={candidate.name}
                selected={candidate.id === lead}
                onSelect={() => {
                  onChange(candidate.id)
                  setQuery("")
                  close()
                }}
              />
            ))}
            {!showNoLead && filtered.length === 0 ? (
              <PickerEmpty>No people found.</PickerEmpty>
            ) : null}
          </PickerList>
        </>
      )}
    </IssuePicker>
  )
}

function TargetDatePicker({
  targetDate,
  onChange,
}: {
  targetDate: string | null
  onChange: (value: string | null) => void
}) {
  const date = parseProjectDate(targetDate)
  const formatted = formatTargetDate(targetDate)

  return (
    <IssuePicker
      width="w-auto"
      trigger={
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label={
            date ? `Target date ${formatted}` : "Set target date"
          }
          className={rowTriggerClassName}
        >
          <CalendarIcon
            className={date ? "text-warning" : "text-muted-foreground"}
          />
          {formatted ?? "Target date"}
        </Button>
      }
    >
      {(close) => (
        <div className="flex flex-col">
          <Calendar
            mode="single"
            selected={date ?? undefined}
            onSelect={(nextDate) => {
              onChange(nextDate ? toDateValue(nextDate) : null)
              close()
            }}
            className="p-1"
          />
          {date ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="m-1 justify-start"
              onClick={() => {
                onChange(null)
                close()
              }}
            >
              Clear target date
            </Button>
          ) : null}
        </div>
      )}
    </IssuePicker>
  )
}

type ProjectPropertiesProps = {
  project: Project
  statuses: IssueOption[]
  priorities: IssueOption[]
  healthOptions: IssueOption[]
  people: IssuePerson[]
  teamName: string
  onStatusChange: (value: string) => void
  onPriorityChange: (value: string) => void
  onHealthChange: (value: string) => void
  onLeadChange: (value: string | null) => void
  onTargetDateChange: (value: string | null) => void
}

export function ProjectProperties({
  project,
  statuses,
  priorities,
  healthOptions,
  people,
  teamName,
  onStatusChange,
  onPriorityChange,
  onHealthChange,
  onLeadChange,
  onTargetDateChange,
}: ProjectPropertiesProps) {
  const propertiesId = useId()

  return (
    <aside
      aria-label="Project properties"
      className="flex w-full flex-col gap-6 lg:w-48"
    >
      <div
        data-slot="project-detail-team"
        className="flex h-7 w-fit items-center gap-1.5 rounded-lg border border-border bg-muted/40 px-2 text-xs font-medium"
      >
        <PlayIcon className="size-3.5" />
        {teamName}
        <ChevronDownIcon className="size-3.5 text-muted-foreground" />
      </div>

      <section
        aria-labelledby={propertiesId}
        className="flex flex-col gap-1.5"
      >
        <h2
          id={propertiesId}
          className="px-1 text-xs font-medium text-muted-foreground"
        >
          Properties
        </h2>
        <div className="flex flex-col gap-0.5">
          <StatusPicker
            status={project.status}
            statuses={statuses}
            variant="row"
            onChange={onStatusChange}
          />
          <PriorityPicker
            priority={project.priority ?? "none"}
            priorities={priorities}
            variant="row"
            onChange={onPriorityChange}
          />
          <HealthPicker
            health={project.health}
            healthOptions={healthOptions}
            onChange={onHealthChange}
          />
          <LeadPicker
            lead={project.lead ?? null}
            people={people}
            onChange={onLeadChange}
          />
          <TargetDatePicker
            targetDate={project.targetDate ?? null}
            onChange={onTargetDateChange}
          />
        </div>
      </section>
    </aside>
  )
}
