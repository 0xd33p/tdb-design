"use client"

import { useId, useState } from "react"
import { FolderIcon } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { CreateIssueDialog } from "@/registry/blocks/create-issue-dialog/create-issue-dialog"
import { IssueDetailActivity } from "@/registry/components/issue-detail/activity"
import { IssueList } from "@/registry/components/issue-list/issue-list"
import type { IssuePerson } from "@/registry/components/issue-metadata/types"
import { MarkdownEditor } from "@/registry/components/markdown-editor/markdown-editor"
import { resolveIcon } from "./icons"
import { ProjectMilestones } from "./project-milestones"
import { ProjectProperties } from "./project-properties"
import { ProjectProgress } from "./project-shared"
import { nextIssueKey, projectIssueFromDraft } from "./project-utils"
import type { Project, Project01Data } from "./schema"

type ProjectDetailPageProps = {
  project: Project
  projectList: Project01Data["projectList"]
  currentUser: IssuePerson
  teamName: string
  onProjectChange: (patch: Partial<Project>) => void
}

export function ProjectDetailPage({
  project,
  projectList,
  currentUser,
  teamName,
  onProjectChange,
}: ProjectDetailPageProps) {
  const issuesHeadingId = useId()
  const [createStatus, setCreateStatus] = useState<string | null>(null)
  const projectIssues = project.issues ?? []

  return (
    <div
      data-slot="project-detail"
      className="mx-auto grid w-full max-w-5xl gap-10 lg:grid-cols-[minmax(0,1fr)_12rem] lg:gap-12"
    >
      <div className="flex min-w-0 flex-col gap-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-start gap-3">
            <span className="mt-1.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted [&_svg]:size-4.5">
              {resolveIcon(project.icon, "size-4") ?? (
                <FolderIcon className="size-4" />
              )}
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <Input
                name="name"
                aria-label="Project name"
                placeholder="Project name"
                autoComplete="off"
                value={project.name}
                onChange={(event) =>
                  onProjectChange({ name: event.target.value })
                }
                className="h-auto border-0 bg-transparent px-0 text-2xl font-semibold tracking-tight shadow-none focus-visible:ring-0 md:text-2xl dark:bg-transparent"
              />
              {project.summary ? (
                <p className="text-sm text-muted-foreground">
                  {project.summary}
                </p>
              ) : null}
            </div>
          </div>
          <MarkdownEditor
            value={project.description ?? ""}
            ariaLabel="Project description"
            placeholder="Add project description..."
            minHeightClassName="min-h-24"
            onChange={(description) => onProjectChange({ description })}
          />
        </div>

        <ProjectProgress name={project.name} issues={projectIssues} />

        <ProjectMilestones
          milestones={project.milestones ?? []}
          issues={projectIssues}
        />

        <section
          aria-labelledby={issuesHeadingId}
          className="flex flex-col gap-3"
        >
          <div className="flex items-center gap-2">
            <h2 id={issuesHeadingId} className="text-base font-semibold">
              Issues
            </h2>
            <span className="text-xs text-muted-foreground tabular-nums">
              {projectIssues.length}
            </span>
          </div>
          <IssueList
            key={project.id}
            issues={projectIssues}
            statuses={projectList.issueStatuses}
            priorities={projectList.priorities}
            labelOptions={projectList.labelOptions}
            people={projectList.people}
            onIssuesChange={(issues) => onProjectChange({ issues })}
            onAddIssue={setCreateStatus}
          />
        </section>

        <Separator />

        <IssueDetailActivity
          createdBy={project.createdBy ?? null}
          createdAt={project.createdAt ?? "just now"}
          events={project.events ?? []}
          comments={project.comments ?? []}
          people={projectList.people}
          currentUser={currentUser}
          subscribed={project.subscribed ?? true}
          statuses={projectList.projectStatuses}
          priorities={projectList.priorities}
          onCommentsChange={(comments) => onProjectChange({ comments })}
          onSubscribedChange={(subscribed) =>
            onProjectChange({ subscribed })
          }
        />
      </div>

      <ProjectProperties
        project={project}
        statuses={projectList.projectStatuses}
        priorities={projectList.priorities}
        healthOptions={projectList.healthOptions}
        people={projectList.people}
        teamName={teamName}
        onStatusChange={(status) => onProjectChange({ status })}
        onPriorityChange={(priority) =>
          onProjectChange({
            priority: priority === "none" ? null : priority,
          })
        }
        onHealthChange={(health) => onProjectChange({ health })}
        onLeadChange={(lead) => onProjectChange({ lead })}
        onTargetDateChange={(targetDate) =>
          onProjectChange({ targetDate })
        }
      />

      {createStatus ? (
        <CreateIssueDialog
          open
          onOpenChange={(open) => {
            if (!open) {
              setCreateStatus(null)
            }
          }}
          statuses={projectList.issueStatuses}
          priorities={projectList.priorities}
          projects={[{ value: project.id, label: project.name }]}
          labelOptions={projectList.labelOptions}
          people={projectList.people}
          teamName={teamName}
          issueKey={nextIssueKey(projectIssues)}
          defaultStatus={createStatus}
          defaultProject={project.id}
          onSubmit={(draft) => {
            onProjectChange({
              issues: [
                ...projectIssues,
                projectIssueFromDraft(projectIssues, draft),
              ],
            })
            setCreateStatus(null)
          }}
        />
      ) : null}
    </div>
  )
}
