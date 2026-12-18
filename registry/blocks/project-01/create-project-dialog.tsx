"use client"

import { useId, useState, type FormEvent } from "react"
import { DiamondIcon, PlusIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { ProjectIcon } from "@/registry/components/issue-metadata/issue-icons"
import { LabelsPicker } from "@/registry/components/issue-metadata/menu/labels-picker"
import {
  PriorityPicker,
  StatusPicker,
} from "@/registry/components/issue-metadata/menu/status-priority-pickers"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { MarkdownEditor } from "@/registry/components/markdown-editor/markdown-editor"
import { CreateMilestoneEditor } from "./create-milestone-editor"
import { DependencyPicker } from "./project-dependency-picker"
import {
  HealthPicker,
  LeadPicker,
  MembersPicker,
  StartDatePicker,
  TargetDatePicker,
} from "./project-pickers"
import { nextMilestoneId } from "./project-utils"
import type { ProjectDependency, ProjectMilestone } from "./schema"

export type CreateProjectDraft = {
  name: string
  summary: string
  description: string
  status: string
  priority: string | null
  health: string
  lead: string | null
  members: string[]
  startDate: string | null
  targetDate: string | null
  labels: string[]
  dependencies: ProjectDependency[]
  milestones: ProjectMilestone[]
}

type CreateProjectDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  statuses: IssueOption[]
  priorities: IssueOption[]
  healthOptions: IssueOption[]
  labelOptions: IssueOption[]
  people: IssuePerson[]
  projects: IssueOption[]
  defaultStatus?: string | null
  defaultLead?: string | null
  onCreate: (draft: CreateProjectDraft) => void
}

