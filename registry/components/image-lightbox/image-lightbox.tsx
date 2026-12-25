"use client"

import {
  useCallback,
  useRef,
  type KeyboardEvent,
  type PointerEvent,
} from "react"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DownloadIcon,
  XIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { formatFileSize } from "./file-size"
import { LightboxImage } from "./lightbox-image"
import type { ImageLightboxProps } from "./types"

const focusableSelector =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function getFocusableElements(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll<HTMLElement>(focusableSelector),
  ).filter(
    (element) =>
      element.getClientRects().length > 0 &&
      element.getAttribute("aria-hidden") !== "true",
  )
}

export function ImageLightbox({
  images,
  openIndex,
  onOpenChange,
  onIndexChange,
  onDownload,
  className,
}: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const previousOverflowRef = useRef<string | null>(null)
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null)

  const setDialogNode = useCallback((node: HTMLDivElement | null) => {
    if (node) {
      dialogRef.current = node
      const active = document.activeElement
      openerRef.current = active instanceof HTMLElement ? active : null
      previousOverflowRef.current = document.body.style.overflow
      document.body.style.overflow = "hidden"
      node.focus()
      return
    }
    dialogRef.current = null
    if (previousOverflowRef.current !== null) {
      document.body.style.overflow = previousOverflowRef.current
      previousOverflowRef.current = null
    }
    const opener = openerRef.current
    openerRef.current = null
    if (opener?.isConnected) {
      opener.focus()
    }
  }, [])

  if (openIndex === null || images.length === 0) {
    return null
  }

  const currentIndex = Math.min(Math.max(openIndex, 0), images.length - 1)
  const current = images[currentIndex]
  if (!current) {
    return null
  }

  function close() {
    onOpenChange?.(false)
  }

  function goTo(index: number) {
    if (index < 0 || index >= images.length || index === currentIndex) {
      return
    }
    onIndexChange?.(index)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault()
      close()
      return
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      goTo(currentIndex - 1)
      return
    }
    if (event.key === "ArrowRight") {
      event.preventDefault()
      goTo(currentIndex + 1)
      return
    }
    if (event.key === "Tab") {
      const container = dialogRef.current
      if (!container) {
        return
      }
      const focusable = getFocusableElements(container)
      if (focusable.length === 0) {
        event.preventDefault()
        container.focus()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (event.shiftKey) {
        if (active === first || active === container) {
          event.preventDefault()
          last?.focus()
        }
        return
      }
      if (active === last) {
        event.preventDefault()
        first?.focus()
      }
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.target instanceof Element && event.target.closest("button")) {
      return
    }
    pointerStartRef.current = { x: event.clientX, y: event.clientY }
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = pointerStartRef.current
    pointerStartRef.current = null
    if (!start) {
      return
    }
    const horizontal = event.clientX - start.x
    const vertical = event.clientY - start.y
    if (
      Math.abs(horizontal) < 48 ||
      Math.abs(horizontal) < Math.abs(vertical)
    ) {
      return
    }
    if (horizontal < 0) {
      goTo(currentIndex + 1)
    } else {
      goTo(currentIndex - 1)
    }
  }

  return (
    <div
      ref={setDialogNode}
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${current.filename}`}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          close()
        }
      }}
      className={cn(
        "fixed inset-0 z-50 flex flex-col bg-background/95 p-2 text-foreground outline-none backdrop-blur sm:p-4",
        className,
      )}
    >
      <div className="pointer-events-none flex min-h-0 flex-1 flex-col gap-2">
        <div className="pointer-events-auto flex items-center justify-between gap-2">
          <span className="rounded-full bg-muted px-2.5 py-1 text-xs text-foreground tabular-nums">
            {currentIndex + 1} / {images.length}
          </span>
          <Button
            type="button"
            variant="secondary"
            aria-label="Close image viewer"
            className="size-10 rounded-full p-0 sm:size-8"
            onClick={close}
          >
            <XIcon />
          </Button>
        </div>
        <div
          className="pointer-events-none relative flex min-h-0 flex-1 touch-pan-y items-center justify-center overflow-hidden select-none"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            pointerStartRef.current = null
          }}
        >
          <LightboxImage key={`${current.id}:${current.src}`} image={current} />
          <Button
            type="button"
            variant="secondary"
            aria-label="Previous image"
            disabled={currentIndex === 0}
            className="pointer-events-auto absolute top-1/2 left-1 size-10 -translate-y-1/2 rounded-full p-0 sm:size-8"
            onClick={() => goTo(currentIndex - 1)}
          >
            <ChevronLeftIcon />
          </Button>
          <Button
            type="button"
            variant="secondary"
            aria-label="Next image"
            disabled={currentIndex === images.length - 1}
            className="pointer-events-auto absolute top-1/2 right-1 size-10 -translate-y-1/2 rounded-full p-0 sm:size-8"
            onClick={() => goTo(currentIndex + 1)}
          >
            <ChevronRightIcon />
          </Button>
        </div>
        <div className="pointer-events-auto flex items-center justify-between gap-3 rounded-lg border border-border bg-background/90 p-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{current.filename}</p>
            <p className="text-xs text-muted-foreground">
              {formatFileSize(current.size)}
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            className="h-10 sm:h-7"
            disabled={!onDownload}
            onClick={() => onDownload?.(current)}
          >
            <DownloadIcon />
            Download
          </Button>
        </div>
      </div>
    </div>
  )
}
