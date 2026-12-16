import { XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { IssueMetadata } from "../menu/issue-metadata"
import type {
  CreateIssueDialogOption,
  CreateIssueDialogPerson,
  SubIssueDraft,
} from "../types"

type SubIssueEditorProps = {
  value: SubIssueDraft
  statuses: CreateIssueDialogOption[]
  priorities: CreateIssueDialogOption[]
  projects: CreateIssueDialogOption[]
  labelOptions: CreateIssueDialogOption[]
  people: CreateIssueDialogPerson[]
  teamName: string
  onChange: (value: SubIssueDraft) => void
  onRemove: () => void
}

export function SubIssueEditor({
  value,
  statuses,
  priorities,
  projects,
  labelOptions,
  people,
  teamName,
  onChange,
  onRemove,
}: SubIssueEditorProps) {
  return (
    <div className="mx-5 mb-4 flex flex-col gap-2 rounded-2xl bg-muted/40 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium">Create sub-issue</span>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label="Remove sub-issue"
          onClick={onRemove}
        >
          <XIcon />
        </Button>
      </div>
      <Input
        aria-label="Sub-issue title"
        placeholder="Issue title"
        autoComplete="off"
        value={value.title}
        onChange={(event) => onChange({ ...value, title: event.target.value })}
        className="h-7 border-0 bg-transparent px-0 font-medium shadow-none focus-visible:ring-0 dark:bg-transparent"
      />
      <Textarea
        aria-label="Sub-issue description"
        placeholder="Add description..."
        value={value.description}
        onChange={(event) =>
          onChange({ ...value, description: event.target.value })
        }
        className="min-h-16 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 dark:bg-transparent"
      />
      <IssueMetadata
        status={value.status}
        priority={value.priority}
        assignee={value.assignee}
        project={value.project}
        labels={value.labels}
        dueDate={value.dueDate}
        recurring={value.recurring}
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
        onRecurringChange={(recurring) => onChange({ ...value, recurring })}
      />
    </div>
  )
}
