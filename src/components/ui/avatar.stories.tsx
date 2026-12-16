import preview from "../../../.storybook/preview"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "./avatar"

const AVATAR_IMAGE = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#6366f1"/><circle cx="32" cy="24" r="11" fill="#ffffff"/><path d="M12 62c2-13 10-20 20-20s18 7 20 20" fill="#ffffff"/></svg>',
)}`

const meta = preview.meta({
  component: Avatar,
  parameters: { layout: "centered" },
})

export const Default = meta.story({
  render: () => (
    <Avatar>
      <AvatarImage src={AVATAR_IMAGE} alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  ),
})

export const Fallback = meta.story({
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>GH</AvatarFallback>
      </Avatar>
    </div>
  ),
})

export const Sizes = meta.story({
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar size="sm">
        <AvatarImage src={AVATAR_IMAGE} alt="Small avatar" />
        <AvatarFallback>SM</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src={AVATAR_IMAGE} alt="Default avatar" />
        <AvatarFallback>DF</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src={AVATAR_IMAGE} alt="Large avatar" />
        <AvatarFallback>LG</AvatarFallback>
      </Avatar>
    </div>
  ),
})

export const WithBadge = meta.story({
  render: () => (
    <Avatar size="lg">
      <AvatarImage src={AVATAR_IMAGE} alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
      <AvatarBadge
        className="bg-emerald-500"
        role="status"
        aria-label="Online"
      />
    </Avatar>
  ),
})

export const Group = meta.story({
  render: () => (
    <AvatarGroup>
      <Avatar>
        <AvatarImage src={AVATAR_IMAGE} alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>GH</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>LK</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+3</AvatarGroupCount>
    </AvatarGroup>
  ),
})
