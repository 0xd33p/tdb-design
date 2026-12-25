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
import { CreateIssueDialog } from "@/registry/blocks/create-issue-dialog/create-issue-dialog"
import { AppSidebar } from "@/registry/components/app-sidebar/app-sidebar"
import type { IssueListItem } from "@/registry/components/issue-list/issue-list"
import type { IssueLabelCreator } from "@/registry/components/issue-metadata/types"
import { PageHeader } from "@/registry/components/page-header/page-header"
import { SiteHeader } from "@/registry/components/site-header/site-header"
import { WorkspaceLayout } from "@/registry/components/workspace-layout/workspace-layout"
import rawData from "./data.json"
import { nextIssueKey } from "./create-issue"
import { resolveIcon, type IconName } from "./icons"
import { IssueDetailPage } from "./issue-detail-page"
import { IssueListPage } from "./issue-list-page"
import { issues01DataSchema, type Issues01Data } from "./schema"
import { useIssuesState, type Issues01View } from "./use-issues-state"

const defaultData = issues01DataSchema.parse(rawData)

function withIcon<T extends { icon?: IconName }>(item: T) {
  return { ...item, icon: resolveIcon(item.icon) }
}

export type { Issues01View } from "./use-issues-state"

export type Issues01Props = {
  data?: Issues01Data
  brandLogo?: ReactNode
  sidebar?: ReactNode
  headerActions?: ReactNode
  renderSiteHeader?: (breadcrumb: ReactNode) => ReactNode
  renderPage?: (page: { header: ReactNode; content: ReactNode }) => ReactNode
  renderActivity?: (issue: IssueListItem) => ReactNode
  renderDetailActions?: (issue: IssueListItem) => ReactNode
  homeLabel?: string
  homeHref?: string
  defaultView?: Issues01View
  defaultIssueId?: string
  defaultCollapsedStatuses?: string[]
  onCreateLabel?: IssueLabelCreator
  onIssuesChange?: (issues: IssueListItem[]) => void
  onStatusChange?: (issue: IssueListItem, status: string) => void
  onSelectionChange?: (selectedIds: string[]) => void
  onDeleteIssues?: (issues: IssueListItem[]) => void
  onIssueOpen?: (issue: IssueListItem) => void
  onOpenAttachment?: (id: string) => void
}

export function Issues01({
  data = defaultData,
  brandLogo,
  sidebar,
  headerActions,
  renderSiteHeader,
  renderPage,
  renderActivity,
  renderDetailActions,
  homeLabel,
  homeHref,
  defaultView,
  defaultIssueId,
  defaultCollapsedStatuses,
  onCreateLabel,
  onIssuesChange,
  onStatusChange,
  onSelectionChange,
  onDeleteIssues,
  onIssueOpen,
  onOpenAttachment,
}: Issues01Props) {
  const { issueList } = data
  const {
    issues,
    currentUser,
    setView,
    selectedIssue,
    selectedDetail,
    showingDetail,
    createStatus,
    setCreateStatus,
    statusFilter,
    assigneeFilter,
    departmentFilter,
    searchQuery,
    searchKey,
    listLayout,
    visibleIssues,
    visibleStatuses,
    handleStatusFilterChange,
    handleAssigneeFilterChange,
    handleDepartmentFilterChange,
    handleSearchQueryChange,
    handleClearFilters,
    handleListLayoutChange,
    handleIssuesChange,
    handleCreateIssue,
    openIssue,
    updateIssue,
    updateDetail,
  } = useIssuesState({
    data,
    defaultView,
    defaultIssueId,
    onIssuesChange,
    onStatusChange,
    onSelectionChange,
    onIssueOpen,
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
      onClick={() =>
        setCreateStatus(issueList.statuses[0]?.value ?? "backlog")
      }
    >
      {headerAction.icon}
      {headerAction.label}
    </Button>
  ) : undefined
  const detailActions =
    showingDetail && selectedIssue
      ? renderDetailActions?.(selectedIssue)
      : undefined
  const pageHeader = (
    <PageHeader
      title={data.header.title}
      actions={
        detailActions || headerActions || headerActionButton ? (
          <>
            {detailActions}
            {headerActions}
            {headerActionButton}
          </>
        ) : undefined
      }
    />
  )
  const pageContent =
    showingDetail && selectedIssue && selectedDetail ? (
      <div className="@container/main flex flex-1 flex-col p-4 md:p-8 lg:p-10">
        <IssueDetailPage
          issue={selectedIssue}
          detail={selectedDetail}
          issueList={issueList}
          currentUser={currentUser}
          teamName={data.brand.name}
          renderActivity={renderActivity}
          onCreateLabel={onCreateLabel}
          onIssueChange={(patch) => updateIssue(selectedIssue.id, patch)}
          onDetailChange={(patch) => updateDetail(selectedIssue.id, patch)}
          onStatusChange={onStatusChange}
          onOpenAttachment={onOpenAttachment}
        />
      </div>
    ) : (
      <IssueListPage
        issues={issues}
        visibleIssues={visibleIssues}
        visibleStatuses={visibleStatuses}
        issueList={issueList}
        defaultCollapsedStatuses={defaultCollapsedStatuses}
        statusFilter={statusFilter}
        assigneeFilter={assigneeFilter}
        departmentFilter={departmentFilter}
        searchQuery={searchQuery}
        searchKey={searchKey}
        listLayout={listLayout}
        onStatusFilterChange={handleStatusFilterChange}
        onAssigneeFilterChange={handleAssigneeFilterChange}
        onDepartmentFilterChange={handleDepartmentFilterChange}
        onSearchQueryChange={handleSearchQueryChange}
        onClearFilters={handleClearFilters}
        onListLayoutChange={handleListLayoutChange}
        onIssuesChange={handleIssuesChange}
        onStatusChange={onStatusChange}
        onIssueOpen={openIssue}
        onAddIssue={setCreateStatus}
        onSelectionChange={onSelectionChange}
        onDeleteIssues={onDeleteIssues}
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
          {showingDetail && selectedIssue ? (
            <BreadcrumbLink
              href="#issues"
              onClick={(event) => {
                event.preventDefault()
                setView("list")
              }}
            >
              {data.header.title}
            </BreadcrumbLink>
          ) : (
            <BreadcrumbPage>{data.header.title}</BreadcrumbPage>
          )}
        </BreadcrumbItem>
        {showingDetail && selectedIssue ? (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{selectedIssue.key}</BreadcrumbPage>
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
        createStatus ? (
          <CreateIssueDialog
            open
            onOpenChange={(open) => {
              if (!open) {
                setCreateStatus(null)
              }
            }}
            statuses={issueList.statuses}
            priorities={issueList.priorities}
            projects={issueList.projects}
            labelOptions={issueList.labelOptions}
            departments={issueList.departments}
            people={issueList.people}
            teamName={data.brand.name}
            issueKey={nextIssueKey(issues)}
            onCreateLabel={onCreateLabel}
            defaultStatus={createStatus}
            onSubmit={handleCreateIssue}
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
