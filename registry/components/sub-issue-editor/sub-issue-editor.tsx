"use client"

import { useId, useRef, type ChangeEvent } from "react"
import { PaperclipIcon, XIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { IssueMetadata } from "@/registry/components/issue-metadata/issue-metadata"
import { StatusIcon } from "@/registry/components/issue-metadata/issue-icons"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import type { SubIssueDraft } from "./types"

type SubIssueEditorProps = {
  value: SubIssueDraft
  statuses: IssueOption[]
  priorities: IssueOption[]
  projects: IssueOption[]
  labelOptions: IssueOption[]
  people: IssuePerson[]
  teamName: string
  createMore: boolean
  onChange: (value: SubIssueDraft) => void
  onCancel: () => void
  onAdd: () => void
  onCreateMoreChange: (value: boolean) => void
}

export function SubIssueEditor({
  value,
  statuses,
  priorities,
  projects,
  labelOptions,
  people,
  teamName,
  createMore,
  onChange,
  onCancel,
  onAdd,
  onCreateMoreChange,
}: SubIssueEditorProps) {
  const createMoreId = useId()
  const descriptionRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleFilesChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? [])
    if (files.length > 0) {
      onChange({ ...value, attachments: [...value.attachments, ...files] })
    }
    event.target.value = ""
  }

  return (
    <div className="mx-5 mb-4 flex flex-col gap-2 rounded-2xl border border-border/60 bg-muted/40 p-4">
      <span className="text-sm font-medium">Create sub-issue</span>
      <div className="flex items-center gap-2">
        <span className="shrink-0 [&_svg]:size-4">
          <StatusIcon value={value.status} />
        </span>
        <Input
          aria-label="Sub-issue title"
          placeholder="Issue title"
          autoComplete="off"
          autoFocus
          value={value.title}
          onChange={(event) => onChange({ ...value, title: event.target.value })}
          onKeyDown={(event) => {
            if (event.key !== "Enter") {
              return
            }
            event.preventDefault()
            if (event.ctrlKey || event.metaKey) {
              onAdd()
              return
            }
            descriptionRef.current?.focus()
          }}
          className="h-7 border-0 bg-transparent px-0 font-medium shadow-none focus-visible:ring-0 dark:bg-transparent"
        />
      </div>
      <Textarea
        ref={descriptionRef}
        aria-label="Sub-issue description"
        placeholder="Add description..."
        value={value.description}
        onChange={(event) =>
          onChange({ ...value, description: event.target.value })
        }
        onKeyDown={(event) => {
          if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
            event.preventDefault()
            onAdd()
          }
        }}
        className="min-h-16 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 dark:bg-transparent"
      />
      {value.attachments.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {value.attachments.map((file, index) => (
            <Badge
              key={`${file.name}-${file.lastModified}-${index}`}
              variant="secondary"
              className="h-6 gap-1 pr-0.5"
            >
              <PaperclipIcon />
              {file.name}
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                className="size-4"
                aria-label={`Remove ${file.name}`}
                onClick={() =>
                  onChange({
                    ...value,
                    attachments: value.attachments.filter(
                      (_, itemIndex) => itemIndex !== index,
                    ),
                  })
                }
              >
                <XIcon />
              </Button>
            </Badge>
          ))}
        </div>
      ) : null}
      <IssueMetadata
        status={value.status}
        priority={value.priority}
        assignee={value.assignee}
        project={value.project}
        labels={value.labels}
        dueDate={value.dueDate}
        moreOptionsLabel="Sub-issue options"
        statuses={statuses}
        priorities={priorities}
        projects={projects}
        labelOptions={labelOptions}
        people={people}
        teamName={teamName}
        onStatusChange={(status) => onChange({ ...value, status })}
        onPriorityChange={(priority) => onChange({ ...value, priority })}
        onAssigneeChange={(assignee) => onChange({ ...value, assignee })}
        onProjectChange={(project) => onChange({ ...value, project })}
        onLabelsChange={(labels) => onChange({ ...value, labels })}
        onDueDateChange={(dueDate) => onChange({ ...value, dueDate })}
      />
      <div className="flex items-center justify-between gap-3 pt-2">
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="sr-only"
            aria-label="Sub-issue attachments"
            onChange={handleFilesChange}
          />
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Attach sub-issue files"
            onClick={() => fileInputRef.current?.click()}
          >
            <PaperclipIcon />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <Switch
              id={createMoreId}
              checked={createMore}
              onCheckedChange={onCreateMoreChange}
            />
            <Label htmlFor={createMoreId}>Create more</Label>
          </div>
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            type="button"
            disabled={value.title.trim().length === 0}
            onClick={onAdd}
          >
            Add sub-issue
          </Button>
        </div>
      </div>
    </div>
  )
}
