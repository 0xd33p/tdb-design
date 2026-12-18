"use client"

import type { CSSProperties } from "react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/registry/components/app-sidebar/app-sidebar"
import { SiteHeader } from "@/registry/components/site-header/site-header"
import { CreateProjectDialog } from "./create-project-dialog"
import rawData from "./data.json"
import { resolveIcon, type IconName } from "./icons"
import { ProjectDetailPage } from "./project-detail-page"
import { ProjectListPage } from "./project-list-page"
import { project01DataSchema, type Project, type Project01Data } from "./schema"
import { useProjectsState, type Project01View } from "./use-projects-state"

const defaultData = project01DataSchema.parse(rawData)

function withIcon<T extends { icon?: IconName }>(item: T) {
  return { ...item, icon: resolveIcon(item.icon) }
}

export type { Project01View } from "./use-projects-state"

export type Project01Props = {
  data?: Project01Data
  defaultView?: Project01View
  defaultProjectId?: string
  onProjectsChange?: (projects: Project[]) => void
  onStatusChange?: (project: Project, status: string) => void
  onSelectionChange?: (selectedIds: string[]) => void
  onDeleteProjects?: (projects: Project[]) => void
  onProjectOpen?: (project: Project) => void
}

export function Project01({
  data = defaultData,
  defaultView,
  defaultProjectId,
  onProjectsChange,
  onStatusChange,
  onSelectionChange,
  onDeleteProjects,
  onProjectOpen,
}: Project01Props) {
  const { projectList } = data
  const state = useProjectsState({
    data,
    defaultView,
    defaultProjectId,
    onProjectsChange,
    onProjectOpen,
    onSelectionChange,
  })
  const navMain = {
    createAction: data.navMain.createAction
      ? {
          ...withIcon(data.navMain.createAction),
          onClick: () => state.openCreateProject(),
        }
      : undefined,
    items: data.navMain.items.map((item) => withIcon(item)),
  }
  const navSecondary = {
    items: data.navSecondary.items.map((item) => withIcon(item)),
  }
  const userMenu = data.userMenu.items.map((item) => withIcon(item))
  const detailProject = state.showingDetail ? state.selectedProject : null

  return (
    <SidebarProvider
      style={
        {
          "--header-height": "calc(var(--spacing) * 12)",
        } as CSSProperties
      }
    >
      <AppSidebar
        variant="inset"
        brand={{
          ...data.brand,
          icon: resolveIcon(data.brand.icon, "size-5!"),
        }}
        navMain={navMain}
        navSecondary={navSecondary}
        user={data.user}
        userMenu={userMenu}
        rail
      />
      <SidebarInset className="border border-border">
        <SiteHeader
          title={detailProject ? undefined : data.header.title}
          breadcrumb={
            detailProject ? (
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink
                      href="#projects"
                      onClick={(event) => {
                        event.preventDefault()
                        state.setView("list")
                      }}
                    >
                      Projects
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{detailProject.name}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            ) : undefined
          }
        />
        {detailProject ? (
          <div className="@container/main flex flex-1 flex-col p-4 md:p-8 lg:p-10">
            <ProjectDetailPage
              key={detailProject.id}
              project={detailProject}
              projects={state.projects}
              projectList={projectList}
              currentUser={state.currentUser}
              teamName={data.brand.name}
              onProjectChange={(patch) =>
                state.updateProject(detailProject.id, patch)
              }
            />
          </div>
        ) : (
          <ProjectListPage
            projects={state.projects}
            visibleProjects={state.visibleProjects}
            projectStatuses={projectList.projectStatuses}
            visibleStatuses={state.visibleStatuses}
            healthOptions={projectList.healthOptions}
            labelOptions={projectList.labelOptions}
            people={projectList.people}
            statusFilter={state.statusFilter}
            leadFilter={state.leadFilter}
            healthFilter={state.healthFilter}
            searchQuery={state.searchQuery}
            listLayout={state.listLayout}
            onStatusFilterChange={state.handleStatusFilterChange}
            onLeadFilterChange={state.handleLeadFilterChange}
            onHealthFilterChange={state.handleHealthFilterChange}
            onSearchQueryChange={state.handleSearchQueryChange}
            onListLayoutChange={state.handleListLayoutChange}
            onProjectsChange={state.handleProjectsChange}
            onStatusChange={onStatusChange}
            onProjectOpen={state.openProject}
            onAddProject={state.openCreateProject}
            onSelectionChange={onSelectionChange}
            onDeleteProjects={onDeleteProjects}
            onNewProject={() => state.openCreateProject()}
          />
        )}
      </SidebarInset>
      {state.createProjectOpen ? (
        <CreateProjectDialog
          open
          onOpenChange={(open) => {
            if (!open) {
              state.setCreateProjectOpen(false)
            }
          }}
          statuses={projectList.projectStatuses}
          priorities={projectList.priorities}
          healthOptions={projectList.healthOptions}
          labelOptions={projectList.labelOptions}
          people={projectList.people}
          projects={state.projects.map((project) => ({
            value: project.id,
            label: project.name,
          }))}
          defaultStatus={state.createProjectStatus}
          defaultLead={state.currentUser.id}
          onCreate={state.createProject}
        />
      ) : null}
    </SidebarProvider>
  )
}
