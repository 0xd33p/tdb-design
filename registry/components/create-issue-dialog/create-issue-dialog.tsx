import { useId, useRef, useState, type FormEvent } from "react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  defaultLabelOptions,
  defaultPeople,
  defaultPriorities,
  defaultProjects,
  defaultStatuses,
  defaultTeamName,
} from "./defaults"
import { IssueMetadata } from "./menu/issue-metadata"
import { AddLinkDialog } from "./sections/add-link-dialog"
import { IssueAttachments } from "./sections/issue-attachments"
import { IssueDraftFields } from "./sections/issue-draft-fields"
import { IssueLinks } from "./sections/issue-links"
import { IssueSuggestions } from "./sections/issue-suggestions"
import { SubIssueEditor } from "./sections/sub-issue-editor"
import type {
  CreateIssueDialogProps,
  IssueLink,
  SubIssueDraft,
} from "./types"

export type { CreateIssueDialogProps } from "./types"

export function CreateIssueDialog({
  open,
  defaultOpen = false,
  onOpenChange,
  trigger,
  onSubmit,
  statuses = defaultStatuses,
  priorities = defaultPriorities,
  projects = defaultProjects,
  labelOptions = defaultLabelOptions,
  people = defaultPeople,
  suggestions,
  teamName = defaultTeamName,
  issueKey = "DIN-3",
  defaultStatus = "backlog",
  defaultPriority = "none",
  defaultAssignee = null,
  defaultProject = "",
  defaultLabels = [],
  defaultCreateMore = false,
}: CreateIssueDialogProps) {
  const createMoreId = useId()
  const nextSubIssueId = useRef(0)
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [status, setStatus] = useState(defaultStatus)
  const [priority, setPriority] = useState(defaultPriority)
  const [assignee, setAssignee] = useState<string | null>(defaultAssignee)
  const [project, setProject] = useState(defaultProject)
  const [labels, setLabels] = useState(defaultLabels)
  const [dueDate, setDueDate] = useState<Date | null>(null)
  const [recurring, setRecurring] = useState(false)
  const [links, setLinks] = useState<IssueLink[]>([])
  const [linkDialogOpen, setLinkDialogOpen] = useState(false)
  const [linkValue, setLinkValue] = useState("")
  const [linkTitle, setLinkTitle] = useState("")
  const [subIssues, setSubIssues] = useState<SubIssueDraft[]>([])
  const [attachments, setAttachments] = useState<File[]>([])
  const [createMore, setCreateMore] = useState(defaultCreateMore)
  const [expanded, setExpanded] = useState(false)

  const isOpen = open ?? internalOpen
  const quickSuggestions = suggestions ?? people.slice(0, 1)

  function handleOpenChange(nextOpen: boolean) {
    if (open === undefined) {
      setInternalOpen(nextOpen)
    }
    onOpenChange?.(nextOpen)
  }

  function addSubIssue() {
    nextSubIssueId.current += 1
    setSubIssues((current) => [
      ...current,
      {
        id: nextSubIssueId.current,
        title: "",
        description: "",
        status: defaultStatus,
        priority: "none",
        assignee: null,
        project: defaultProject,
        labels: [],
        dueDate: null,
        recurring: false,
      },
    ])
  }

  function updateSubIssue(id: number, next: SubIssueDraft) {
    setSubIssues((current) =>
      current.map((item) => (item.id === id ? next : item)),
    )
  }

  function handleLinkDialogOpenChange(nextOpen: boolean) {
    setLinkDialogOpen(nextOpen)
    if (!nextOpen) {
      setLinkValue("")
      setLinkTitle("")
    }
  }

  function addLink(link: IssueLink) {
    setLinks((current) => [...current, link])
    setLinkValue("")
    setLinkTitle("")
    setLinkDialogOpen(false)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      return
    }
    onSubmit?.({
      title: trimmedTitle,
      description: description.trim(),
      status,
      priority: priority === "none" || priority === "" ? null : priority,
      assignee,
      project: project || null,
      labels,
      attachments,
      dueDate,
      recurring,
      links,
      subIssues,
      createMore,
    })
    setTitle("")
    setDescription("")
    setAttachments([])
    setLinks([])
    setLinkDialogOpen(false)
    setLinkValue("")
    setLinkTitle("")
    setSubIssues([])
    if (!createMore) {
      handleOpenChange(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      {trigger ? <DialogTrigger render={trigger} /> : null}
      <DialogContent
        showCloseButton={false}
        className={`max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto p-0 ${expanded ? "sm:max-w-5xl" : "sm:max-w-3xl"}`}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Create issue</DialogTitle>
          <DialogDescription>
            Draft a new issue with title, description, metadata and attachments.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col">
          <IssueDraftFields
            title={title}
            description={description}
            expanded={expanded}
            onTitleChange={setTitle}
            onDescriptionChange={setDescription}
            onToggleExpanded={() => setExpanded((current) => !current)}
          />

          <IssueSuggestions
            suggestions={quickSuggestions}
            assignee={assignee}
            onAssign={setAssignee}
          />

          <div className="px-5 pb-4">
            <IssueMetadata
              status={status}
              priority={priority}
              assignee={assignee}
              project={project}
              labels={labels}
              dueDate={dueDate}
              recurring={recurring}
              statuses={statuses}
              priorities={priorities}
              projects={projects}
              labelOptions={labelOptions}
              people={people}
              teamName={teamName}
              onStatusChange={setStatus}
              onPriorityChange={setPriority}
              onAssigneeChange={setAssignee}
              onProjectChange={setProject}
              onLabelsChange={setLabels}
              onDueDateChange={setDueDate}
              onRecurringChange={setRecurring}
              onAddSubIssue={addSubIssue}
              onAddLink={() => setLinkDialogOpen(true)}
            />
          </div>

          <IssueLinks
            links={links}
            onRemove={(index) =>
              setLinks((current) =>
                current.filter((_, itemIndex) => itemIndex !== index),
              )
            }
          />

          {subIssues.map((subIssue) => (
            <SubIssueEditor
              key={subIssue.id}
              value={subIssue}
              statuses={statuses}
              priorities={priorities}
              projects={projects}
              labelOptions={labelOptions}
              people={people}
              teamName={teamName}
              onChange={(next) => updateSubIssue(subIssue.id, next)}
              onRemove={() =>
                setSubIssues((current) =>
                  current.filter((item) => item.id !== subIssue.id),
                )
              }
            />
          ))}

          <IssueAttachments
            attachments={attachments}
            createMore={createMore}
            createMoreId={createMoreId}
            submitDisabled={title.trim().length === 0}
            onFilesChange={(files) =>
              setAttachments((current) => [...current, ...files])
            }
            onRemoveAttachment={(index) =>
              setAttachments((current) =>
                current.filter((_, itemIndex) => itemIndex !== index),
              )
            }
            onCreateMoreChange={setCreateMore}
          />
        </form>
        <AddLinkDialog
          open={linkDialogOpen}
          issueKey={issueKey}
          url={linkValue}
          title={linkTitle}
          onOpenChange={handleLinkDialogOpenChange}
          onUrlChange={setLinkValue}
          onTitleChange={setLinkTitle}
          onAdd={addLink}
        />
      </DialogContent>
    </Dialog>
  )
}
