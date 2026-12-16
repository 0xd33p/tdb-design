import preview from "../../../.storybook/preview"
import { expect, fn } from "storybook/test"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "./code-block"

const formatCurrencyCode = `export function formatCurrency(
  amount: number,
  currency = 'USD',
) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(amount)
}`

const buildError = `Error: Cannot find module '@/lib/config' from 'src/server.ts'
Require stack:
- src/server.ts`

const meta = preview.meta({
  component: CodeBlock,
  parameters: { layout: "centered" },
})

export const Default = meta.story({
  args: {
    onClick: fn(),
  },
  render: (args) => (
    <div className="w-full max-w-lg">
      <CodeBlock {...args}>
        <CodeBlockHeader>
          <CodeBlockTitle>src/lib/format-currency.ts</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={formatCurrencyCode} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers>{formatCurrencyCode}</CodeBlockContent>
        <CodeBlockFooter>
          <span>TypeScript</span>
          <span className="ml-auto">UTF-8</span>
        </CodeBlockFooter>
      </CodeBlock>
    </div>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const copyButton = canvas.getByRole("button", { name: "Copy" })

    await userEvent.click(copyButton)

    expect(args.onClick).toHaveBeenCalled()
    expect(copyButton).toBeVisible()
  },
})

export const Diff = meta.story({
  render: () => (
    <div className="w-full max-w-lg">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>src/lib/cart.ts</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value="const subtotal = items.reduce(...)" />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent>
          <CodeBlockLine>
            {"export function cartTotal(items: Item[], taxRate: number) {"}
          </CodeBlockLine>
          <CodeBlockLine variant="removed">
            {"  return items.reduce((sum, item) => sum + item.price, 0)"}
          </CodeBlockLine>
          <CodeBlockLine variant="added">
            {
              "  const subtotal = items.reduce((sum, item) => sum + item.price, 0)"
            }
          </CodeBlockLine>
          <CodeBlockLine variant="added">
            {"  return subtotal * (1 + taxRate)"}
          </CodeBlockLine>
          <CodeBlockLine>{"}"}</CodeBlockLine>
        </CodeBlockContent>
        <CodeBlockFooter>
          <span>2 additions</span>
          <span className="ml-auto">1 deletion</span>
        </CodeBlockFooter>
      </CodeBlock>
    </div>
  ),
})

export const Destructive = meta.story({
  render: () => (
    <div className="w-full max-w-lg">
      <CodeBlock variant="destructive" size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle>Build failed</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent wrap>{buildError}</CodeBlockContent>
        <CodeBlockFooter>
          <span>Exit code 1</span>
          <span className="ml-auto">2 issues</span>
        </CodeBlockFooter>
      </CodeBlock>
    </div>
  ),
})
