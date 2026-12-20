"use client"

import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { AppSidebar } from "@/registry/components/app-sidebar/app-sidebar"
import { PageHeader } from "@/registry/components/page-header/page-header"
import { SiteHeader } from "@/registry/components/site-header/site-header"
import { WorkspaceLayout } from "@/registry/components/workspace-layout/workspace-layout"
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
  brandLogo?: ReactNode
  sidebar?: ReactNode
  headerActions?: ReactNode
  renderSiteHeader?: (breadcrumb: ReactNode) => ReactNode
  renderPage?: (page: { header: ReactNode; content: ReactNode }) => ReactNode
  homeLabel?: string
  homeHref?: string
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
  brandLogo,
  sidebar,
  headerActions,
  renderSiteHeader,
  renderPage,
  homeLabel,
  homeHref,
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
  const navMain = data.navMain
    ? { items: data.navMain.items.map((item) => withIcon(item)) }
    : undefined
  const headerAction = data.header.action
    ? withIcon(data.header.action)
    : undefined
  const navWork = data.navWork
    ? { ...data.navWork, items: data.navWork.items.map((item) => withIcon(item)) }
    : undefined
  const navSecondary = data.navSecondary
    ? { items: data.navSecondary.items.map((item) => withIcon(item)) }
    : undefined
  const userMenu = data.userMenu
    ? data.userMenu.items.map((item) => withIcon(item))
    : []
  const headerActionButton = headerAction ? (
    <Button
      type="button"
      onClick={() => state.openCreateProject()}
    >
      {headerAction.icon}
      {headerAction.label}
    </Button>
  ) : undefined
  const detailProject = state.showingDetail ? state.selectedProject : null
  const pageHeader = (
    <PageHeader
      title={data.header.title}
      actions={
        headerActions || headerActionButton ? (
          <>
            {headerActions}
            {headerActionButton}
          </>
        ) : undefined
      }
    />
  )
  const pageContent = detailProject ? (
    <div className="@container/main flex flex-1 flex-col p-4 md:p-8 lg:p-10">
      <ProjectDetailPage
        key={detailProject.id}
        project={detailProject}
        projects={state.projects}
        projectList={projectList}
        currentUser={state.currentUser}
        teamName={data.brand.name}
        onProjectChange={(patch) => state.updateProject(detailProject.id, patch)}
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
      searchKey={state.searchKey}
      listLayout={state.listLayout}
      onStatusFilterChange={state.handleStatusFilterChange}
      onLeadFilterChange={state.handleLeadFilterChange}
      onHealthFilterChange={state.handleHealthFilterChange}
      onSearchQueryChange={state.handleSearchQueryChange}
      onClearFilters={state.handleClearFilters}
      onListLayoutChange={state.handleListLayoutChange}
      onProjectsChange={state.handleProjectsChange}
      onStatusChange={onStatusChange}
      onProjectOpen={state.openProject}
      onAddProject={state.openCreateProject}
      onSelectionChange={onSelectionChange}
      onDeleteProjects={onDeleteProjects}
    />
  )
  const breadcrumb = (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href={homeHref ?? "#workspace"}>
            {homeLabel ?? "Workspace"}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          {detailProject ? (
            <BreadcrumbLink
              href="#projects"
              onClick={(event) => {
                event.preventDefault()
                state.setView("list")
              }}
            >
              {data.header.title}
            </BreadcrumbLink>
          ) : (
            <BreadcrumbPage>{data.header.title}</BreadcrumbPage>
          )}
        </BreadcrumbItem>
        {detailProject ? (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{detailProject.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        ) : null}
      </BreadcrumbList>
    </Breadcrumb>
  )

  return (
    <WorkspaceLayout
      scroll={!renderPage}
      sidebar={
        sidebar ?? (
          <AppSidebar
            variant="inset"
            brand={{
              ...data.brand,
              icon: resolveIcon(data.brand.icon, "size-5!"),
              logo: brandLogo,
            }}
            navMain={navMain}
            navWork={navWork}
            navSecondary={navSecondary}
            user={data.user}
            userMenu={userMenu}
            rail
          />
        )
      }
      siteHeader={
        renderSiteHeader ? (
          renderSiteHeader(breadcrumb)
        ) : (
          <SiteHeader
            breadcrumb={breadcrumb}
            user={data.user}
            userMenu={userMenu}
          />
        )
      }
      header={renderPage ? undefined : pageHeader}
      dialogs={
        state.createProjectOpen ? (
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
        ) : null
      }
    >
      {renderPage
        ? renderPage({ header: pageHeader, content: pageContent })
        : pageContent}
    </WorkspaceLayout>
  )
}
