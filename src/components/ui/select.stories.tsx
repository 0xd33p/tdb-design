import preview from "../../../.storybook/preview"
import { fn, expect, userEvent, screen } from "storybook/test"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./select"

const items = {
  apple: "Apple",
  banana: "Banana",
  cherry: "Cherry",
  carrot: "Carrot",
}

const meta = preview.meta({
  component: Select,
  parameters: { layout: "centered" },
  args: {
    items,
  },
  render: (args) => (
    <Select {...args}>
      <SelectTrigger className="w-56" aria-label="Fruit">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="cherry" disabled>
            Cherry
          </SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Vegetables</SelectLabel>
          <SelectItem value="carrot">Carrot</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
})

export const Default = meta.story({
  args: {
    onValueChange: fn(),
  },
  play: async ({ canvas, args }) => {
    const trigger = canvas.getByRole("combobox", { name: "Fruit" })
    await expect(trigger).toHaveTextContent("Select a fruit")
    await userEvent.click(trigger)
    const cherry = await screen.findByRole("option", { name: "Cherry" })
    await expect(cherry).toHaveAttribute("aria-disabled", "true")
    const banana = await screen.findByRole("option", { name: "Banana" })
    await userEvent.click(banana)
    await expect(trigger).toHaveTextContent("Banana")
    await expect(args.onValueChange).toHaveBeenCalledWith(
      "banana",
      expect.anything(),
    )
  },
})

export const Selected = meta.story({
  args: {
    defaultValue: "apple",
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("combobox", { name: "Fruit" })
    await expect(trigger).toHaveTextContent("Apple")
  },
})

export const Disabled = meta.story({
  args: {
    disabled: true,
    defaultValue: "apple",
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("combobox", { name: "Fruit" })
    await expect(trigger).toBeDisabled()
  },
})

export const Invalid = meta.story({
  render: (args) => (
    <div className="grid gap-2">
      <Select {...args}>
        <SelectTrigger className="w-56" aria-label="Fruit" aria-invalid>
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Fruits</SelectLabel>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <p className="text-sm text-destructive">Please select a fruit.</p>
    </div>
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("combobox", { name: "Fruit" })
    await expect(trigger).toHaveAttribute("aria-invalid", "true")
    await expect(canvas.getByText("Please select a fruit.")).toBeVisible()
    await userEvent.click(trigger)
    const apple = await screen.findByRole("option", { name: "Apple" })
    await userEvent.click(apple)
    await expect(trigger).toHaveTextContent("Apple")
  },
})
