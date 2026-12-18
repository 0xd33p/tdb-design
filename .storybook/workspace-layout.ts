import { expect, waitFor } from "storybook/test"

export function findWorkspaceScrollViewport() {
  const viewport = document.querySelector<HTMLElement>(
    '[data-slot="sidebar-inset"] [data-slot="scroll-area-viewport"]',
  )
  if (!viewport) {
    throw new Error("Workspace scroll viewport not found")
  }
  return viewport
}

export function findWorkspaceHeader() {
  const header = document.querySelector<HTMLElement>(
    '[data-slot="sidebar-inset"] header',
  )
  if (!header) {
    throw new Error("Workspace header not found")
  }
  return header
}

export function expectWorkspaceViewportLocked() {
  expect(document.documentElement.scrollHeight).toBeLessThanOrEqual(
    window.innerHeight + 1,
  )
  const viewport = findWorkspaceScrollViewport()
  expect(getComputedStyle(viewport).overflowX).toBe("hidden")
  return viewport
}

export async function expectWorkspaceInternalScroll() {
  const viewport = expectWorkspaceViewportLocked()
  const header = findWorkspaceHeader()
  expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight)
  const headerTop = header.getBoundingClientRect().top
  viewport.scrollTop = 120
  await waitFor(() => expect(viewport.scrollTop).toBeGreaterThan(0))
  expect(Math.abs(header.getBoundingClientRect().top - headerTop)).toBeLessThan(1)
  viewport.scrollTop = 0
}

export async function expectWorkspaceMobileDocumentScroll() {
  expect(window.matchMedia("(max-width: 767px)").matches).toBe(true)
  const viewport = findWorkspaceScrollViewport()
  expect(document.documentElement.scrollHeight).toBeGreaterThan(
    window.innerHeight,
  )
  expect(viewport.scrollHeight).toBeLessThanOrEqual(viewport.clientHeight + 1)
  window.scrollTo(0, 120)
  await waitFor(() => expect(window.scrollY).toBeGreaterThan(0))
  window.scrollTo(0, 0)
}
