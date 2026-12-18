"use client"

import { useId, useState, type FormEvent } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { IssueOption, IssuePerson } from "@/registry/components/issue-metadata/types"

export type CreateProjectDraft = {
  name: string
  summary: string
  status: string
  lead: string | null
}

type CreateProjectDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  statuses: IssueOption[]
  people: IssuePerson[]
  defaultLead?: string | null
  onCreate: (draft: CreateProjectDraft) => void
}

export function CreateProjectDialog({
  open,
  onOpenChange,
  statuses,
  people,
  defaultLead = null,
  onCreate,
}: CreateProjectDialogProps) {
  const nameId = useId()
  const summaryId = useId()
  const statusId = useId()
  const leadId = useId()
  const initialStatus =
    statuses.find((status) => status.value === "planned")?.value ??
    statuses[0]?.value ??
    "planned"
  const [name, setName] = useState("")
  const [summary, setSummary] = useState("")
  const [status, setStatus] = useState(initialStatus)
  const [lead, setLead] = useState(defaultLead ?? "none")
  const statusItems = statuses.map((option) => ({
    value: option.value,
    label: option.label,
  }))
  const leadItems = [
    { value: "none", label: "No lead" },
    ...people
      .filter((person) => person.kind !== "bot")
      .map((person) => ({ value: person.id, label: person.name })),
  ]

  function reset() {
    setName("")
    setSummary("")
    setStatus(initialStatus)
    setLead(defaultLead ?? "none")
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      reset()
    }
    onOpenChange(nextOpen)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) {
      return
    }
    onCreate({
      name: trimmedName,
      summary: summary.trim(),
      status,
      lead: lead === "none" || lead === "" ? null : lead,
    })
    reset()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent showCloseButton={false} className="sm:max-w-md">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <DialogHeader>
            <DialogTitle>New project</DialogTitle>
            <DialogDescription>
              Create a project to group issues, milestones and progress.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={nameId}>Project name</Label>
            <Input
              id={nameId}
              name="name"
              aria-label="Project name"
              placeholder="e.g. Analytics redesign"
              autoComplete="off"
              autoFocus
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={summaryId}>Summary</Label>
            <Textarea
              id={summaryId}
              name="summary"
              aria-label="Project summary"
              placeholder="What is this project about?"
              value={summary}
              onChange={(event) => setSummary(event.target.value)}
              className="min-h-16"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={statusId}>Status</Label>
              <Select
                value={status}
                onValueChange={(value) => {
                  if (typeof value === "string") {
                    setStatus(value)
                  }
                }}
                items={statusItems}
              >
                <SelectTrigger
                  id={statusId}
                  aria-label="Project status"
                  className="w-full"
                >
                  <SelectValue placeholder="Choose status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {statusItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor={leadId}>Lead</Label>
              <Select
                value={lead}
                onValueChange={(value) => {
                  if (typeof value === "string") {
                    setLead(value)
                  }
                }}
                items={leadItems}
              >
                <SelectTrigger
                  id={leadId}
                  aria-label="Project lead"
                  className="w-full"
                >
                  <SelectValue placeholder="Choose lead" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {leadItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={!name.trim()}>
              Create project
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
