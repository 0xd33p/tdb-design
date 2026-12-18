import {
  BoxIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  CircleDotIcon,
  CircleIcon,
  CirclePauseIcon,
  CircleXIcon,
  MinusIcon,
  SignalHighIcon,
  SignalLowIcon,
  SignalMediumIcon,
  UserRoundIcon,
} from "lucide-react"

export function StatusIcon({ value }: { value: string }) {
  if (value === "todo") {
    return <CircleIcon className="text-muted-foreground" />
  }
  if (value === "in-progress") {
    return <CircleDotIcon className="text-warning" />
  }
  if (value === "done" || value === "completed") {
    return <CircleCheckIcon className="text-success" />
  }
  if (value === "paused") {
    return <CirclePauseIcon className="text-muted-foreground" />
  }
  if (value === "canceled") {
    return <CircleXIcon className="text-muted-foreground" />
  }
  return <CircleDashedIcon className="text-muted-foreground" />
}

export function PriorityIcon({ value }: { value: string }) {
  if (value === "urgent") {
    return <CircleAlertIcon className="text-destructive" />
  }
  if (value === "high") {
    return <SignalHighIcon className="text-foreground" />
  }
  if (value === "medium") {
    return <SignalMediumIcon className="text-muted-foreground" />
  }
  if (value === "low") {
    return <SignalLowIcon className="text-muted-foreground" />
  }
  return <MinusIcon className="text-muted-foreground" />
}

export function ProjectIcon({ highlighted = false }: { highlighted?: boolean }) {
  return (
    <BoxIcon className={highlighted ? "text-info" : "text-muted-foreground"} />
  )
}

export function NoAssigneeIcon() {
  return <UserRoundIcon className="text-muted-foreground" />
}
