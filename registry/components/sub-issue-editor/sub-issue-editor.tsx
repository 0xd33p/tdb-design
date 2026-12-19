"use client"

import { useId, useRef, type ChangeEvent } from "react"
import { PaperclipIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { IssueMetadata } from "@/registry/components/issue-metadata/issue-metadata"
import {
  MarkdownEditor,
  type MarkdownEditorHandle,
} from "@/registry/components/markdown-editor/markdown-editor"
import { StatusIcon } from "@/registry/components/issue-metadata/issue-icons"
import type {
  IssueLabelCreator,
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
  onCreateLabel?: IssueLabelCreator
  createMore: boolean
  className?: string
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
  onCreateLabel,
  createMore,
  className,
  onChange,
  onCancel,
  onAdd,
  onCreateMoreChange,
}: SubIssueEditorProps) {
  const createMoreId = useId()
  const descriptionRef = useRef<MarkdownEditorHandle>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleFilesChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? [])
    if (files.length > 0) {
      onChange({ ...value, attachments: [...value.attachments, ...files] })
    }
    event.target.value = ""
  }

  return (
    <div
      className={cn(
        "mx-5 mb-4 flex flex-col gap-2 rounded-2xl border border-border/60 bg-muted/40 p-4",
        className,
      )}
    >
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
      <MarkdownEditor
        ref={descriptionRef}
        value={value.description}
        ariaLabel="Sub-issue description"
        placeholder="Type / for commands..."
        minHeightClassName="min-h-16"
        dragHandle={false}
        onChange={(description) => onChange({ ...value, description })}
        onAttachFiles={(files) =>
          onChange({ ...value, attachments: [...value.attachments, ...files] })
        }
        onSubmitShortcut={onAdd}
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
        onCreateLabel={onCreateLabel}
        onStatusChange={(status) => onChange({ ...value, status })}
        onPriorityChange={(priority) => onChange({ ...value, priority })}
        onAssigneeChange={(assignee) => onChange({ ...value, assignee })}
        onProjectChange={(project) => onChange({ ...value, project })}
        onLabelsChange={(labels) => onChange({ ...value, labels })}
        onDueDateChange={(dueDate) => onChange({ ...value, dueDate })}
      />
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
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
        <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
          <div className="flex items-center gap-2">
            <Switch
              id={createMoreId}
              checked={createMore}
              onCheckedChange={onCreateMoreChange}
            />
            <Label htmlFor={createMoreId} className="whitespace-nowrap">
              Create more
            </Label>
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
