import preview from "../../../.storybook/preview"
import { expect, fn, screen, waitFor } from "storybook/test"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxValue,
} from "./combobox"

const frameworks = ["Astro", "Next.js", "Remix", "SvelteKit", "Vite"]
const emptyFrameworks: string[] = []
const languages = ["C++", "Go", "Python", "Rust", "TypeScript"]
const produceGroups = [
  { value: "Fruits", items: ["Apple", "Banana", "Orange"] },
  { value: "Vegetables", items: ["Carrot", "Lettuce", "Spinach"] },
]

type ProduceGroup = (typeof produceGroups)[number]

const onValueChange = fn()
const onGroupValueChange = fn()
const onMultipleValueChange = fn()

const meta = preview.meta({
  component: Combobox,
  parameters: { layout: "centered" },
})

export const Default = meta.story({
  render: () => (
    <Combobox items={frameworks} onValueChange={onValueChange}>
      <ComboboxInput
        aria-label="Framework"
        placeholder="Search frameworks..."
        className="w-64"
      />
      <ComboboxContent>
        <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  play: async ({ canvas, userEvent }) => {
    onValueChange.mockClear()
    const input = canvas.getByRole("combobox", { name: "Framework" })
    await userEvent.click(input)
    await userEvent.type(input, "as")
    await userEvent.click(await screen.findByRole("option", { name: "Astro" }))
    await expect(input).toHaveValue("Astro")
    await expect(onValueChange).toHaveBeenCalledWith("Astro", expect.anything())
  },
})

export const Grouped = meta.story({
  render: () => (
    <Combobox items={produceGroups} onValueChange={onGroupValueChange}>
      <ComboboxInput
        aria-label="Produce"
        placeholder="Search produce..."
        className="w-64"
      />
      <ComboboxContent>
        <ComboboxEmpty>No produce found.</ComboboxEmpty>
        <ComboboxList>
          {(group: ProduceGroup) => (
            <ComboboxGroup key={group.value} items={group.items}>
              <ComboboxLabel>{group.value}</ComboboxLabel>
              <ComboboxCollection>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  play: async ({ canvas, userEvent }) => {
    onGroupValueChange.mockClear()
    const input = canvas.getByRole("combobox", { name: "Produce" })
    await userEvent.click(input)
    await userEvent.type(input, "car")
    await userEvent.click(await screen.findByRole("option", { name: "Carrot" }))
    await expect(input).toHaveValue("Carrot")
    await expect(onGroupValueChange).toHaveBeenCalledWith(
      "Carrot",
      expect.anything(),
    )
  },
})

export const MultipleChips = meta.story({
  render: () => (
    <Combobox
      multiple
      items={languages}
      defaultValue={["TypeScript", "Python"]}
      onValueChange={onMultipleValueChange}
    >
      <ComboboxChips className="w-80">
        <ComboboxValue>
          {(value: string[]) => (
            <>
              {value.map((language) => (
                <ComboboxChip key={language}>{language}</ComboboxChip>
              ))}
            </>
          )}
        </ComboboxValue>
        <ComboboxChipsInput
          aria-label="Languages"
          placeholder="Add a language..."
        />
      </ComboboxChips>
      <ComboboxContent>
        <ComboboxEmpty>No languages found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  play: async ({ canvas, userEvent }) => {
    onMultipleValueChange.mockClear()
    const input = canvas.getByRole("combobox", { name: "Languages" })
    await userEvent.click(input)
    await userEvent.type(input, "Rust")
    await userEvent.click(await screen.findByRole("option", { name: "Rust" }))
    await expect(canvas.getByText("Rust")).toBeVisible()
    await expect(onMultipleValueChange).toHaveBeenCalledWith(
      expect.arrayContaining(["TypeScript", "Python", "Rust"]),
      expect.anything(),
    )
  },
})

export const Empty = meta.story({
  render: () => (
    <Combobox items={emptyFrameworks}>
      <ComboboxInput
        aria-label="Framework"
        placeholder="Search frameworks..."
        className="w-64"
      />
      <ComboboxContent>
        <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
        <ComboboxList>{() => null}</ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Framework" })
    await userEvent.click(input)
    await userEvent.type(input, "astro")
    const empty = await screen.findByText("No frameworks found.")
    await waitFor(() => expect(empty).toBeVisible())
  },
})

export const Disabled = meta.story({
  render: () => (
    <Combobox items={frameworks} disabled>
      <ComboboxInput
        disabled
        aria-label="Framework"
        placeholder="Search frameworks..."
        className="w-64"
      />
      <ComboboxContent>
        <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Framework" }),
    ).toBeDisabled()
  },
})
