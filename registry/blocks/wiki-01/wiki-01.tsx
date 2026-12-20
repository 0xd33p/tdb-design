"use client"

import { useState, type ReactNode } from "react"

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
import { useWikiPage } from "./use-wiki-page"
import { WikiPage } from "./wiki-page"

const defaultData = wiki01DataSchema.parse(rawData)

function withIcon<T extends { icon?: IconName }>(item: T) {
  return { ...item, icon: resolveIcon(item.icon) }
}

export type Wiki01View = "page" | "compare"

export type Wiki01Props = {
  data?: Wiki01Data
  defaultView?: Wiki01View
  brandLogo?: ReactNode
  sidebar?: ReactNode
  headerActions?: ReactNode
  notice?: ReactNode
  onCreatePage?: () => void
  onReviewPending?: (revisionId?: string) => void
}

export function Wiki01({
  data = defaultData,
  defaultView = "page",
  brandLogo,
  sidebar,
  headerActions,
  notice,
  onCreatePage,
  onReviewPending,
}: Wiki01Props) {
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
  } = useWikiPage(data)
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

  return (
    <WorkspaceLayout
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
        <SiteHeader
          breadcrumb={
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#workspace">Workspace</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#wiki">
                    {data.header.title}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                {view === "compare" ? (
                  <>
                    <BreadcrumbSeparator className="hidden md:block" />
                    <BreadcrumbItem className="hidden md:inline-flex">
                      <BreadcrumbLink
                        href="#wiki"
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
                      <BreadcrumbPage>Compare revisions</BreadcrumbPage>
                    </BreadcrumbItem>
                  </>
                ) : (
                  <>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>{page.title}</BreadcrumbPage>
                    </BreadcrumbItem>
                  </>
                )}
              </BreadcrumbList>
            </Breadcrumb>
          }
          user={data.user}
          userMenu={userMenu}
        />
      }
      header={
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
      }
    >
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
            onDraftChange={updateDraft}
            onReasonChange={setReason}
            onConflictChange={setConflict}
            onSave={saveRevision}
            onReviewPending={() => onReviewPending?.(page.pendingRevisionId)}
            onCompare={openCompare}
          />
        )}
      </div>
    </WorkspaceLayout>
  )
}
