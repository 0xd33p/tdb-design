import preview from "../../../.storybook/preview"
import { expect, userEvent } from "storybook/test"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "./native-select"

const meta = preview.meta({
  component: NativeSelect,
  parameters: { layout: "centered" },
  args: {
    "aria-label": "Framework",
    className: "w-56",
  },
})

export const Default = meta.story({
  render: (args) => (
    <NativeSelect {...args} defaultValue="react">
      <NativeSelectOption value="react">React</NativeSelectOption>
      <NativeSelectOption value="vue">Vue</NativeSelectOption>
      <NativeSelectOption value="svelte">Svelte</NativeSelectOption>
    </NativeSelect>
  ),
  play: async ({ canvas }) => {
    const select = canvas.getByRole("combobox", { name: "Framework" })
    await expect(select).toHaveValue("react")
    await userEvent.selectOptions(select, "vue")
    await expect(select).toHaveValue("vue")
  },
})

export const WithGroups = meta.story({
  render: (args) => (
    <NativeSelect {...args} aria-label="Runtime" defaultValue="node">
      <NativeSelectOptGroup label="JavaScript">
        <NativeSelectOption value="node">Node.js</NativeSelectOption>
        <NativeSelectOption value="bun">Bun</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Python">
        <NativeSelectOption value="cpython">CPython</NativeSelectOption>
        <NativeSelectOption value="pypy">PyPy</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  ),
  play: async ({ canvas }) => {
    const select = canvas.getByRole("combobox", { name: "Runtime" })
    await userEvent.selectOptions(select, "bun")
    await expect(select).toHaveValue("bun")
  },
})

export const Disabled = meta.story({
  args: {
    disabled: true,
  },
  render: (args) => (
    <NativeSelect {...args} defaultValue="react">
      <NativeSelectOption value="react">React</NativeSelectOption>
      <NativeSelectOption value="vue">Vue</NativeSelectOption>
    </NativeSelect>
  ),
  play: async ({ canvas }) => {
    const select = canvas.getByRole("combobox", { name: "Framework" })
    await expect(select).toBeDisabled()
  },
})

export const Invalid = meta.story({
  args: {
    "aria-invalid": true,
  },
  render: (args) => (
    <NativeSelect {...args} defaultValue="">
      <NativeSelectOption value="" disabled>
        Select a framework
      </NativeSelectOption>
      <NativeSelectOption value="react">React</NativeSelectOption>
      <NativeSelectOption value="vue">Vue</NativeSelectOption>
    </NativeSelect>
  ),
  play: async ({ canvas }) => {
    const select = canvas.getByRole("combobox", { name: "Framework" })
    await expect(select).toHaveAttribute("aria-invalid", "true")
    await userEvent.selectOptions(select, "vue")
    await expect(select).toHaveValue("vue")
  },
})
