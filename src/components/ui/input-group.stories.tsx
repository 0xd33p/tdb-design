import { useRef, useState, type ComponentProps } from "react"
import { SearchIcon, XIcon } from "lucide-react"
import preview from "../../../.storybook/preview"
import { expect, userEvent } from "storybook/test"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "./input-group"

const meta = preview.meta({
  component: InputGroup,
  parameters: { layout: "centered" },
  args: {
    className: "w-80",
  },
})

export const WithAddon = meta.story({
  render: (args) => (
    <InputGroup {...args}>
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Website" placeholder="example.com" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>.com</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: "Website" })
    await userEvent.click(canvas.getByText("https://"))
    await expect(input).toHaveFocus()
    await userEvent.type(input, "acme")
    await expect(input).toHaveValue("acme")
  },
})

function SearchInputGroup(args: ComponentProps<typeof InputGroup>) {
  const [query, setQuery] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <InputGroup {...args}>
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput
        ref={inputRef}
        aria-label="Search"
        placeholder="Search..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <InputGroupAddon align="inline-end">
        {query ? (
          <InputGroupButton
            size="icon-xs"
            aria-label="Clear search"
            onClick={() => {
              setQuery("")
              inputRef.current?.focus()
            }}
          >
            <XIcon />
          </InputGroupButton>
        ) : (
          "12 results"
        )}
      </InputGroupAddon>
    </InputGroup>
  )
}

export const WithIcon = meta.story({
  render: (args) => <SearchInputGroup {...args} />,
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: "Search" })
    await expect(canvas.getByText("12 results")).toBeVisible()
    await expect(
      canvas.queryByRole("button", { name: "Clear search" }),
    ).toBeNull()
    await userEvent.type(input, "dialog")
    await expect(input).toHaveValue("dialog")
    await expect(canvas.queryByText("12 results")).toBeNull()
    const clear = canvas.getByRole("button", { name: "Clear search" })
    await userEvent.click(clear)
    await expect(input).toHaveValue("")
    await expect(input).toHaveFocus()
    await expect(
      canvas.queryByRole("button", { name: "Clear search" }),
    ).toBeNull()
    await expect(canvas.getByText("12 results")).toBeVisible()
  },
})

export const WithButtons = meta.story({
  render: (args) => (
    <InputGroup {...args}>
      <InputGroupInput aria-label="Search" placeholder="Search components..." />
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="xs">Search</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: "Search" })
    const button = canvas.getByRole("button", { name: "Search" })
    await userEvent.type(input, "dialog")
    await expect(input).toHaveValue("dialog")
    await userEvent.click(button)
    await expect(input).toHaveValue("dialog")
  },
})

export const WithTextarea = meta.story({
  render: (args) => (
    <InputGroup {...args}>
      <InputGroupTextarea
        aria-label="Message"
        placeholder="Write a message..."
      />
      <InputGroupAddon align="block-end">
        <InputGroupText className="ml-auto">0/280</InputGroupText>
        <InputGroupButton variant="default" size="xs">
          Send
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvas }) => {
    const textarea = canvas.getByRole("textbox", { name: "Message" })
    await userEvent.type(textarea, "Hello there")
    await expect(textarea).toHaveValue("Hello there")
    await expect(canvas.getByRole("button", { name: "Send" })).toBeVisible()
  },
})
