import preview from "../../../.storybook/preview"
import { demoPhotos } from "../../../.storybook/demo-people"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "./avatar"

const [first, second, third, fourth] = demoPhotos

const meta = preview.meta({
  component: Avatar,
  parameters: { layout: "centered" },
})

export const Default = meta.story({
  render: () => (
    <Avatar>
      <AvatarImage src={first.avatarUrl} alt={first.name} />
      <AvatarFallback>LB</AvatarFallback>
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
        <AvatarImage src={first.avatarUrl} alt={first.name} />
        <AvatarFallback>LB</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src={second.avatarUrl} alt={second.name} />
        <AvatarFallback>EL</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src={third.avatarUrl} alt={third.name} />
        <AvatarFallback>JT</AvatarFallback>
      </Avatar>
    </div>
  ),
})

export const WithBadge = meta.story({
  render: () => (
    <Avatar size="lg">
      <AvatarImage src={fourth.avatarUrl} alt={fourth.name} />
      <AvatarFallback>EW</AvatarFallback>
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
        <AvatarImage src={first.avatarUrl} alt={first.name} />
        <AvatarFallback>LB</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src={second.avatarUrl} alt={second.name} />
        <AvatarFallback>EL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src={third.avatarUrl} alt={third.name} />
        <AvatarFallback>JT</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+4</AvatarGroupCount>
    </AvatarGroup>
  ),
})

export const Gallery = meta.story({
  render: () => (
    <div className="flex max-w-lg flex-wrap gap-5">
      {demoPhotos.map((photo) => (
        <div key={photo.name} className="flex flex-col items-center gap-2">
          <Avatar size="lg">
            <AvatarImage src={photo.avatarUrl} alt={photo.name} />
            <AvatarFallback>{photo.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <span className="text-xs text-muted-foreground">{photo.name}</span>
        </div>
      ))}
    </div>
  ),
})