export function CreateProjectDialog({
  open,
  onOpenChange,
  statuses,
  priorities,
  healthOptions,
  labelOptions,
  people,
  projects,
  defaultStatus = null,
  defaultLead = null,
  onCreate,
}: CreateProjectDialogProps) {
  const nameId = useId()
  const initialStatus =
    (defaultStatus !== null &&
    statuses.some((status) => status.value === defaultStatus)
      ? defaultStatus
      : undefined) ??
    statuses.find((status) => status.value === "backlog")?.value ??
    statuses[0]?.value ??
    "backlog"
  const initialHealth =
    healthOptions.find((option) => option.value === "on-track")?.value ??
    healthOptions[0]?.value ??
    "on-track"
  const [name, setName] = useState("")
  const [summary, setSummary] = useState("")
  const [description, setDescription] = useState("")
  const [status, setStatus] = useState(initialStatus)
  const [priority, setPriority] = useState("none")
  const [health, setHealth] = useState(initialHealth)
  const [lead, setLead] = useState(defaultLead ?? "none")
  const [members, setMembers] = useState<string[]>([])
  const [startDate, setStartDate] = useState<string | null>(null)
  const [targetDate, setTargetDate] = useState<string | null>(null)
  const [labels, setLabels] = useState<string[]>([])
  const [dependencies, setDependencies] = useState<ProjectDependency[]>([])
  const [milestones, setMilestones] = useState<ProjectMilestone[]>([])
  const [milestoneEditorOpen, setMilestoneEditorOpen] = useState(false)

  function reset() {
    setName("")
    setSummary("")
    setDescription("")
    setStatus(initialStatus)
    setPriority("none")
    setHealth(initialHealth)
    setLead(defaultLead ?? "none")
    setMembers([])
    setStartDate(null)
    setTargetDate(null)
    setLabels([])
    setDependencies([])
    setMilestones([])
    setMilestoneEditorOpen(false)
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      reset()
    }
    onOpenChange(nextOpen)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) {
      return
    }
    onCreate({
      name: trimmedName,
      summary: summary.trim(),
      description: description.trim(),
      status,
      priority: priority === "none" || priority === "" ? null : priority,
      health,
      lead: lead === "none" || lead === "" ? null : lead,
      members,
      startDate,
      targetDate,
      labels,
      dependencies,
      milestones,
    })
    reset()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent
          showCloseButton={false}
          className="flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-4xl"
        >
          <DialogHeader className="sr-only">
            <DialogTitle>New project</DialogTitle>
            <DialogDescription>
              Create a project with a summary, properties, description and
              milestones.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={handleSubmit}
            className="flex min-h-0 flex-1 flex-col"
          >
            <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 pt-5 pb-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-muted [&_svg]:size-4">
                    <ProjectIcon highlighted />
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Close"
                    onClick={() => handleOpenChange(false)}
                  >
                    <XIcon />
                  </Button>
                </div>
                <Input
                  id={nameId}
                  name="name"
                  aria-label="Project name"
                  placeholder="Project name"
                  autoComplete="off"
                  autoFocus
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="h-auto border-0 bg-transparent px-0 text-2xl font-semibold tracking-tight shadow-none focus-visible:ring-0 md:text-2xl dark:bg-transparent"
                />
                <Input
                  name="summary"
                  aria-label="Project summary"
                  placeholder="Add a short summary..."
                  autoComplete="off"
                  value={summary}
                  onChange={(event) => setSummary(event.target.value)}
                  className="h-7 border-0 bg-transparent px-0 text-sm shadow-none focus-visible:ring-0 dark:bg-transparent"
                />
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <StatusPicker
                  status={status}
                  statuses={statuses}
                  onChange={setStatus}
                />
                <PriorityPicker
                  priority={priority}
                  priorities={priorities}
                  onChange={setPriority}
                />
                <HealthPicker
                  health={health}
                  healthOptions={healthOptions}
                  onChange={setHealth}
                />
                <LeadPicker
                  lead={lead === "none" ? null : lead}
                  people={people}
                  onChange={(value) => setLead(value ?? "none")}
                />
                <MembersPicker
                  members={members}
                  people={people}
                  onChange={setMembers}
                />
                <StartDatePicker
                  startDate={startDate}
                  onChange={setStartDate}
                />
                <TargetDatePicker
                  targetDate={targetDate}
                  onChange={setTargetDate}
                />
                <LabelsPicker
                  labels={labels}
                  labelOptions={labelOptions}
                  onChange={setLabels}
                />
                <DependencyPicker
                  dependencies={dependencies}
                  projects={projects}
                  onChange={setDependencies}
                />
              </div>
              <Separator />
              <MarkdownEditor
                value={description}
                ariaLabel="Project description"
                placeholder="Write a description, a project brief, or collect ideas..."
                minHeightClassName="min-h-40"
                dragHandle={false}
                onChange={setDescription}
              />
              <section aria-label="Milestones">
                {milestoneEditorOpen ? (
                  <CreateMilestoneEditor
                    onCancel={() => setMilestoneEditorOpen(false)}
                    onAdd={(draft) => {
                      setMilestones((current) => [
                        ...current,
                        {
                          id: nextMilestoneId(draft.name, current),
                          name: draft.name,
                          description: draft.description || undefined,
                        },
                      ])
                      setMilestoneEditorOpen(false)
                    }}
                  />
                ) : (
                  <div className="flex flex-col gap-1 rounded-xl border border-border p-1.5">
                    <div className="flex items-center justify-between gap-2 px-1.5">
                      <span className="text-sm font-medium">Milestones</span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setMilestoneEditorOpen(true)}
                      >
                        <PlusIcon />
                        Add
                      </Button>
                    </div>
                    {milestones.length > 0 ? (
                      <ul className="flex flex-col gap-0.5 px-1 pb-1">
                        {milestones.map((milestone) => (
                          <li
                            key={milestone.id}
                            className="flex items-center gap-2 rounded-lg px-1.5 py-1"
                          >
                            <DiamondIcon className="size-3.5 shrink-0 text-warning" />
                            <span className="flex min-w-0 flex-1 flex-col">
                              <span className="truncate text-sm">
                                {milestone.name}
                              </span>
                              {milestone.description ? (
                                <span className="truncate text-xs text-muted-foreground">
                                  {milestone.description}
                                </span>
                              ) : null}
                            </span>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-xs"
                              aria-label={`Remove ${milestone.name}`}
                              onClick={() =>
                                setMilestones((current) =>
                                  current.filter(
                                    (item) => item.id !== milestone.id,
                                  ),
                                )
                              }
                            >
                              <XIcon />
                            </Button>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                )}
              </section>
            </div>
            <DialogFooter className="m-0 shrink-0 flex-row items-center justify-end gap-2 border-t border-border px-5 py-3">
              <Button type="submit" disabled={!name.trim()}>
                Create project
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
  )
}
