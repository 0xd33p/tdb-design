import { expect, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { demoPeople, demoPhotos } from "../../../.storybook/demo-people"
import { PersonAvatar } from "./person-avatar"

const person = demoPeople[0]
const personWithoutPhoto = { name: "Eddie Lake" }

const meta = preview.meta({
  title: "Component/Application/Person Avatar",
  component: PersonAvatar,
  args: { person },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await waitFor(() =>
      expect(canvas.getByAltText(person.name)).toBeVisible(),
    )
    expect(canvas.queryByText(person.name)).toBeNull()
  },
})

export const NameOnly = meta.story({
  args: { variant: "name" },
  play: async ({ canvas }) => {
    expect(canvas.getByText(person.name)).toBeVisible()
    expect(canvas.queryByAltText(person.name)).toBeNull()
  },
})

export const AvatarWithName = meta.story({
  args: { variant: "avatar-name" },
  play: async ({ canvas }) => {
    await waitFor(() =>
      expect(canvas.getByAltText(person.name)).toBeVisible(),
    )
    expect(canvas.getByText(person.name)).toBeVisible()
  },
})

export const Fallback = meta.story({
  args: { person: personWithoutPhoto, variant: "avatar-name" },
  play: async ({ canvas }) => {
    expect(canvas.getByText("EL")).toBeVisible()
    expect(canvas.getByText(personWithoutPhoto.name)).toBeVisible()
  },
})

export const Gallery = meta.story({
  render: () => (
    <div className="grid max-w-md grid-cols-2 gap-3">
      {demoPhotos.map((photo) => (
        <PersonAvatar
          key={photo.name}
          person={photo}
          variant="avatar-name"
          avatarClassName="size-8"
        />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    await waitFor(() => {
      for (const photo of demoPhotos) {
        expect(canvas.getByAltText(photo.name)).toBeVisible()
        expect(canvas.getByText(photo.name)).toBeVisible()
      }
    })
  },
})
