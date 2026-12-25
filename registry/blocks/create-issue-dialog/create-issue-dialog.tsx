"use client"

import { useState } from "react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { IssueForm } from "@/registry/components/issue-form/issue-form"
import type { IssueLink } from "@/registry/components/issue-form/types"
import { SubIssueEditor } from "@/registry/components/sub-issue-editor/sub-issue-editor"
import { SubIssuesCard } from "@/registry/components/sub-issues-card/sub-issues-card"
import { AddLinkDialog } from "./add-link-dialog"
import {
  defaultLabelOptions,
  defaultPeople,
  defaultPriorities,
  defaultProjects,
  defaultStatuses,
  defaultTeamName,
} from "./defaults"
import type { CreateIssueDialogProps } from "./types"
import { useSubIssues } from "./use-sub-issues"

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
  departments,
  people = defaultPeople,
  teamName = defaultTeamName,
  issueKey = "DIN-3",
  onCreateLabel,
  defaultStatus = "backlog",
  defaultPriority = "none",
  defaultAssignee = null,
  defaultDepartment = null,
  defaultProject = "",
  defaultLabels = [],
  defaultCreateMore = false,
}: CreateIssueDialogProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [status, setStatus] = useState(defaultStatus)
  const [priority, setPriority] = useState(defaultPriority)
  const [assignee, setAssignee] = useState<string | null>(defaultAssignee)
  const [department, setDepartment] = useState<string | null>(
    defaultDepartment,
  )
  const [project, setProject] = useState(defaultProject)
  const [labels, setLabels] = useState(defaultLabels)
  const [dueDate, setDueDate] = useState<Date | null>(null)
  const [recurring, setRecurring] = useState(false)
  const [links, setLinks] = useState<IssueLink[]>([])
  const [linkDialogOpen, setLinkDialogOpen] = useState(false)
  const [linkValue, setLinkValue] = useState("")
  const [linkTitle, setLinkTitle] = useState("")
  const [attachments, setAttachments] = useState<File[]>([])
  const [createMore, setCreateMore] = useState(defaultCreateMore)
  const [expanded, setExpanded] = useState(false)
  const [formResetKey, setFormResetKey] = useState(0)
  const {
    items: subIssues,
    draft: subIssueDraft,
    createMore: subIssueCreateMore,
    openDraft: openSubIssue,
    cancelDraft: cancelSubIssue,
    commitDraft: addSubIssue,
    moveItem: moveSubIssue,
    removeItem: removeSubIssue,
    reset: resetSubIssues,
    setDraft: setSubIssueDraft,
    setCreateMore: setSubIssueCreateMore,
  } = useSubIssues({
    status: defaultStatus,
    priority: defaultPriority,
    assignee: defaultAssignee,
    project: defaultProject,
  })

  const isOpen = open ?? internalOpen

  function handleOpenChange(nextOpen: boolean) {
    if (open === undefined) {
      setInternalOpen(nextOpen)
    }
    onOpenChange?.(nextOpen)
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

  function handleSubmit() {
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
      department,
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
    resetSubIssues()
    setFormResetKey((current) => current + 1)
    if (!createMore) {
      handleOpenChange(false)
    }
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        {trigger ? <DialogTrigger render={trigger} /> : null}
        <DialogContent
          showCloseButton={false}
          className={`max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto p-0 ${expanded ? "sm:max-w-5xl" : "sm:max-w-3xl"}`}
        >
          <DialogHeader className="sr-only">
            <DialogTitle>Create issue</DialogTitle>
            <DialogDescription>
              Draft a new issue with title, description, metadata and
              attachments.
            </DialogDescription>
          </DialogHeader>
          <IssueForm
            key={formResetKey}
            title={title}
            description={description}
            expanded={expanded}
            status={status}
            priority={priority}
            assignee={assignee}
            department={department}
            project={project}
            labels={labels}
            dueDate={dueDate}
            recurring={recurring}
            statuses={statuses}
            priorities={priorities}
            projects={projects}
            labelOptions={labelOptions}
            departments={departments}
            people={people}
            teamName={teamName}
            onCreateLabel={onCreateLabel}
            links={links}
            attachments={attachments}
            createMore={createMore}
            showFooter={!subIssueDraft}
            onClose={() => handleOpenChange(false)}
            onTitleChange={setTitle}
            onDescriptionChange={setDescription}
            onToggleExpanded={() => setExpanded((current) => !current)}
            onStatusChange={setStatus}
            onPriorityChange={setPriority}
            onAssigneeChange={setAssignee}
            onDepartmentChange={setDepartment}
            onProjectChange={setProject}
            onLabelsChange={setLabels}
            onDueDateChange={setDueDate}
            onRecurringChange={setRecurring}
            onAddLink={() => setLinkDialogOpen(true)}
            onAddSubIssue={openSubIssue}
            onLinksChange={setLinks}
            onFilesChange={(files) =>
              setAttachments((current) => [...current, ...files])
            }
            onRemoveAttachment={(index) =>
              setAttachments((current) =>
                current.filter((_, itemIndex) => itemIndex !== index),
              )
            }
            onCreateMoreChange={setCreateMore}
            onSubmit={handleSubmit}
          >
            {subIssues.length > 0 && !subIssueDraft ? (
              <SubIssuesCard
                subIssues={subIssues}
                people={people}
                onAdd={openSubIssue}
                onMove={moveSubIssue}
                onRemove={removeSubIssue}
              />
            ) : null}

            {subIssueDraft ? (
              <SubIssueEditor
                key={subIssueDraft.id}
                value={subIssueDraft}
                statuses={statuses}
                priorities={priorities}
                projects={projects}
                labelOptions={labelOptions}
                people={people}
                teamName={teamName}
                onCreateLabel={onCreateLabel}
                createMore={subIssueCreateMore}
                onChange={setSubIssueDraft}
                onCancel={cancelSubIssue}
                onAdd={addSubIssue}
                onCreateMoreChange={setSubIssueCreateMore}
              />
            ) : null}
          </IssueForm>
        </DialogContent>
      </Dialog>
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
    </>
  )
}
