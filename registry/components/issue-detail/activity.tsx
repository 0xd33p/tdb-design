"use client"

import { useId, useRef, useState, type ChangeEvent, type FormEvent } from "react"
import { ArrowUpIcon, PaperclipIcon, XIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  MarkdownEditor,
  type MarkdownEditorHandle,
} from "@/registry/components/markdown-editor/markdown-editor"
import type { IssuePerson } from "@/registry/components/issue-metadata/types"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import type { IssueDetailComment } from "./types"

type IssueDetailActivityProps = {
  createdBy: string | null
  createdAt: string
  comments: IssueDetailComment[]
  people: IssuePerson[]
  currentUser?: IssuePerson
  subscribed: boolean
  onCommentsChange?: (value: IssueDetailComment[]) => void
  onSubscribedChange?: (value: boolean) => void
}

export function IssueDetailActivity({
  createdBy,
  createdAt,
  comments,
  people,
  currentUser,
  subscribed,
  onCommentsChange,
  onSubscribedChange,
}: IssueDetailActivityProps) {
  const headingId = useId()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const editorRef = useRef<MarkdownEditorHandle>(null)
  const [comment, setComment] = useState("")
  const [pendingFiles, setPendingFiles] = useState<File[]>([])
  const creator = people.find((person) => person.id === createdBy)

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
      <div className="flex items-center justify-between gap-2">
        <h2 id={headingId} className="text-base font-semibold">
          Activity
        </h2>
        <div className="flex items-center gap-2">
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
            <PersonAvatar person={currentUser} className="size-5" />
          ) : null}
        </div>
      </div>

      <ul className="flex flex-col gap-4">
        <li className="flex items-start gap-2.5 text-sm">
          {creator ? (
            <PersonAvatar
              person={creator}
              className="mt-0.5 size-5 shrink-0"
            />
          ) : null}
          <p className="min-w-0 text-muted-foreground">
            <span className="font-medium text-foreground">
              {creator?.name ?? "Someone"}
            </span>{" "}
            created <span aria-hidden="true">·</span>{" "}
            <span>{createdAt}</span>
          </p>
        </li>
        {comments.map((item) => {
          const author = people.find((person) => person.id === item.author)
          return (
            <li key={item.id} className="flex items-start gap-2.5 text-sm">
              {author ? (
                <PersonAvatar person={author} className="mt-0.5 size-5 shrink-0" />
              ) : null}
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <p className="text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {author?.name ?? "Someone"}
                  </span>{" "}
                  commented <span aria-hidden="true">·</span>{" "}
                  <span>{item.createdAt}</span>
                </p>
                <p className="whitespace-pre-wrap text-foreground">
                  {item.body}
                </p>
                {item.attachments?.length ? (
                  <p className="text-xs text-muted-foreground">
                    {item.attachments.join(", ")}
                  </p>
                ) : null}
              </div>
            </li>
          )
        })}
      </ul>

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
        <div className="flex items-start gap-1.5 rounded-xl border border-border bg-muted/40 p-2">
          {currentUser ? (
            <PersonAvatar
              person={currentUser}
              className="mt-1 ml-1 size-5 shrink-0"
            />
          ) : null}
          <div className="min-w-0 flex-1 pt-0.5">
            <MarkdownEditor
              ref={editorRef}
              value={comment}
              ariaLabel="Leave a comment"
              placeholder="Leave a comment..."
              minHeightClassName="min-h-5"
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
      </form>
    </section>
  )
}
