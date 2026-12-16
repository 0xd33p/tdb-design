import preview from "../../../.storybook/preview"
import { Badge } from "./badge"
import { Button } from "./button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card"

const meta = preview.meta({
  component: Card,
  parameters: { layout: "centered" },
  args: {
    size: "default",
  },
})

export const Default = meta.story({
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Team plan</CardTitle>
        <CardDescription>
          Manage your team and billing settings.
        </CardDescription>
        <CardAction>
          <Button size="sm" variant="outline">
            Edit
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          You have used 12 of 20 seats in your workspace.
        </p>
      </CardContent>
      <CardFooter className="gap-2 border-t">
        <Button size="sm">Invite member</Button>
        <Button size="sm" variant="ghost">
          View billing
        </Button>
      </CardFooter>
    </Card>
  ),
})

export const Small = meta.story({
  args: { size: "sm" },
  render: (args) => (
    <Card {...args} className="w-72">
      <CardHeader>
        <CardTitle>Storage</CardTitle>
        <CardDescription>2.4 GB of 10 GB used</CardDescription>
        <CardAction>
          <Badge variant="secondary">Free</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full w-1/4 rounded-full bg-primary" />
        </div>
      </CardContent>
      <CardFooter>
        <Button size="xs" variant="outline">
          Upgrade
        </Button>
      </CardFooter>
    </Card>
  ),
})
