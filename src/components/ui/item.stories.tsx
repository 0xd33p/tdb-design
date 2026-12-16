import { BellIcon, CreditCardIcon, SettingsIcon, UserIcon } from "lucide-react"
import preview from "../../../.storybook/preview"
import { Badge } from "./badge"
import { Button } from "./button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemTitle,
} from "./item"

const ITEM_IMAGE = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#0f766e"/><circle cx="40" cy="30" r="14" fill="#ffffff"/><path d="M14 76c3-16 14-24 26-24s23 8 26 24" fill="#ffffff"/></svg>',
)}`

const meta = preview.meta({
  component: Item,
  parameters: { layout: "centered" },
  args: {
    variant: "default",
    size: "default",
  },
})

export const Default = meta.story({
  render: (args) => (
    <ItemGroup className="w-96">
      <Item {...args} role="listitem">
        <ItemMedia variant="icon">
          <UserIcon strokeWidth={2} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Profile</ItemTitle>
          <ItemDescription>
            Update your name, photo, and contact details.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            Edit
          </Button>
        </ItemActions>
      </Item>
    </ItemGroup>
  ),
})

export const Variants = meta.story({
  render: () => (
    <ItemGroup className="w-96">
      <Item variant="default" role="listitem">
        <ItemMedia variant="icon">
          <BellIcon strokeWidth={2} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Notifications</ItemTitle>
          <ItemDescription>Choose what updates you receive.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline" role="listitem">
        <ItemMedia variant="icon">
          <CreditCardIcon strokeWidth={2} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Billing</ItemTitle>
          <ItemDescription>
            Manage payment methods and invoices.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted" role="listitem">
        <ItemMedia variant="icon">
          <SettingsIcon strokeWidth={2} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Preferences</ItemTitle>
          <ItemDescription>Adjust language and appearance.</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  ),
})

export const Sizes = meta.story({
  render: () => (
    <ItemGroup className="w-96">
      <Item size="default" variant="outline" role="listitem">
        <ItemMedia variant="image">
          <img src={ITEM_IMAGE} alt="Portrait of Maya Chen" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Maya Chen</ItemTitle>
          <ItemDescription>Product designer</ItemDescription>
        </ItemContent>
      </Item>
      <Item size="sm" variant="outline" role="listitem">
        <ItemMedia variant="image">
          <img src={ITEM_IMAGE} alt="Portrait of Jon Bell" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Jon Bell</ItemTitle>
          <ItemDescription>Frontend engineer</ItemDescription>
        </ItemContent>
      </Item>
      <Item size="xs" variant="outline" role="listitem">
        <ItemMedia variant="image">
          <img src={ITEM_IMAGE} alt="Portrait of Ava Patel" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Ava Patel</ItemTitle>
          <ItemDescription>Engineering manager</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  ),
})

export const WithHeaderFooter = meta.story({
  render: () => (
    <ItemGroup className="w-96">
      <Item variant="outline" role="listitem">
        <ItemHeader>
          <ItemTitle>Design review</ItemTitle>
          <Badge variant="secondary">Scheduled</Badge>
        </ItemHeader>
        <ItemContent>
          <ItemDescription>
            Thursday at 10:00 AM with the product team.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-xs text-muted-foreground">4 attendees</span>
          <Button size="xs" variant="outline">
            Join
          </Button>
        </ItemFooter>
      </Item>
    </ItemGroup>
  ),
})
