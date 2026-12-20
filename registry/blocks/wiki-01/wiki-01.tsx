"use client"

import { useState, type MouseEvent, type ReactNode } from "react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { AppSidebar } from "@/registry/components/app-sidebar/app-sidebar"
import { PageHeader } from "@/registry/components/page-header/page-header"
import { SiteHeader } from "@/registry/components/site-header/site-header"
import { WorkspaceLayout } from "@/registry/components/workspace-layout/workspace-layout"
import type { CompareTarget } from "./compare/compare-model"
import { WikiCompare } from "./compare/wiki-compare"
import rawData from "./data.json"
import { resolveIcon, type IconName } from "./icons"
import { wiki01DataSchema, type Wiki01Data } from "./schema"
import { useWikiPage, type WikiSaveInput } from "./use-wiki-page"
import { WikiPage } from "./wiki-page"
import {
  defaultWikiLabels,
  WikiLabelsContext,
  type WikiLabels,
} from "./wiki-labels"

const defaultData = wiki01DataSchema.parse(rawData)

function withIcon<T extends { icon?: IconName }>(item: T) {
  return { ...item, icon: resolveIcon(item.icon) }
}

export type Wiki01View = "page" | "compare"

export type Wiki01Props = {
  data?: Wiki01Data
  defaultView?: Wiki01View
  defaultEditing?: boolean
  labels?: WikiLabels
  brandLogo?: ReactNode
  sidebar?: ReactNode
  headerActions?: ReactNode
  notice?: ReactNode
  renderSiteHeader?: (breadcrumb: ReactNode) => ReactNode
  renderPage?: (page: { header: ReactNode; content: ReactNode }) => ReactNode
  renderBody?: (body: string) => ReactNode
  homeLabel?: string
  homeHref?: string
  wikiHref?: string
  onCreatePage?: () => void
  onSaveRevision?: (input: WikiSaveInput) => boolean | Promise<boolean>
  onRestoreRevision?: (revisionId: string) => void | Promise<void>
  onReviewPending?: (revisionId?: string) => void
  onOpenPage?: (slug: string) => void
  onOpenSource?: (sourceId: string) => void
  onOpenWiki?: () => void
}

export function Wiki01({
  data = defaultData,
  defaultView = "page",
  defaultEditing = true,
  labels,
  brandLogo,
  sidebar,
  headerActions,
  notice,
  renderSiteHeader,
  renderPage,
  renderBody,
  homeLabel,
  homeHref,
  wikiHref,
  onCreatePage,
  onSaveRevision,
  onRestoreRevision,
  onReviewPending,
  onOpenPage,
  onOpenSource,
  onOpenWiki,
}: Wiki01Props) {
  const resolvedLabels = labels ?? defaultWikiLabels
  const { wiki } = data
  const [view, setView] = useState<Wiki01View>(defaultView)
  const [compareTarget, setCompareTarget] = useState<CompareTarget>()
  const {
    page,
    revisions,
    draft,
    reason,
    conflict,
    canUpdate,
    currentUser,
    updateDraft,
    setReason,
    setConflict,
    saveRevision,
    resetForm,
  } = useWikiPage(data, { labels: resolvedLabels, onSaveRevision })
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
    <Button type="button" onClick={() => onCreatePage?.()}>
      {headerAction.icon}
      {headerAction.label}
    </Button>
  ) : undefined

  function openCompare(target?: CompareTarget) {
    setCompareTarget(target)
    setView("compare")
  }

  function showPage() {
    setView("page")
  }

  const wikiLinkProps = {
    href: wikiHref ?? "#wiki",
    onClick: (event: MouseEvent<HTMLAnchorElement>) => {
      if (onOpenWiki) {
        event.preventDefault()
        onOpenWiki()
      }
    },
  }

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
  const pageContent = (
    <div className="@container/main flex flex-1 flex-col p-4 md:p-8 lg:p-10">
      {notice}
      {view === "compare" ? (
        <WikiCompare
          page={page}
          revisions={revisions}
          people={wiki.people}
          currentUser={currentUser}
          initialBaseId={compareTarget?.baseId}
          initialHeadId={compareTarget?.headId}
          onBack={showPage}
          onReviewPending={onReviewPending}
        />
      ) : (
        <WikiPage
          page={page}
          revisions={revisions}
          draft={draft}
          reason={reason}
          conflict={conflict}
          people={wiki.people}
          currentUser={currentUser}
          canUpdate={canUpdate}
          defaultEditing={defaultEditing}
          onDraftChange={updateDraft}
          onReasonChange={setReason}
          onConflictChange={setConflict}
          onResetForm={resetForm}
          onSave={saveRevision}
          onReviewPending={() => onReviewPending?.(page.pendingRevisionId)}
          onCompare={openCompare}
          onRestoreRevision={onRestoreRevision}
          renderBody={renderBody}
          onOpenPage={onOpenPage}
          onOpenSource={onOpenSource}
        />
      )}
    </div>
  )
  const breadcrumb = (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink
            className="whitespace-nowrap"
            href={homeHref ?? "#workspace"}
          >
            {homeLabel ?? "Workspace"}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink className="whitespace-nowrap" {...wikiLinkProps}>
            {data.header.title}
          </BreadcrumbLink>
        </BreadcrumbItem>
        {view === "compare" ? (
          <>
            <BreadcrumbSeparator className="hidden md:block" />
            <BreadcrumbItem className="hidden md:inline-flex">
              <BreadcrumbLink
                className="whitespace-nowrap"
                href={wikiHref ?? "#wiki"}
                onClick={(event) => {
                  event.preventDefault()
                  showPage()
                }}
              >
                {page.title}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="whitespace-nowrap">
                {resolvedLabels.compare.heading}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </>
        ) : (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="whitespace-nowrap">
                {page.title}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  )

  return (
    <WikiLabelsContext.Provider value={resolvedLabels}>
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
      >
        {renderPage
          ? renderPage({ header: pageHeader, content: pageContent })
          : pageContent}
      </WorkspaceLayout>
    </WikiLabelsContext.Provider>
  )
}
