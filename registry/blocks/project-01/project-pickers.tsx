"use client"

import { useState } from "react"
import {
  CalendarIcon,
  UserRoundIcon,
  UsersIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  IssuePicker,
  PickerEmpty,
  PickerItem,
  PickerList,
  PickerSearch,
} from "@/registry/components/issue-metadata/menu/issue-menu"
import { optionLabel } from "@/registry/components/issue-metadata/menu/option-label"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import { triggerProps, type PickerVariant } from "./picker-trigger"
import { HealthIcon } from "./project-shared"
import {
  formatTargetDate,
  parseProjectDate,
  toDateValue,
} from "./project-utils"

export function HealthPicker({
  health,
  healthOptions,
  variant = "pill",
  onChange,
}: {
  health: string
  healthOptions: IssueOption[]
  variant?: PickerVariant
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
        <Button type="button" size="sm" {...triggerProps(variant)}>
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

export function LeadPicker({
  lead,
  people,
  variant = "pill",
  onChange,
}: {
  lead: string | null
  people: IssuePerson[]
  variant?: PickerVariant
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
        <Button type="button" size="sm" {...triggerProps(variant)}>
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

export function MembersPicker({
  members,
  people,
  variant = "pill",
  onChange,
}: {
  members: string[]
  people: IssuePerson[]
  variant?: PickerVariant
  onChange: (value: string[]) => void
}) {
  const [query, setQuery] = useState("")
  const normalized = query.trim().toLowerCase()
  const candidates = people.filter((candidate) => candidate.kind !== "bot")
  const filtered = candidates.filter((candidate) =>
    candidate.name.toLowerCase().includes(normalized),
  )
  const label =
    members.length === 0
      ? "Members"
      : `${members.length} ${members.length === 1 ? "member" : "members"}`

  function toggle(personId: string) {
    onChange(
      members.includes(personId)
        ? members.filter((member) => member !== personId)
        : [...members, personId],
    )
  }

  return (
    <IssuePicker
      trigger={
        <Button type="button" size="sm" {...triggerProps(variant)}>
          <UsersIcon className="text-muted-foreground" />
          {label}
        </Button>
      }
    >
      {() => (
        <>
          <PickerSearch
            label="Add members"
            placeholder="Add members..."
            shortcut="M"
            value={query}
            onChange={setQuery}
          />
          <PickerList>
            {filtered.map((candidate) => (
              <PickerItem
                key={candidate.id}
                icon={<PersonAvatar person={candidate} />}
                label={candidate.name}
                selected={members.includes(candidate.id)}
                onSelect={() => toggle(candidate.id)}
              />
            ))}
            {filtered.length === 0 ? (
              <PickerEmpty>No people found.</PickerEmpty>
            ) : null}
          </PickerList>
        </>
      )}
    </IssuePicker>
  )
}

function ProjectDatePicker({
  label,
  value,
  variant,
  onChange,
}: {
  label: string
  value: string | null
  variant: PickerVariant
  onChange: (value: string | null) => void
}) {
  const date = parseProjectDate(value)
  const formatted = formatTargetDate(value)

  return (
    <IssuePicker
      width="w-auto"
      trigger={
        <Button
          type="button"
          size="sm"
          aria-label={date ? `${label} ${formatted}` : `Set ${label.toLowerCase()}`}
          {...triggerProps(variant)}
        >
          <CalendarIcon
            className={date ? "text-warning" : "text-muted-foreground"}
          />
          {formatted ?? label}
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
              {`Clear ${label.toLowerCase()}`}
            </Button>
          ) : null}
        </div>
      )}
    </IssuePicker>
  )
}

export function StartDatePicker({
  startDate,
  variant = "pill",
  onChange,
}: {
  startDate: string | null
  variant?: PickerVariant
  onChange: (value: string | null) => void
}) {
  return (
    <ProjectDatePicker
      label="Start date"
      value={startDate}
      variant={variant}
      onChange={onChange}
    />
  )
}

export function TargetDatePicker({
  targetDate,
  variant = "pill",
  onChange,
}: {
  targetDate: string | null
  variant?: PickerVariant
  onChange: (value: string | null) => void
}) {
  return (
    <ProjectDatePicker
      label="Target date"
      value={targetDate}
      variant={variant}
      onChange={onChange}
    />
  )
}

