"use client"

import { useId, useRef, useState, type ChangeEvent, type FormEvent } from "react"
import { ArrowUpIcon, PaperclipIcon, XIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  MarkdownEditor,
  type MarkdownEditorHandle,
} from "@/registry/components/markdown-editor/markdown-editor"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import { IssueDetailActivityTimeline } from "./activity-timeline"
import type {
  IssueDetailActivityEvent,
  IssueDetailComment,
} from "./types"

type IssueDetailActivityProps = {
  createdBy: string | null
  createdAt: string
  events: IssueDetailActivityEvent[]
  comments: IssueDetailComment[]
  people: IssuePerson[]
  currentUser?: IssuePerson
  subscribed: boolean
  statuses: IssueOption[]
  priorities: IssueOption[]
  onCommentsChange?: (value: IssueDetailComment[]) => void
  onSubscribedChange?: (value: boolean) => void
}

export function IssueDetailActivity({
  createdBy,
  createdAt,
  events,
  comments,
  people,
  currentUser,
  subscribed,
  statuses,
  priorities,
  onCommentsChange,
  onSubscribedChange,
}: IssueDetailActivityProps) {
  const headingId = useId()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const editorRef = useRef<MarkdownEditorHandle>(null)
  const [comment, setComment] = useState("")
  const [pendingFiles, setPendingFiles] = useState<File[]>([])

  function handleFilesChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? [])
    if (files.length > 0) {
      setPendingFiles((current) => [...current, ...files])
    }
    event.target.value = ""
  }

  function submitComment() {
    const body = comment.trim()
    if (!body) {
      return
    }
    onCommentsChange?.([
      ...comments,
      {
        id: `comment-${comments.length + 1}`,
        author: currentUser?.id ?? "user",
        body,
        createdAt: "now",
        ...(pendingFiles.length > 0
          ? { attachments: pendingFiles.map((file) => file.name) }
          : {}),
      },
    ])
    setComment("")
    setPendingFiles([])
    editorRef.current?.setMarkdown("")
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    submitComment()
  }

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-4">
      <div className="flex h-7 items-center justify-between gap-2">
        <h2 id={headingId} className="text-base font-semibold">
          Activity
        </h2>
        <div className="flex h-7 items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-muted-foreground"
            onClick={() => onSubscribedChange?.(!subscribed)}
          >
            {subscribed ? "Unsubscribe" : "Subscribe"}
          </Button>
          {currentUser ? (
            <PersonAvatar
              person={currentUser}
              className="size-5 shrink-0"
            />
          ) : null}
        </div>
      </div>

      <IssueDetailActivityTimeline
        events={events}
        people={people}
        statuses={statuses}
        priorities={priorities}
        createdBy={createdBy}
        createdAt={createdAt}
      />

      {comments.length > 0 ? (
        <div className="overflow-hidden rounded-xl border border-border bg-muted/40">
          {comments.map((item, index) => {
            const author = people.find((person) => person.id === item.author)
            return (
              <div
                key={item.id}
                className={cn(
                  "flex flex-col gap-1.5 p-3",
                  index > 0 && "border-t border-border",
                )}
              >
                <div className="flex h-5 items-center gap-2">
                  {author ? (
                    <PersonAvatar
                      person={author}
                      className="size-5 shrink-0"
                    />
                  ) : (
                    <span className="size-5 shrink-0" />
                  )}
                  <span className="truncate text-sm font-medium text-foreground">
                    {author?.name ?? "Someone"}
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {item.createdAt}
                  </span>
                </div>
                <p className="whitespace-pre-wrap text-sm text-foreground">
                  {item.body}
                </p>
                {item.attachments?.length ? (
                  <p className="text-xs text-muted-foreground">
                    {item.attachments.join(", ")}
                  </p>
                ) : null}
              </div>
            )
          })}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        {pendingFiles.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {pendingFiles.map((file, index) => (
              <Badge
                key={`${file.name}-${index}`}
                variant="secondary"
                className="h-6 gap-1 pr-0.5"
              >
                <PaperclipIcon />
                {file.name}
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  className="size-4"
                  aria-label={`Remove ${file.name}`}
                  onClick={() =>
                    setPendingFiles((current) =>
                      current.filter((_, itemIndex) => itemIndex !== index),
                    )
                  }
                >
                  <XIcon />
                </Button>
              </Badge>
            ))}
          </div>
        ) : null}
        <div className="flex items-start gap-2 rounded-xl border border-border bg-muted/40 p-2">
          {currentUser ? (
            <span className="flex h-7 shrink-0 items-center">
              <PersonAvatar person={currentUser} className="size-5" />
            </span>
          ) : null}
          <div className="min-w-0 flex-1 py-[3px]">
            <MarkdownEditor
              ref={editorRef}
              value={comment}
              ariaLabel="Leave a comment"
              placeholder="Leave a comment..."
              minHeightClassName="min-h-5"
              dragHandle={false}
              onChange={setComment}
              onAttachFiles={(files) =>
                setPendingFiles((current) => [...current, ...files])
              }
              onSubmitShortcut={submitComment}
            />
          </div>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="sr-only"
            aria-label="Comment attachments"
            onChange={handleFilesChange}
          />
          <div className="flex h-7 shrink-0 items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Attach files to comment"
              className="text-muted-foreground"
              onClick={() => fileInputRef.current?.click()}
            >
              <PaperclipIcon />
            </Button>
            <Button
              type="submit"
              variant="secondary"
              size="icon-sm"
              aria-label="Send comment"
              className="rounded-full"
              disabled={!comment.trim()}
            >
              <ArrowUpIcon />
            </Button>
          </div>
        </div>
      </form>
    </section>
  )
}
