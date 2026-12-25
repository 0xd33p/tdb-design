"use client"

import { useRef, useState, type ChangeEvent } from "react"
import { PaperclipIcon, SmilePlusIcon, XIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { MarkdownEditor } from "@/registry/components/markdown-editor/markdown-editor"
import { IssueDetailActivity } from "./activity"
import { IssueDetailProperties } from "./properties"
import { IssueDetailSubIssues } from "./sub-issues"
import type { IssueDetailProps } from "./types"

function toSingleLineTitle(value: string) {
  return value.replace(/\r\n|\r|\n/g, " ")
}

export type {
  IssueDetailActivityEvent,
  IssueDetailAttachment,
  IssueDetailComment,
  IssueDetailProps,
} from "./types"

export function IssueDetail({
  title,
  description = "",
  status,
  priority = "none",
  assignee = null,
  department = null,
  labels = [],
  project = "",
  milestone = null,
  dueDate = null,
  attachments = [],
  subIssues = [],
  events = [],
  comments = [],
  createdBy = null,
  createdAt = "just now",
  subscribed = true,
  currentUser,
  activity,
  statuses,
  priorities,
  projects,
  labelOptions,
  milestones = [],
  departments,
  people,
  teamName,
  onCreateLabel,
  onTitleChange,
  onDescriptionChange,
  onStatusChange,
  onPriorityChange,
  onAssigneeChange,
  onDepartmentChange,
  onLabelsChange,
  onProjectChange,
  onMilestoneChange,
  onDueDateChange,
  onAttachmentsChange,
  onSubIssuesChange,
  onCommentsChange,
  onSubscribedChange,
  onOpenAttachment,
}: IssueDetailProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [reactionActive, setReactionActive] = useState(false)

  function appendAttachments(files: File[]) {
    if (files.length > 0) {
      onAttachmentsChange?.([...attachments, ...files])
    }
  }

  function handleFilesChange(event: ChangeEvent<HTMLInputElement>) {
    appendAttachments(Array.from(event.target.files ?? []))
    event.target.value = ""
  }

  return (
    <div
      data-slot="issue-detail"
      className="mx-auto grid w-full max-w-5xl gap-10 lg:grid-cols-[minmax(0,1fr)_12rem] lg:gap-12"
    >
      <div className="flex min-w-0 flex-col gap-5">
        <div className="flex flex-col gap-2">
          <Textarea
            name="title"
            aria-label="Issue title"
            placeholder="Issue title"
            autoComplete="off"
            rows={1}
            value={toSingleLineTitle(title)}
            onChange={(event) =>
              onTitleChange?.(toSingleLineTitle(event.target.value))
            }
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.nativeEvent.isComposing) {
                event.preventDefault()
              }
            }}
            className="min-h-0 resize-none overflow-hidden break-words border-0 bg-transparent px-0 py-0.5 text-2xl font-semibold tracking-tight shadow-none focus-visible:ring-0 md:text-2xl dark:bg-transparent"
          />

          <div className="flex flex-col gap-1">
            <MarkdownEditor
              value={description}
              ariaLabel="Issue description"
              placeholder="Add description..."
              minHeightClassName="min-h-9"
              onChange={(value) => onDescriptionChange?.(value)}
              onAttachFiles={appendAttachments}
            />

            {attachments.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {attachments.map((file, index) => (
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
                      className="size-4"
                      aria-label={`Remove ${file.name}`}
                      onClick={() =>
                        onAttachmentsChange?.(
                          attachments.filter(
                            (_, itemIndex) => itemIndex !== index,
                          ),
                        )
                      }
                    >
                      <XIcon />
                    </Button>
                  </Badge>
                ))}
              </div>
            ) : null}

            <div className="flex items-center gap-1 pt-1">
              {reactionActive ? (
                <button
                  type="button"
                  aria-label="Remove reaction"
                  className="flex h-6 items-center gap-1 rounded-full border border-border bg-muted/40 px-2 text-xs"
                  onClick={() => setReactionActive(false)}
                >
                  <span aria-hidden="true">👍</span>
                  <span>1</span>
                </button>
              ) : null}
              <Button
                type="button"
                variant="ghost"
                aria-label="Add reaction"
                className="size-6 text-muted-foreground"
                onClick={() => setReactionActive((current) => !current)}
              >
                <SmilePlusIcon />
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="sr-only"
                aria-label="Description attachments"
                onChange={handleFilesChange}
              />
              <Button
                type="button"
                variant="ghost"
                aria-label="Attach files"
                className="size-6 text-muted-foreground"
                onClick={() => fileInputRef.current?.click()}
              >
                <PaperclipIcon />
              </Button>
            </div>
          </div>

          <IssueDetailSubIssues
            subIssues={subIssues}
            statuses={statuses}
            priorities={priorities}
            projects={projects}
            labelOptions={labelOptions}
            people={people}
            teamName={teamName}
            assignee={assignee}
            project={project}
            onSubIssuesChange={onSubIssuesChange}
          />
        </div>

        <Separator />

        {activity ?? (
          <IssueDetailActivity
            createdBy={createdBy}
            createdAt={createdAt}
            events={events}
            comments={comments}
            people={people}
            currentUser={currentUser}
            subscribed={subscribed}
            statuses={statuses}
            priorities={priorities}
            onCommentsChange={onCommentsChange}
            onSubscribedChange={onSubscribedChange}
            onOpenAttachment={onOpenAttachment}
          />
        )}
      </div>

      <IssueDetailProperties
        status={status}
        priority={priority ?? "none"}
        assignee={assignee}
        department={department}
        labels={labels}
        project={project ?? ""}
        milestone={milestone}
        dueDate={dueDate}
        statuses={statuses}
        priorities={priorities}
        projects={projects}
        labelOptions={labelOptions}
        milestones={milestones}
        departments={departments}
        people={people}
        teamName={teamName}
        onCreateLabel={onCreateLabel}
        onStatusChange={(value) => onStatusChange?.(value)}
        onPriorityChange={(value) => onPriorityChange?.(value)}
        onAssigneeChange={(value) => onAssigneeChange?.(value)}
        onDepartmentChange={onDepartmentChange}
        onLabelsChange={(value) => onLabelsChange?.(value)}
        onProjectChange={(value) => onProjectChange?.(value)}
        onMilestoneChange={(value) => onMilestoneChange?.(value)}
        onDueDateChange={(value) => onDueDateChange?.(value)}
      />
    </div>
  )
}
